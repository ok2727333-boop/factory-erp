"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Gauge, AlertTriangle, CheckCircle, Wrench, Clock } from "lucide-react"

interface PredictiveMaintenanceProps {
  onNavigate: (view: ViewType) => void
}

interface Machine {
  id: string
  name: string
  hoursUsed: number
  lastMaintenance: string
  health: number
  prediction: string
  status: "good" | "warning" | "critical"
}

export default function PredictiveMaintenance({ onNavigate }: PredictiveMaintenanceProps) {
  const [machines, setMachines] = useState<Machine[]>([
    {
      id: "1",
      name: "ماكينة أوفرلوك #1",
      hoursUsed: 1200,
      lastMaintenance: "2025-12-15",
      health: 85,
      prediction: "",
      status: "good",
    },
    {
      id: "2",
      name: "ماكينة سنجل نيدل #2",
      hoursUsed: 2500,
      lastMaintenance: "2025-10-20",
      health: 45,
      prediction: "",
      status: "warning",
    },
    {
      id: "3",
      name: "ماكينة الأزرار",
      hoursUsed: 3200,
      lastMaintenance: "2025-08-10",
      health: 25,
      prediction: "",
      status: "critical",
    },
  ])

  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const analyzeAll = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      const analyzed = machines.map((m) => {
        let prediction = ""
        let status: "good" | "warning" | "critical" = "good"

        if (m.hoursUsed > 3000) {
          prediction = "صيانة فورية مطلوبة خلال 48 ساعة"
          status = "critical"
        } else if (m.hoursUsed > 2000) {
          prediction = "صيانة مطلوبة خلال أسبوع"
          status = "warning"
        } else {
          prediction = "الماكينة في حالة جيدة - الصيانة القادمة بعد 30 يوم"
          status = "good"
        }

        return {
          ...m,
          health: Math.max(10, 100 - Math.floor(m.hoursUsed / 35)),
          prediction,
          status,
        }
      })
      setMachines(analyzed)
      setIsAnalyzing(false)
    }, 2000)
  }

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "critical":
        return "border-destructive/50 bg-destructive/5"
      case "warning":
        return "border-accent/50 bg-accent/5"
      default:
        return "border-primary/50 bg-primary/5"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-destructive" />
      case "warning":
        return <Clock className="h-5 w-5 text-accent" />
      default:
        return <CheckCircle className="h-5 w-5 text-primary" />
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-3">
          <Gauge className="h-8 w-8 text-primary" />
          الصيانة الوقائية الذكية
        </CardTitle>
        <p className="text-center text-sidebar-foreground/70 mt-2">
          Predictive Maintenance - التنبؤ بأعطال الماكينات قبل حدوثها
        </p>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="bg-primary/5 p-4 rounded-xl border border-primary/20">
          <p className="text-foreground">
            <strong className="text-primary">كيف يعمل النظام:</strong> يحلل الذكاء الاصطناعي عدد ساعات التشغيل وتاريخ
            آخر صيانة للتنبؤ بموعد العطل المحتمل ومنع توقف خط الإنتاج.
          </p>
        </div>

        <div className="space-y-4">
          {machines.map((machine) => (
            <div key={machine.id} className={`p-5 rounded-xl border-2 ${getStatusStyles(machine.status)}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Wrench className="h-6 w-6 text-primary" />
                  <h3 className="font-bold text-lg text-foreground">{machine.name}</h3>
                </div>
                {getStatusIcon(machine.status)}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <Label className="text-foreground">ساعات التشغيل</Label>
                  <Input
                    type="number"
                    value={machine.hoursUsed}
                    onChange={(e) => {
                      const updated = machines.map((m) =>
                        m.id === machine.id ? { ...m, hoursUsed: Number(e.target.value) } : m,
                      )
                      setMachines(updated)
                    }}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <Label className="text-foreground">آخر صيانة</Label>
                  <Input
                    type="date"
                    value={machine.lastMaintenance}
                    onChange={(e) => {
                      const updated = machines.map((m) =>
                        m.id === machine.id ? { ...m, lastMaintenance: e.target.value } : m,
                      )
                      setMachines(updated)
                    }}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <Label className="text-foreground">صحة الماكينة</Label>
                  <div className="flex items-center gap-2 mt-2">
                    <Progress value={machine.health} className="flex-1" />
                    <span className="font-bold text-foreground">{machine.health}%</span>
                  </div>
                </div>
              </div>

              {machine.prediction && (
                <div className="p-3 bg-card rounded-lg border border-border">
                  <strong className="text-foreground">التنبؤ:</strong>{" "}
                  <span className="text-muted-foreground">{machine.prediction}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <Button
          onClick={analyzeAll}
          disabled={isAnalyzing}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Gauge className="ml-2 h-5 w-5" />
          {isAnalyzing ? "جاري التحليل بالذكاء الاصطناعي..." : "تحليل جميع الماكينات"}
        </Button>
      </CardContent>
    </Card>
  )
}
