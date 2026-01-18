"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  ArrowRight, Cpu, Scissors, Shirt, CheckCircle, 
  Package, Activity, RefreshCcw, ArrowLeft 
} from "lucide-react"
import { calcSectionCost, postExpense, toNumber } from "@/lib/production-cost"

interface ProductionSectionProps {
  onNavigate: (view: ViewType) => void
}

// تعريف شكل الطلب كما هو في قاعدة البيانات
interface Order {
  id: number
  client_name: string
  product_name: string
  total_quantity: number
  status: string
}

export default function ProductionSection({ onNavigate }: ProductionSectionProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)
  const [sewingCost, setSewingCost] = useState("")

  // دالة لجلب الطلبات التي دخلت مرحلة الإنتاج (أي طلب حالته ليست pending أو rejected)
  const fetchProductionOrders = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:8000/orders/")
      if (response.ok) {
        const data: Order[] = await response.json()
        // بنفلتر عشان نجيب بس الطلبات اللي الإدارة وافقت عليها
        // أي حاجة مش pending ومش rejected ومش completed لسه، تبقى في الإنتاج
        const activeOrders = data.filter(o => 
          o.status !== "pending" && 
          o.status !== "rejected"
        )
        setOrders(activeOrders)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProductionOrders()
  }, [])

  // دالة لتحديث مرحلة الإنتاج
  const updateStage = async (order: Order) => {
    const { id, status: currentStatus, total_quantity } = order
    let nextStatus = ""
    
    // تحديد المرحلة التالية بناءً على المرحلة الحالية
    switch (currentStatus) {
      case "accepted": nextStatus = "cutting"; break;      // من مقبول -> قص
      case "cutting": nextStatus = "sewing"; break;        // من قص -> خياطة
      case "sewing": nextStatus = "quality"; break;        // من خياطة -> جودة
      case "quality": nextStatus = "packaging"; break;     // من جودة -> تغليف
      case "packaging": nextStatus = "completed"; break;   // من تغليف -> تم الانتهاء
      default: return;
    }

    try {
      await fetch(`http://localhost:8000/orders/${id}/status?status=${nextStatus}`, { method: "PUT" })

      if (currentStatus === "sewing") {
        const cost = calcSectionCost(total_quantity, toNumber(sewingCost))
        await postExpense(cost, `Sewing cost for order #${id}`)
      }
      fetchProductionOrders() // تحديث الشاشة
    } catch (error) {
      console.error("Error updating stage:", error)
    }
  }

  // دالة مساعدة لتحديد نسبة التقدم وشكل المرحلة
  const getProgress = (status: string) => {
    switch (status) {
      case "accepted": return { value: 10, label: "جاهز للقص", icon: Scissors, color: "bg-gray-500" }
      case "cutting": return { value: 30, label: "مرحلة القص", icon: Scissors, color: "bg-blue-500" }
      case "sewing": return { value: 50, label: "مرحلة الخياطة", icon: Shirt, color: "bg-yellow-500" }
      case "quality": return { value: 75, label: "مرحلة الجودة", icon: Activity, color: "bg-purple-500" }
      case "packaging": return { value: 90, label: "مرحلة التعبئة", icon: Package, color: "bg-orange-500" }
      case "completed": return { value: 100, label: "تم الانتهاء", icon: CheckCircle, color: "bg-green-600" }
      default: return { value: 0, label: "غير معروف", icon: Cpu, color: "bg-gray-300" }
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full overflow-y-auto">
      <CardHeader className="border-b border-border bg-sidebar sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit">
            <ArrowRight className="ml-2 h-4 w-4" />
            رجوع للوحة التحكم
          </Button>
          <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center gap-2">
            <Cpu className="h-7 w-7 text-primary" />
            خطوط الإنتاج الحية
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={fetchProductionOrders}>
             <RefreshCcw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          <div className="text-sm mb-2">Sewing cost per unit (used when moving from sewing to quality):</div>
          <input
            type="number"
            value={sewingCost}
            onChange={(e) => setSewingCost(e.target.value)}
            placeholder="e.g. 12"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </div>
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground flex justify-between items-center">
           <span>أوامر التشغيل الجارية</span>
           <Badge variant="outline" className="text-lg px-3">{orders.filter(o => o.status !== 'completed').length} قيد العمل</Badge>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-xl">
            <Cpu className="h-12 w-12 mx-auto mb-4 opacity-50" />
            لا توجد أوامر إنتاج نشطة حالياً.
            <br />
            (تأكد من قبول الطلبات من صفحة الإدارة أولاً)
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => {
              const info = getProgress(order.status)
              const StageIcon = info.icon

              return (
                <Card key={order.id} className={`border shadow-sm transition-all hover:shadow-md ${order.status === 'completed' ? 'opacity-70 bg-muted/50' : 'bg-card'}`}>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-xl">{order.product_name}</h3>
                        <p className="text-sm text-muted-foreground">العميل: {order.client_name}</p>
                      </div>
                      <Badge className={`${info.color} text-white hover:${info.color} px-3 py-1 text-sm`}>
                         <StageIcon className="w-4 h-4 mr-1 inline" />
                         {info.label}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="flex justify-between text-sm mb-2 font-medium">
                      <span>التقدم: {info.value}%</span>
                      <span>الكمية: {order.total_quantity} قطعة</span>
                    </div>
                    <Progress value={info.value} className="h-3" />
                  </CardContent>
                  <CardFooter className="pt-2 flex justify-end">
                    {order.status !== 'completed' ? (
                      <Button onClick={() => updateStage(order)} className="w-full sm:w-auto">
                        انتقال للمرحلة التالية
                        <ArrowLeft className="mr-2 h-4 w-4" />
                      </Button>
                    ) : (
                      <div className="flex items-center text-green-600 font-bold">
                        <CheckCircle className="ml-2 h-5 w-5" />
                        تم التسليم للمخازن
                      </div>
                    )}
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}