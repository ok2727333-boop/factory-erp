"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, LineChart, Cpu, AlertTriangle, CheckCircle2 } from "lucide-react"

interface LineBalancingProps {
  onNavigate: (view: ViewType) => void
}

interface Operation {
  name: string
  smv: number
  machine: string
}

interface BalanceResult {
  operations: { name: string; workers: number; machines: number }[]
  bottleneck: string
  efficiency: number
  recommendation: string
}

export default function LineBalancing({ onNavigate }: LineBalancingProps) {
  const [targetQty, setTargetQty] = useState(1000)
  const [workHours, setWorkHours] = useState(8)
  const [operations, setOperations] = useState<Operation[]>([
    { name: "خياطة الأكمام", smv: 45, machine: "أوفرلوك" },
    { name: "تركيب الياقة", smv: 60, machine: "سنجل نيدل" },
    { name: "خياطة الجوانب", smv: 35, machine: "أوفرلوك" },
    { name: "تركيب الأزرار", smv: 25, machine: "ماكينة أزرار" },
  ])

  const [result, setResult] = useState<BalanceResult | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateBalance = () => {
    setIsCalculating(true)
    setTimeout(() => {
      const minutesPerDay = workHours * 60
      const targetPerMinute = targetQty / minutesPerDay

      const balanced = operations.map((op) => {
        const workers = Math.ceil((op.smv * targetPerMinute) / 60)
        return {
          name: op.name,
          workers,
          machines: workers,
        }
      })

      const maxWorkers = Math.max(...balanced.map((b) => b.workers))
      const bottleneckOp = balanced.find((b) => b.workers === maxWorkers)

      const totalWorkers = balanced.reduce((sum, b) => sum + b.workers, 0)
      const efficiency = Math.round((operations.reduce((sum, op) => sum + op.smv, 0) / (maxWorkers * 60)) * 100)

      setResult({
        operations: balanced,
        bottleneck: bottleneckOp?.name || "",
        efficiency: Math.min(efficiency, 98),
        recommendation: `لإنتاج ${targetQty} قطعة في ${workHours} ساعات، أنت بحاجة إلى ${totalWorkers} عامل و${totalWorkers} ماكينة موزعين كالتالي...`,
      })
      setIsCalculating(false)
    }, 2000)
  }

  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-3">
          <LineChart className="h-8 w-8 text-primary" />
          موازنة خطوط الإنتاج الذكية
        </CardTitle>
        <p className="text-center text-sidebar-foreground/70 mt-2">
          Intelligent Line Balancing باستخدام خوارزميات Optimization
        </p>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        {/* المدخلات */}
        <div className="bg-muted p-6 rounded-xl border border-border">
          <h3 className="font-bold mb-4 text-foreground">بيانات الإنتاج المطلوبة</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-foreground">عدد القطع المطلوبة يومياً</Label>
              <Input
                type="number"
                value={targetQty}
                onChange={(e) => setTargetQty(Number(e.target.value))}
                className="bg-card border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">ساعات العمل اليومية</Label>
              <Input
                type="number"
                value={workHours}
                onChange={(e) => setWorkHours(Number(e.target.value))}
                className="bg-card border-border"
              />
            </div>
          </div>
        </div>

        {/* العمليات */}
        <div>
          <h3 className="font-bold mb-4 text-foreground">العمليات الإنتاجية</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="border border-border p-3 text-foreground">العملية</th>
                  <th className="border border-border p-3 text-foreground">SMV (ثانية)</th>
                  <th className="border border-border p-3 text-foreground">نوع الماكينة</th>
                </tr>
              </thead>
              <tbody>
                {operations.map((op, idx) => (
                  <tr key={idx}>
                    <td className="border border-border p-2">
                      <Input
                        value={op.name}
                        onChange={(e) => {
                          const updated = [...operations]
                          updated[idx].name = e.target.value
                          setOperations(updated)
                        }}
                        className="bg-card border-border"
                      />
                    </td>
                    <td className="border border-border p-2">
                      <Input
                        type="number"
                        value={op.smv}
                        onChange={(e) => {
                          const updated = [...operations]
                          updated[idx].smv = Number(e.target.value)
                          setOperations(updated)
                        }}
                        className="bg-card border-border"
                      />
                    </td>
                    <td className="border border-border p-2">
                      <Input
                        value={op.machine}
                        onChange={(e) => {
                          const updated = [...operations]
                          updated[idx].machine = e.target.value
                          setOperations(updated)
                        }}
                        className="bg-card border-border"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Button
          onClick={calculateBalance}
          disabled={isCalculating}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Cpu className="ml-2 h-5 w-5" />
          {isCalculating ? "جاري الحساب بخوارزميات AI..." : "حساب موازنة الخط الذكية"}
        </Button>

        {/* النتائج */}
        {result && (
          <div className="space-y-4">
            <div className="bg-primary/5 border-2 border-primary/30 p-4 rounded-xl">
              <h3 className="font-bold text-primary flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-5 w-5" />
                نتائج التحليل الذكي
              </h3>
              <p className="mb-4 text-foreground">{result.recommendation}</p>

              <table className="w-full border-collapse mb-4">
                <thead>
                  <tr className="bg-primary/10">
                    <th className="border border-border p-2 text-foreground">العملية</th>
                    <th className="border border-border p-2 text-foreground">عدد العمال</th>
                    <th className="border border-border p-2 text-foreground">عدد الماكينات</th>
                  </tr>
                </thead>
                <tbody>
                  {result.operations.map((op, idx) => (
                    <tr key={idx}>
                      <td className="border border-border p-2 text-center text-foreground">{op.name}</td>
                      <td className="border border-border p-2 text-center text-foreground">{op.workers}</td>
                      <td className="border border-border p-2 text-center text-foreground">{op.machines}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex gap-4 flex-wrap">
                <div className="bg-card p-3 rounded-lg border border-border">
                  <span className="text-sm text-muted-foreground">كفاءة الخط:</span>
                  <span className="text-xl font-bold text-primary mr-2">{result.efficiency}%</span>
                </div>
              </div>
            </div>

            {result.bottleneck && (
              <div className="bg-accent/10 border-2 border-accent/50 p-4 rounded-xl">
                <h3 className="font-bold text-accent-foreground flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-accent" />
                  تحذير: نقطة اختناق محتملة
                </h3>
                <p className="mt-2 text-foreground">
                  العملية "{result.bottleneck}" قد تسبب تأخيراً. يُنصح بإضافة عامل إضافي أو استخدام ماكينة أسرع.
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
