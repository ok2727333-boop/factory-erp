"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Settings } from "lucide-react"

interface TemplateProps { 
    onNavigate: (view: ViewType) => void,
    title: string,
    color: string 
}

export default function SectionTemplate({ onNavigate, title, color }: TemplateProps) {
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    fetch("http://localhost:8000/orders/").then(r => r.json()).then(setOrders)
  }, [])

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b bg-sidebar flex flex-row justify-between items-center">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
        <CardTitle className="flex items-center gap-2" style={{color: color}}><Settings/> {title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed">
            <h3 className="text-xl font-bold text-gray-600">جدول مهام قسم {title}</h3>
            <p className="text-gray-400">جاري عرض جميع الطلبات الحالية للاطلاع</p>
        </div>
        <div className="mt-6 grid gap-4">
            {orders.slice(0, 5).map(o => (
                <div key={o.id} className="p-3 border rounded hover:bg-gray-50 flex justify-between">
                    <span>#{o.id} {o.client_name}</span>
                    <span className="text-sm bg-gray-200 px-2 rounded">{o.status}</span>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}