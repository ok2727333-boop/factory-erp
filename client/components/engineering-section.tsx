"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, Calculator, Wrench } from "lucide-react"

interface EngineeringSectionProps {
  onNavigate: (view: ViewType) => void
}

export default function EngineeringSection({ onNavigate }: EngineeringSectionProps) {
  const [workerData, setWorkerData] = useState({
    name: "",
    times: [0, 0, 0, 0, 0],
  })
  const [threadDist, setThreadDist] = useState(0)

  const avg =
    workerData.times.filter((t) => t > 0).reduce((a, b) => a + b, 0) /
      (workerData.times.filter((t) => t > 0).length || 1) || 0
  const eff100 = avg > 0 ? 3600 / avg : 0
  const eff80 = eff100 * 0.8
  const threadUsage = threadDist * 2.5

  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-2">
          <Wrench className="h-7 w-7 text-primary" />
          الهندسة الصناعية
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          قياسات إنتاجية العامل
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-muted">
                <th className="border border-border p-2 text-foreground">اسم العامل</th>
                <th className="border border-border p-2 text-foreground">س1</th>
                <th className="border border-border p-2 text-foreground">س2</th>
                <th className="border border-border p-2 text-foreground">س3</th>
                <th className="border border-border p-2 text-foreground">س4</th>
                <th className="border border-border p-2 text-foreground">س5</th>
                <th className="border border-border p-2 text-foreground">المتوسط</th>
                <th className="border border-border p-2 text-foreground">كفاءة 100%</th>
                <th className="border border-border p-2 text-foreground">كفاءة 80%</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-1">
                  <Input
                    placeholder="الاسم"
                    value={workerData.name}
                    onChange={(e) => setWorkerData({ ...workerData, name: e.target.value })}
                    className="bg-card border-border"
                  />
                </td>
                {workerData.times.map((time, idx) => (
                  <td key={idx} className="border border-border p-1">
                    <Input
                      type="number"
                      value={time || ""}
                      onChange={(e) => {
                        const newTimes = [...workerData.times]
                        newTimes[idx] = Number(e.target.value)
                        setWorkerData({ ...workerData, times: newTimes })
                      }}
                      className="bg-card border-border"
                    />
                  </td>
                ))}
                <td className="border border-border p-1">
                  <Input value={avg.toFixed(2)} readOnly className="bg-muted border-border" />
                </td>
                <td className="border border-border p-1">
                  <Input value={eff100.toFixed(1)} readOnly className="bg-primary/10 border-primary/30 text-primary" />
                </td>
                <td className="border border-border p-1">
                  <Input value={eff80.toFixed(1)} readOnly className="bg-accent/10 border-accent/30 text-accent" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-muted p-4 rounded-lg border-r-4 border-accent font-bold text-foreground">استهلاك الخيوط</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="نوع الماكينة" className="bg-card border-border" />
          <div className="space-y-1">
            <Label className="text-foreground">المسافة المحاكة (سم)</Label>
            <Input
              type="number"
              value={threadDist || ""}
              onChange={(e) => setThreadDist(Number(e.target.value))}
              className="bg-card border-border"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-foreground">كمية الخيط المستهلكة</Label>
            <Input
              value={threadUsage > 0 ? `${threadUsage.toFixed(2)} متر` : ""}
              readOnly
              className="bg-primary/10 border-primary/30 text-primary font-medium"
            />
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Calculator className="ml-2 h-4 w-4" />
          حساب البيانات الهندسية
        </Button>
      </CardContent>
    </Card>
  )
}
