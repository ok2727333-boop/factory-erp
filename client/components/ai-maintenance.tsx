"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Activity, Thermometer, AlertTriangle, CheckCircle, RefreshCcw } from "lucide-react"

export default function AiMaintenance({ onNavigate }: any) {
  const [machines, setMachines] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const scanMachines = async () => {
    setLoading(true)
    const res = await fetch("http://localhost:8000/ai/maintenance/")
    if (res.ok) setMachines(await res.json())
    setLoading(false)
  }

  useEffect(() => { scanMachines() }, [])

  return (
    <Card className="h-full border-0 shadow-none bg-gray-50">
      <CardHeader className="flex flex-row justify-between items-center bg-white border-b p-6">
        <div>
            <CardTitle className="text-2xl flex items-center gap-2"><Activity className="text-blue-600"/> الصيانة الوقائية الذكية</CardTitle>
            <p className="text-gray-500 text-sm mt-1">مراقبة حية لحالة الماكينات باستخدام حساسات AI IoT</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
            <Button onClick={scanMachines} disabled={loading}><RefreshCcw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`}/> فحص جديد</Button>
        </div>
      </CardHeader>
      <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map(m => (
            <div key={m.id} className={`border-2 rounded-xl p-6 bg-white shadow-sm relative overflow-hidden ${m.status === 'critical' ? 'border-red-500' : m.status === 'warning' ? 'border-orange-400' : 'border-green-500'}`}>
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg">{m.name}</h3>
                    {m.status === 'critical' ? <AlertTriangle className="text-red-500 animate-pulse"/> : <CheckCircle className="text-green-500"/>}
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm"><span>حرارة الموتور:</span><span className="font-mono font-bold flex items-center gap-1"><Thermometer className="h-3 w-3"/> {m.temp}°C</span></div>
                    <div className="flex justify-between text-sm"><span>الاهتزاز:</span><span className="font-mono font-bold">{m.vibration} Hz</span></div>
                    <div className={`mt-4 p-3 rounded-lg text-sm font-bold text-center ${m.status === 'critical' ? 'bg-red-100 text-red-700' : m.status === 'warning' ? 'bg-orange-100 text-orange-800' : 'bg-green-100 text-green-700'}`}>
                        توصية AI: {m.action}
                    </div>
                </div>
            </div>
        ))}
      </CardContent>
    </Card>
  )
}