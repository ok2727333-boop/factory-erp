"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ArrowRight, ShieldCheck, CheckCircle, XCircle, RefreshCcw } from "lucide-react"
import { calcSectionCost, postExpense, toNumber } from "@/lib/production-cost"

interface QualitySectionProps { onNavigate: (view: ViewType) => void }

export default function QualitySection({ onNavigate }: QualitySectionProps) {
  const [orders, setOrders] = useState<any[]>([])
  const [inspectionCost, setInspectionCost] = useState("")

  const fetchOrders = async () => {
    const res = await fetch("http://localhost:8000/orders/")
    if (res.ok) {
      const data = await res.json()
      setOrders(data.filter((o: any) => o.status === "sewing" || o.status === "quality"))
    }
  }
  useEffect(() => { fetchOrders() }, [])

  const handleDecision = async (order: any, decision: "pass" | "fail") => {
    const newStatus = decision === "pass" ? "packaging" : "sewing"
    await fetch(`http://localhost:8000/orders/${order.id}/status?status=${newStatus}`, { method: "PUT" })

    const cost = calcSectionCost(order.total_quantity, toNumber(inspectionCost))
    await postExpense(cost, `Quality inspection cost for order #${order.id}`)

    fetchOrders()
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b bg-sidebar flex justify-between items-center">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
        <CardTitle className="flex items-center gap-2"><ShieldCheck className="text-green-600"/> فحص الجودة</CardTitle>
        <Button variant="ghost" onClick={fetchOrders}><RefreshCcw/></Button>
      </CardHeader>

      <div className="px-6 pt-4">
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          <div className="text-sm mb-2">Inspection cost per unit:</div>
          <Input
            type="number"
            value={inspectionCost}
            onChange={(e) => setInspectionCost(e.target.value)}
            placeholder="e.g. 5"
          />
        </div>
      </div>
      <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.map(order => (
          <div key={order.id} className="border rounded-xl p-4 bg-white shadow-sm">
            <div className="flex justify-between items-start mb-2"><span className="font-bold">#{order.id} {order.client_name}</span><Badge variant="outline">{order.status}</Badge></div>
            <p className="text-gray-600 mb-4">{order.product_name} ({order.total_quantity} قطعة)</p>
            <div className="flex gap-2">
              <Button className="flex-1 bg-green-600" onClick={() => handleDecision(order, "pass")}><CheckCircle className="ml-2 h-4 w-4"/> مقبول</Button>
              <Button variant="destructive" className="flex-1" onClick={() => handleDecision(order, "fail")}><XCircle className="ml-2 h-4 w-4"/> مرفوض</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}