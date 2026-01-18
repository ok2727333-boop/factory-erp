"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Scissors, Ruler, Save, RefreshCcw } from "lucide-react"
import { calcSectionCost, postExpense, toNumber } from "@/lib/production-cost"

interface CuttingSectionProps {
  onNavigate: (view: ViewType) => void
}

interface Order {
  id: number
  client_name: string
  product_name: string
  total_quantity: number
  status: string
}

export default function CuttingSection({ onNavigate }: CuttingSectionProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [consumption, setConsumption] = useState<string>("")
  const [fabricPrice, setFabricPrice] = useState<string>("") // استهلاك القطعة الواحدة
  const [loading, setLoading] = useState(false)

  // 1. جلب الطلبات المقبولة فقط (الجاهزة للقص)
  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:8000/orders/")
      if (res.ok) {
        const data = await res.json()
        // بنفلتر عشان نجيب اللي حالتهم "accepted" بس
        setOrders(data.filter((o: Order) => o.status === "accepted"))
      }
    } catch (err) { console.error(err) }
  }

  useEffect(() => { fetchOrders() }, [])

  // 2. حساب القماش المطلوب
  const totalFabricNumber = selectedOrder ? selectedOrder.total_quantity * toNumber(consumption) : 0
  const totalFabric = totalFabricNumber ? totalFabricNumber.toFixed(2) : "0"
  const cuttingCost = calcSectionCost(totalFabricNumber, toNumber(fabricPrice))

  // 3. تأكيد القص (تحويل الحالة وتحديث السيرفر)
  const handleStartCutting = async () => {
    if (!selectedOrder) return
    setLoading(true)
    try {
      // تحديث الحالة لـ "cutting"
      await fetch(`http://localhost:8000/orders/${selectedOrder.id}/status?status=cutting`, { method: "PUT" })

      if (cuttingCost > 0) {
        await postExpense(cuttingCost, `Cutting materials for order #${selectedOrder.id}`)
      }
      
      // (اختياري) هنا ممكن نخصم القماش من المخزن لو المخزن مربوط
      
      alert(`تم تحويل الطلب #${selectedOrder.id} للقص، وتم تسجيل سحب ${totalFabric} وحدة من الخام.`)
      setSelectedOrder(null)
      setConsumption("")
      setFabricPrice("")
      fetchOrders() // تحديث القائمة
    } catch (err) {
      alert("حدث خطأ")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b border-border bg-sidebar">
        <div className="flex justify-between items-center">
          <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit">
            <ArrowRight className="ml-2 h-4 w-4" /> رجوع
          </Button>
          <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center gap-2">
            <Scissors className="h-7 w-7 text-orange-500" />
            قسم القص الفني
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={fetchOrders}><RefreshCcw className="h-5 w-5"/></Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* القائمة اليمنى: طلبات الانتظار */}
        <div className="space-y-4">
            <h3 className="font-bold text-lg border-r-4 border-orange-500 pr-2">أوامر شغل جاهزة للقص ({orders.length})</h3>
            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {orders.length === 0 ? (
                    <div className="text-center text-gray-500 py-8 border rounded-lg">لا توجد طلبات جديدة مقبولة</div>
                ) : (
                    orders.map(order => (
                        <div 
                            key={order.id} 
                            onClick={() => setSelectedOrder(order)}
                            className={`p-4 border rounded-xl cursor-pointer transition-all hover:bg-orange-50 ${selectedOrder?.id === order.id ? 'border-orange-500 bg-orange-50 shadow-md' : 'bg-white'}`}
                        >
                            <div className="flex justify-between font-bold">
                                <span>#{order.id} {order.client_name}</span>
                                <Badge variant="outline">{order.total_quantity} قطعة</Badge>
                            </div>
                            <div className="text-sm text-gray-500 mt-1">{order.product_name}</div>
                        </div>
                    ))
                )}
            </div>
        </div>

        {/* القائمة اليسرى: الآلة الحاسبة */}
        <div className="bg-gray-50 p-6 rounded-xl border h-fit">
            {selectedOrder ? (
                <div className="space-y-6 animate-in fade-in zoom-in">
                    <div className="text-center border-b pb-4">
                        <h2 className="text-xl font-bold text-orange-700">تجهيز أمر القص #{selectedOrder.id}</h2>
                        <p className="text-gray-600">المنتج: {selectedOrder.product_name}</p>
                    </div>

                    <div className="space-y-4">
                        <label className="font-bold text-sm">استهلاك القطعة الواحدة (متر/كيلو):</label>
                        <div className="flex items-center gap-2">
                            <Ruler className="text-gray-400" />
                            <Input 
                                type="number" 
                                placeholder="مثال: 1.5" 
                                value={consumption}
                                onChange={(e) => setConsumption(e.target.value)}
                                className="text-lg bg-white"
                            />
                        </div>

                        {totalFabricNumber > 0 && (
                            <div className="bg-blue-100 p-4 rounded-lg text-center border border-blue-200">
                                <div className="text-blue-800 font-bold text-sm">إجمالي الخام المطلوب سحبه</div>
                                <div className="text-3xl font-black text-blue-900 mt-1">{totalFabric} <span className="text-sm font-normal">وحدة</span></div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="font-bold text-sm">Fabric price per unit (used to calculate cutting cost):</label>
                            <Input
                                type="number"
                                placeholder="e.g. 25"
                                value={fabricPrice}
                                onChange={(e) => setFabricPrice(e.target.value)}
                                className="text-lg bg-white"
                            />
                        </div>

                        {cuttingCost > 0 && (
                            <div className="bg-green-100 p-4 rounded-lg text-center border border-green-200">
                                <div className="text-green-800 font-bold text-sm">Estimated cutting cost</div>
                                <div className="text-3xl font-black text-green-900 mt-1">{cuttingCost}</div>
                            </div>
                        )}

                        <Button 
                            onClick={handleStartCutting} 
                            disabled={!consumption || loading}
                            className="w-full h-12 text-lg bg-orange-600 hover:bg-orange-700"
                        >
                            {loading ? "جاري التسجيل..." : "تأكيد السحب والبدء"}
                        </Button>
                    </div>
                </div>
            ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 py-12">
                    <Scissors className="h-16 w-16 opacity-20" />
                    <p>اختر طلبية من القائمة للبدء</p>
                </div>
            )}
        </div>

      </CardContent>
    </Card>
  )
}