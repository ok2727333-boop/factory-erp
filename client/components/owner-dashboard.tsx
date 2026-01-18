"use client"

import { useState, useEffect } from "react"
import type { ViewType, Order } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight, DollarSign, Activity, ShoppingCart, RefreshCcw, Printer,
  Palette, Calendar, Wrench, Scissors, Cpu, Shield, Warehouse, Brain, LineChart, Gauge, Clock, Package
} from "lucide-react"

interface OwnerDashboardProps {
  onNavigate: (view: ViewType) => void
}

export default function OwnerDashboard({ onNavigate }: OwnerDashboardProps) {
  const [stats, setStats] = useState<any>(null)
  const [recentOrders, setRecentOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(false)

  // 1. أقسام المصنع (زراير سوداء)
  const factorySections = [
    { id: "design", label: "التصميم", icon: Palette, view: "design" as ViewType },
    { id: "planning", label: "التخطيط", icon: Calendar, view: "planning" as ViewType },
    { id: "finance", label: "المالية", icon: DollarSign, view: "finance" as ViewType },
    { id: "engineering", label: "الهندسية", icon: Wrench, view: "engineering" as ViewType },
    { id: "pattern", label: "الباترون", icon: Scissors, view: "pattern" as ViewType },
    { id: "cutting", label: "القص", icon: Scissors, view: "cutting" as ViewType },
    { id: "production", label: "الإنتاج", icon: Cpu, view: "production" as ViewType },
    { id: "quality", label: "الجودة", icon: Shield, view: "quality" as ViewType },
    { id: "packaging", label: "التعبئة", icon: Package, view: "packaging" as ViewType },
    { id: "store", label: "المخازن", icon: Warehouse, view: "store" as ViewType },
  ]

  // 2. أدوات الذكاء الاصطناعي (زراير بيضاء)
  // التعديل الأخير هنا: ربطنا كل زرار بصفحته الصحيحة 👇
  const aiSections = [
    { id: "lead-time", label: "التنبؤ بموعد التسليم", icon: Clock, view: "lead-time" as ViewType }, 
    { id: "maintenance", label: "الصيانة الوقائية", icon: Gauge, view: "ai-maintenance" as ViewType },
    { id: "line-balancing", label: "موازنة خطوط الإنتاج", icon: LineChart, view: "ai-balancing" as ViewType },
    { id: "ai-planning", label: "التخطيط الذكي AI", icon: Brain, view: "smart-scheduling" as ViewType }, // صفحة الجدولة الجديدة
  ]

  const fetchDashboardData = async () => {
    setLoading(true)
    try {
      const statsRes = await fetch("http://localhost:8000/dashboard-stats/")
      if (statsRes.ok) setStats(await statsRes.json())

      const ordersRes = await fetch("http://localhost:8000/orders/")
      if (ordersRes.ok) setRecentOrders(await ordersRes.json())
    } catch (error) { console.error("Error") } finally { setLoading(false) }
  }

  useEffect(() => { fetchDashboardData() }, [])

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    await fetch(`http://localhost:8000/orders/${id}/status?status=${newStatus}`, { method: "PUT" })
    fetchDashboardData()
  }

  const printInvoice = (order: Order) => {
    const printWindow = window.open('', '', 'height=600,width=800');
    if (printWindow) {
      printWindow.document.write(`
        <html dir="rtl">
          <head><title>فاتورة #${order.id}</title></head>
          <body style="font-family:sans-serif; padding:20px; text-align:center;">
            <h2>🏭 مصنع المستقبل</h2>
            <p>فاتورة طلبية</p>
            <hr/>
            <h3>العميل: ${order.client_name}</h3>
            <h3>المنتج: ${order.product_name} | الكمية: ${order.total_quantity}</h3>
            <script>window.print();</script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full overflow-y-auto">
      <CardHeader className="border-b border-border bg-sidebar sticky top-0 z-10">
        <div className="flex justify-between items-center">
          <Button variant="secondary" onClick={() => onNavigate("home")} className="w-fit">
            <ArrowRight className="ml-2 h-4 w-4" /> خروج
          </Button>
          <CardTitle className="text-2xl text-center text-sidebar-foreground">لوحة القيادة</CardTitle>
          <Button variant="ghost" size="icon" onClick={fetchDashboardData}><RefreshCcw className="h-5 w-5"/></Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-8 bg-background">
        {/* 1. الإحصائيات الملونة */}
        {stats && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div><div className="text-blue-600 font-bold text-sm">صافي الأرباح</div><div className="text-xl font-bold">{stats.financial.profit.toLocaleString()} ج.م</div></div>
                        <DollarSign className="h-8 w-8 text-blue-500 opacity-50"/>
                    </CardContent>
                </Card>
                <Card className="bg-purple-50 border-purple-200">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div><div className="text-purple-600 font-bold text-sm">الإنتاج الجاري</div><div className="text-xl font-bold">{stats.orders.active} طلبية</div></div>
                        <Activity className="h-8 w-8 text-purple-500 opacity-50"/>
                    </CardContent>
                </Card>
                <Card className="bg-orange-50 border-orange-200">
                    <CardContent className="p-4 flex justify-between items-center">
                        <div><div className="text-orange-600 font-bold text-sm">طلبات جديدة</div><div className="text-xl font-bold">{stats.orders.pending} طلب</div></div>
                        <ShoppingCart className="h-8 w-8 text-orange-500 opacity-50"/>
                    </CardContent>
                </Card>
                <Card className={`border ${stats.alerts.low_stock > 0 ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                    <CardContent className="p-4 flex justify-between items-center">
                        <div><div className={stats.alerts.low_stock > 0 ? "text-red-600 font-bold text-sm" : "text-green-600 font-bold text-sm"}>المخزن</div><div className="text-xl font-bold">{stats.alerts.low_stock} نواقص</div></div>
                        <Warehouse className="h-8 w-8 opacity-50"/>
                    </CardContent>
                </Card>
            </div>
        )}

        {/* 2. زراير الـ AI البيضاء */}
        <div className="space-y-2">
            <div className="bg-black text-white p-2 rounded-lg font-bold flex items-center gap-2">
                <Brain className="h-5 w-5 text-green-400" /> أدوات الذكاء الاصطناعي (AI)
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {aiSections.map((section) => (
                    <Button 
                        key={section.id} 
                        onClick={() => onNavigate(section.view)}
                        variant="outline" 
                        className="h-16 flex-col gap-1 border-2 border-green-100 hover:border-green-500 hover:bg-green-50"
                    >
                        <section.icon className="h-5 w-5 text-green-600" />
                        <span className="text-xs font-bold">{section.label}</span>
                    </Button>
                ))}
            </div>
        </div>

        {/* 3. زراير الأقسام السوداء */}
        <div className="space-y-2">
            <div className="bg-gray-200 p-2 rounded-lg font-bold text-gray-800 border-r-4 border-orange-500">
                أقسام المصنع التشغيلية
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {factorySections.map((section) => (
                    <Button
                        key={section.id}
                        onClick={() => onNavigate(section.view)}
                        className="h-24 flex-col gap-2 bg-black hover:bg-gray-800 text-white transition-all shadow-md border border-gray-700"
                    >
                        <section.icon className="h-8 w-8 text-white" />
                        <span className="text-sm font-bold">{section.label}</span>
                    </Button>
                ))}
            </div>
        </div>

        {/* 4. قائمة الطلبات */}
        <div className="bg-white border rounded-xl overflow-hidden mt-8">
            <div className="bg-gray-100 p-3 border-b font-bold flex justify-between">
                <span>إدارة الطلبات الواردة</span>
                <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full">{recentOrders.filter(o=>o.status==='pending').length} انتظار</span>
            </div>
            <div className="max-h-64 overflow-y-auto divide-y">
                {recentOrders.map((order) => (
                    <div key={order.id} className="p-3 flex justify-between items-center hover:bg-gray-50">
                        <div>
                            <div className="font-bold text-sm">#{order.id} - {order.client_name}</div>
                            <div className="text-xs text-gray-500">{order.product_name} ({order.total_quantity})</div>
                        </div>
                        <div className="flex gap-1">
                            <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => printInvoice(order)} title="طباعة">
                                <Printer className="h-4 w-4" />
                            </Button>
                            {order.status === 'pending' && (
                                <>
                                <Button size="sm" onClick={() => handleStatusUpdate(order.id, "accepted")} className="h-8 bg-green-600 text-xs">قبول</Button>
                                <Button size="sm" variant="destructive" onClick={() => handleStatusUpdate(order.id, "rejected")} className="h-8 text-xs">رفض</Button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  )
}