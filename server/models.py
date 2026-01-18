from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship, declarative_base
from datetime import datetime

Base = declarative_base()

# 1. جدول الموظفين (العمال والإداريين)
class Employee(Base):
    __tablename__ = "employees"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    role = Column(String)  # (قص - خياطة - جودة - مدير)
    salary = Column(Float)

# 2. جدول المخازن (الخامات)
class Inventory(Base):
    __tablename__ = "inventory"
    id = Column(Integer, primary_key=True, index=True)
    item_name = Column(String)  # اسم الخامة (قطن - زرار - خيط)
    quantity = Column(Float)    # الكمية
    unit = Column(String)       # الوحدة (متر - كيلو - قطعة)
    min_limit = Column(Float)   # الحد الأدنى (عشان ينبهنا لو الخامة قربت تخلص)

# 3. جدول أوامر التصنيع (الطلبيات)
class ProductionOrder(Base):
    __tablename__ = "production_orders"
    id = Column(Integer, primary_key=True, index=True)
    client_name = Column(String)      # اسم العميل
    product_name = Column(String)     # اسم الموديل
    total_quantity = Column(Integer)  # الكمية المطلوبة
    status = Column(String, default="pending")  # (تحت التشغيل - مكتمل - معلق)
    start_date = Column(DateTime, default=datetime.utcnow)

# 4. جدول مراحل الإنتاج (عشان نعرف كل طلبية واقفة فين)
class ProductionStage(Base):
    __tablename__ = "production_stages"
    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey("production_orders.id")) # مربوط بجدول الطلبيات
    stage_name = Column(String) # (قص - خياطة - كي - تغليف)
    completed_quantity = Column(Integer) # خلصنا كام قطعة في المرحلة دي
    worker_id = Column(Integer, ForeignKey("employees.id")) # مين العامل اللي اشتغل

    # علاقات الربط (عشان لما نستدعي طلبية يجيب تفاصيلها)
    order = relationship("ProductionOrder")
    worker = relationship("Employee")