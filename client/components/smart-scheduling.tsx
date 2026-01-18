"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Brain, Calendar, ArrowUpCircle, MinusCircle } from "lucide-react"

export default function SmartScheduling({ onNavigate }: any) {
  const [plans, setPlans] = useState<any[]>([])

  useEffect(() => {
    // هنا بننادي على الرابط الجديد
    fetch("http://localhost:8000/ai/smart-scheduling/").then(r => r.json()).then(setPlans)
  }, [])

  return (
    <Card className="h-full border-0 shadow-none bg-gray-50">
      <CardHeader className="bg-white border-b p-6 flex flex-row justify-between">
        <CardTitle className="text-2xl flex items-center gap-2">
            <Brain className="text-green-600"/> الجدولة الذكية للإنتاج
        </CardTitle>
        <Button variant="outline" onClick={() => onNavigate("dashboard")}>
            <ArrowRight className="ml-2 h-4 w-4"/> رجوع
        </Button>
      </CardHeader>
      <CardContent className="p-8">
        <div className="mb-6 bg-white p-4 rounded-lg border text-gray-600">
            💡 قام النظام بتحليل الطلبات المعلقة واقترح الجدول الزمني التالي بناءً على الأولويات.
        </div>
        
        <div className="space-y-4">
            {plans.length === 0 ? <p className="text-center py-10">لا توجد طلبات معلقة للتخطيط.</p> : 
            plans.map((p, i) => (
                <div key={p.id} className="bg-white border rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition-all">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">#{i+1}</div>
                        <div>
                            <h3 className="font-bold text-lg">طلبية #{p.id} - {p.client}</h3>
                            <p className="text-gray-500 text-sm">{p.product} ({p.qty} قطعة)</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-6 text-right">
                        <div>
                            <div className="text-xs text-gray-400">الأولوية</div>
                            <div className={`font-bold flex items-center gap-1 ${p.priority === 'عالية' ? 'text-red-600' : 'text-blue-600'}`}>
                                {p.priority === 'عالية' ? <ArrowUpCircle className="h-4 w-4"/> : <MinusCircle className="h-4 w-4"/>}
                                {p.priority}
                            </div>
                        </div>
                        <div className="bg-green-50 px-4 py-2 rounded-lg border border-green-100">
                            <div className="text-xs text-green-600 mb-1">الموعد المقترح للبدء</div>
                            <div className="font-bold text-green-800 flex items-center gap-2"><Calendar className="h-4 w-4"/> {p.suggested_start}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  )
}