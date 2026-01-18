"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, BarChart3, Users, Zap } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function AiBalancing({ onNavigate }: any) {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetch("http://localhost:8000/ai/balancing/").then(r => r.json()).then(setData)
  }, [])

  return (
    <Card className="h-full border-0 shadow-none bg-gray-50">
      <CardHeader className="bg-white border-b p-6 flex flex-row justify-between">
        <CardTitle className="text-2xl flex items-center gap-2"><BarChart3 className="text-purple-600"/> موازنة خطوط الإنتاج</CardTitle>
        <Button variant="outline" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
      </CardHeader>
      <CardContent className="p-8 max-w-4xl mx-auto space-y-8">
        {data && (
            <>
                <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl flex gap-4 items-start">
                    <Zap className="h-8 w-8 text-blue-600 mt-1" />
                    <div>
                        <h3 className="font-bold text-lg text-blue-800 mb-1">تحليل الذكاء الاصطناعي</h3>
                        <p className="text-gray-700">{data.suggestion}</p>
                    </div>
                </div>

                <div className="grid gap-6">
                    {data.lines.map((line: any, idx: number) => (
                        <div key={idx} className="bg-white p-6 rounded-xl border shadow-sm">
                            <div className="flex justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-xl">{line.name}</h3>
                                    <div className="text-gray-500 flex items-center gap-1 text-sm mt-1"><Users className="h-4 w-4"/> {line.workers} عامل</div>
                                </div>
                                <div className="text-2xl font-black font-mono">{line.efficiency}%</div>
                            </div>
                            <Progress value={line.efficiency} className={`h-4 ${line.efficiency < 70 ? 'bg-red-100' : 'bg-green-100'}`} />
                            <p className="text-xs text-gray-400 mt-2 text-left">معدل الكفاءة الحالية</p>
                        </div>
                    ))}
                </div>
            </>
        )}
      </CardContent>
    </Card>
  )
}