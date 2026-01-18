"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Package, Check, Printer, RefreshCcw } from "lucide-react"
import { calcSectionCost, postExpense, toNumber } from "@/lib/production-cost"

interface PackagingProps { onNavigate: (view: ViewType) => void }

export default function PackagingSection({ onNavigate }: PackagingProps) {
  const [orders, setOrders] = useState<any[]>([])
  const [packagingCost, setPackagingCost] = useState("")

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:8000/orders/")
    if (res.ok) {
      const data = await res.json()
      // بنجيب اللي خلص جودة (packaging)
      setOrders(data.filter((o: any) => o.status === "packaging"))
    }
  }

  useEffect(() => { fetchOrders() }, [])

  const handleFinish = async (order: any) => {
    if(confirm("Mark this order as completed?")) {
        await fetch(`http://localhost:8000/orders/${order.id}/status?status=completed`, { method: "PUT" })

        const cost = calcSectionCost(order.total_quantity, toNumber(packagingCost))
        await postExpense(cost, `Packaging cost for order #${order.id}`)

        fetchOrders()
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b bg-sidebar flex flex-row justify-between items-center">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
        <CardTitle className="flex items-center gap-2"><Package className="text-yellow-600"/> التعبئة والتغليف (Final Packaging)</CardTitle>
        <Button variant="ghost" onClick={fetchOrders}><RefreshCcw/></Button>
      </CardHeader>

      <div className="px-6 pt-4">
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          <div className="text-sm mb-2">Packaging cost per unit:</div>
          <Input
            type="number"
            value={packagingCost}
            onChange={(e) => setPackagingCost(e.target.value)}
            placeholder="e.g. 3"
          />
        </div>
      </div>
      <CardContent className="pt-6">
        <div className="space-y-4">
            {orders.length === 0 ? <p className="text-center text-gray-500 py-10">لا توجد طلبات في مرحلة التغليف.</p> :
            orders.map(order => (
                <div key={order.id} className="flex flex-col md:flex-row justify-between items-center p-4 border rounded-lg bg-yellow-50">
                    <div>
                        <h3 className="font-bold text-lg">طلبية #{order.id} - {order.client_name}</h3>
                        <p className="text-gray-600">{order.product_name} | الكمية: {order.total_quantity}</p>
                    </div>
                    <div className="flex gap-2 mt-4 md:mt-0">
                        <Button variant="outline"><Printer className="ml-2 h-4 w-4"/> طباعة الليبول</Button>
                        <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => handleFinish(order)}>
                            <Check className="ml-2 h-4 w-4"/> تم التسليم نهائياً
                        </Button>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}