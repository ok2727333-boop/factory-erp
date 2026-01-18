from fastapi import FastAPI, Depends, HTTPException
# ضيف السطور دي في ملف server/main.py بعد الـ imports
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# --- التعديل هنا ---
# السماح للجميع بالدخول (عشان الموبايل واللابتوب يشتغلوا)
app.add_middleware(
    CORSMiddleware,
allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ------------------
from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, DateTime, func
from sqlalchemy.orm import sessionmaker, Session, relationship, declarative_base
from datetime import datetime

# إعداد قاعدة البيانات
SQLALCHEMY_DATABASE_URL = "sqlite:///./factory.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# --- الجداول ---
class Inventory(Base):
    __tablename__ = "inventory"
    id = Column(Integer, primary_key=True, index=True)
    item_name = Column(String)
    quantity = Column(Float)
    unit = Column(String)
    min_limit = Column(Float)

class ProductionOrder(Base):
    __tablename__ = "production_orders"
    id = Column(Integer, primary_key=True, index=True)
    client_name = Column(String)
    product_name = Column(String)
    total_quantity = Column(Integer)
    status = Column(String, default="pending") 

class FinancialRecord(Base):
    __tablename__ = "finance"
    id = Column(Integer, primary_key=True, index=True)
    type = Column(String) 
    amount = Column(Float)
    description = Column(String)
    date = Column(DateTime, default=datetime.now)

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- الروابط (APIs) ---
@app.get("/")
def read_root():
    return {"message": "System Ready"}

# 1. إحصائيات لوحة التحكم (الجديد والمهم جداً) 📊
@app.get("/dashboard-stats/")
def get_stats(db: Session = Depends(get_db)):
    # حسابات المال
    total_income = db.query(func.sum(FinancialRecord.amount)).filter(FinancialRecord.type == "income").scalar() or 0
    total_expense = db.query(func.sum(FinancialRecord.amount)).filter(FinancialRecord.type == "expense").scalar() or 0
    
    # حسابات الطلبات
    pending = db.query(ProductionOrder).filter(ProductionOrder.status == "pending").count()
    active = db.query(ProductionOrder).filter(ProductionOrder.status.in_(["accepted", "cutting", "sewing", "quality", "packaging"])).count()
    completed = db.query(ProductionOrder).filter(ProductionOrder.status == "completed").count()
    
    # حسابات المخزن (تنبيه بالنواقص)
    low_stock = db.query(Inventory).filter(Inventory.quantity <= 10).count()

    return {
        "financial": {"income": total_income, "expense": total_expense, "profit": total_income - total_expense},
        "orders": {"pending": pending, "active": active, "completed": completed},
        "alerts": {"low_stock": low_stock}
    }

# باقي الروابط القديمة (زي ما هي)
@app.get("/inventory/")
def get_inventory(db: Session = Depends(get_db)):
    return db.query(Inventory).all()

@app.post("/add-item/")
def add_item(name: str, qty: float, unit: str, db: Session = Depends(get_db)):
    new_item = Inventory(item_name=name, quantity=qty, unit=unit, min_limit=10)
    db.add(new_item)
    db.commit()
    return {"message": "Success"}

@app.get("/orders/")
def get_orders(db: Session = Depends(get_db)):
    return db.query(ProductionOrder).order_by(ProductionOrder.id.desc()).all()

@app.post("/create-order/")
def create_order(client: str, product: str, qty: int, db: Session = Depends(get_db)):
    new_order = ProductionOrder(client_name=client, product_name=product, total_quantity=qty, status="pending")
    db.add(new_order)
    db.commit()
    db.refresh(new_order) # <--- دي الخطوة المهمة عشان نجيب الرقم الجديد
    return {"message": "Order created", "order_id": new_order.id}

@app.put("/orders/{order_id}/status")
def update_status(order_id: int, status: str, db: Session = Depends(get_db)):
    order = db.query(ProductionOrder).filter(ProductionOrder.id == order_id).first()
    if order:
        order.status = status
        db.commit()
        return {"message": "Status updated"}
    return {"error": "Order not found"}

@app.get("/finance/")
def get_finance(db: Session = Depends(get_db)):
    return db.query(FinancialRecord).order_by(FinancialRecord.date.desc()).all()

@app.post("/finance/add")
def add_transaction(type: str, amount: float, desc: str, db: Session = Depends(get_db)):
    new_trans = FinancialRecord(type=type, amount=amount, description=desc)
    db.add(new_trans)
    db.commit()
    return {"message": "Transaction added"}
# --- 4. روابط الذكاء الاصطناعي (AI) ---
from datetime import timedelta

@app.get("/ai/predict-date/")
def predict_delivery(qty: int, db: Session = Depends(get_db)):
    # 1. بنشوف المصنع مشغول قد إيه دلوقتي (Backlog)
    # بنجمع كميات الطلبات اللي لسه شغالة (accepted, cutting, sewing, quality)
    active_orders = db.query(ProductionOrder).filter(
        ProductionOrder.status.in_(["accepted", "cutting", "sewing", "quality"])
    ).all()
    
    current_backlog = sum(o.total_quantity for o in active_orders)
    
    # 2. قدرة المصنع اليومية (مثلاً بننتج 200 قطعة في اليوم)
    daily_capacity = 200 
    
    # 3. المعادلة: (الشغل القديم + الشغل الجديد) / السرعة اليومية
    total_work = current_backlog + qty
    days_needed = total_work / daily_capacity
    
    # إضافة هامش أمان (يومين راحة)
    days_needed += 2
    
    delivery_date = datetime.now() + timedelta(days=days_needed)
    
    return {
        "days": round(days_needed),
        "date": delivery_date.strftime("%Y-%m-%d"),
        "reason": f"المصنع به حالياً {current_backlog} قطعة قيد التنفيذ، وقدرتنا {daily_capacity} يومياً."
    }
import random # عشان نعمل محاكاة للبيانات

# --- 5. الصيانة الوقائية (AI Maintenance) ---
@app.get("/ai/maintenance/")
def check_machines():
    # محاكاة: عندنا 5 ماكينات، الـ AI بيقيس حرارتهم واهتزازهم
    machines = [
        {"id": 1, "name": "ماكينة قص ليزر", "temp": random.randint(30, 95), "vibration": random.randint(1, 10)},
        {"id": 2, "name": "ماكينة خياطة (جوكي 1)", "temp": random.randint(30, 60), "vibration": random.randint(1, 5)},
        {"id": 3, "name": "ماكينة خياطة (جوكي 2)", "temp": random.randint(70, 100), "vibration": random.randint(8, 15)}, # دي هتطلع بايظة
        {"id": 4, "name": "ماكينة أوفر", "temp": random.randint(30, 50), "vibration": random.randint(1, 3)},
        {"id": 5, "name": "مكواة بخار", "temp": random.randint(40, 80), "vibration": random.randint(1, 5)},
    ]
    
    report = []
    for m in machines:
        status = "good"
        action = "لا يوجد إجراء"
        if m["temp"] > 85 or m["vibration"] > 8:
            status = "critical"
            action = "إيقاف فوري وصيانة"
        elif m["temp"] > 65:
            status = "warning"
            action = "فحص الزيت والتشحيم"
            
        report.append({**m, "status": status, "action": action})
        
    return report

# --- 6. موازنة خطوط الإنتاج (Line Balancing) ---
@app.get("/ai/balancing/")
def balance_lines():
    # محاكاة: عندنا خطين إنتاج
    lines = [
        {"name": "خط (أ) - تيشرت", "efficiency": random.randint(50, 90), "workers": 12},
        {"name": "خط (ب) - بنطلون", "efficiency": random.randint(60, 95), "workers": 10},
    ]
    
    suggestion = ""
    if abs(lines[0]["efficiency"] - lines[1]["efficiency"]) > 15:
        # لو الفرق في الكفاءة كبير، الـ AI يقترح نقل عمال
        better_line = 0 if lines[0]["efficiency"] > lines[1]["efficiency"] else 1
        worse_line = 1 if better_line == 0 else 0
        suggestion = f"⚠️ الخط ({lines[worse_line]['name']}) يعاني من بطء. يقترح الـ AI نقل 2 عامل من الخط ({lines[better_line]['name']}) إليه لموازنة السرعة."
    else:
        suggestion = "✅ الخطوط متوازنة وتعمل بكفاءة جيدة."
        
    return {"lines": lines, "suggestion": suggestion}

# --- 7. الجدولة الذكية (Smart Scheduling) ---
# بدلاً من AI Planning لتجنب التكرار
@app.get("/ai/smart-scheduling/")
def smart_scheduling(db: Session = Depends(get_db)):
    # بنجيب الطلبات المنتظرة ونرتبها حسب الأهمية
    orders = db.query(ProductionOrder).filter(ProductionOrder.status == "pending").all()
    
    planned_orders = []
    for order in orders:
        priority_score = random.randint(1, 100)
        priority_label = "عالية" if priority_score > 70 else "متوسطة" if priority_score > 40 else "منخفضة"
        planned_orders.append({
            "id": order.id,
            "client": order.client_name,
            "product": order.product_name,
            "qty": order.total_quantity,
            "priority": priority_label,
            "suggested_start": "غداً صباحاً" if priority_label == "عالية" else "بعد يومين"
        })
        
    planned_orders.sort(key=lambda x: x["priority"] == "عالية", reverse=True)
    return planned_orders
    # الـ AI بيحسب "درجة الأولوية" عشوائياً كمثال
    planned_orders = []
    for order in orders:
        priority_score = random.randint(1, 100) # في الحقيقة دي بتتحسب بمعادلات معقدة
        priority_label = "عالية" if priority_score > 70 else "متوسطة" if priority_score > 40 else "منخفضة"
        planned_orders.append({
            "id": order.id,
            "client": order.client_name,
            "product": order.product_name,
            "qty": order.total_quantity,
            "priority": priority_label,
            "suggested_start": "غداً صباحاً" if priority_label == "عالية" else "بعد يومين"
        })
        
    # ترتيب حسب الأولوية
    planned_orders.sort(key=lambda x: x["priority"] == "عالية", reverse=True)
    return planned_orders