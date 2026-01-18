"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Clock, Brain, Calendar, Sparkles } from "lucide-react"

interface LeadTimeProps {
  onNavigate: (view: ViewType) => void
}

export default function LeadTimePrediction({ onNavigate }: LeadTimeProps) {
  const [qty, setQty] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handlePredict = async () => {
    if (!qty) return
    setLoading(true)
    setResult(null) // إخفاء النتيجة القديمة

    try {
      // محاكاة تفكير الذكاء الاصطناعي (تأخير ثانية ونصف)
      setTimeout(async () => {
        const res = await fetch(`http://localhost:8000/ai/predict-date/?qty=${qty}`)
        if (res.ok) {
          const data = await res.json()
          setResult(data)
        }
        setLoading(false)
      }, 1500)
    } catch (err) {
      setLoading(false)
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" /> رجوع للوحة التحكم
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-yellow-400" />
          التنبؤ بموعد التسليم (AI Prediction)
        </CardTitle>
      </CardHeader>
      
      <CardContent className="pt-10 max-w-2xl mx-auto space-y-8">
        
        <div className="text-center space-y-2">
          <Brain className="h-16 w-16 mx-auto text-primary animate-pulse" />
          <h3 className="text-xl font-bold">المساعد الذكي جاهز للحساب</h3>
          <p className="text-muted-foreground">أدخل كمية الطلبية الجديدة وسأخبرك بأفضل موعد للتسليم بناءً على ضغط العمل الحالي.</p>
        </div>

        <div className="flex gap-4">
          <Input 
            type="number" 
            placeholder="مثال: 500 قطعة" 
            value={qty} 
            onChange={(e) => setQty(e.target.value)} 
            className="text-lg h-14"
          />
          <Button onClick={handlePredict} disabled={loading} className="h-14 px-8 text-lg bg-primary">
            {loading ? "جاري التحليل..." : "احسب الموعد"}
          </Button>
        </div>

        {/* عرض النتيجة */}
        {result && (
          <div className="bg-muted/50 border-2 border-primary/20 rounded-xl p-8 text-center space-y-4 animate-in fade-in zoom-in duration-500">
             <div className="text-lg text-gray-600">التاريخ المتوقع للتسليم هو:</div>
             <div className="text-4xl font-black text-primary flex items-center justify-center gap-3">
                <Calendar className="h-8 w-8" />
                {result.date}
             </div>
             <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-sm font-bold border border-yellow-200">
                بعد حوالي {result.days} يوم
             </div>
             <div className="text-sm text-gray-500 mt-4 bg-white p-3 rounded border">
                💡 <strong>تحليل AI:</strong> {result.reason}
             </div>
          </div>
        )}

      </CardContent>
    </Card>
  )
}