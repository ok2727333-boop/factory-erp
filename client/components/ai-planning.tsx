"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, Brain, Zap, Target, TrendingUp } from "lucide-react"

interface AIPlanningProps {
  onNavigate: (view: ViewType) => void
}

interface WorkerSkill {
  name: string
  skill: number
  efficiency: number
}

export default function AIPlanning({ onNavigate }: AIPlanningProps) {
  const [smvData, setSmvData] = useState({
    operation: "",
    basicTime: 0,
    allowance: 15,
  })
  const [smvResult, setSMVResult] = useState<number | null>(null)

  const [workers, setWorkers] = useState<WorkerSkill[]>([
    { name: "أحمد محمد", skill: 85, efficiency: 0 },
    { name: "محمود علي", skill: 72, efficiency: 0 },
    { name: "خالد حسن", skill: 91, efficiency: 0 },
    { name: "عمر إبراهيم", skill: 68, efficiency: 0 },
  ])

  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const calculateSMV = () => {
    const smv = smvData.basicTime * (1 + smvData.allowance / 100)
    setSMVResult(smv)
  }

  const analyzeSkills = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      const analyzed = workers.map((w) => ({
        ...w,
        efficiency: Math.round(w.skill * (0.9 + Math.random() * 0.2)),
      }))
      setWorkers(analyzed)
      setIsAnalyzing(false)
    }, 1500)
  }

  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-3">
          <Brain className="h-8 w-8 text-primary" />
          التخطيط الذكي AI
        </CardTitle>
        <p className="text-center text-sidebar-foreground/70 mt-2">هندسة دراسة العمل والزمن (Work Study & SMV)</p>
      </CardHeader>
      <CardContent className="pt-6 space-y-8 bg-background">
        {/* حساب SMV */}
        <div className="bg-primary/5 border border-primary/20 p-6 rounded-xl">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-foreground">
            <Target className="h-5 w-5 text-primary" />
            حساب SMV (Standard Minute Value)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <Label className="text-foreground">اسم العملية</Label>
              <Input
                value={smvData.operation}
                onChange={(e) => setSmvData({ ...smvData, operation: e.target.value })}
                placeholder="مثل: خياطة الأكمام"
                className="bg-card border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">الوقت الأساسي (ثانية)</Label>
              <Input
                type="number"
                value={smvData.basicTime || ""}
                onChange={(e) => setSmvData({ ...smvData, basicTime: Number(e.target.value) })}
                placeholder="45"
                className="bg-card border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-foreground">نسبة السماح %</Label>
              <Input
                type="number"
                value={smvData.allowance}
                onChange={(e) => setSmvData({ ...smvData, allowance: Number(e.target.value) })}
                className="bg-card border-border"
              />
            </div>
          </div>
          <Button onClick={calculateSMV} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Zap className="ml-2 h-4 w-4" />
            حساب SMV
          </Button>
          {smvResult !== null && (
            <div className="mt-4 p-4 bg-card rounded-lg border border-primary/30">
              <p className="text-xl font-bold text-primary">SMV = {smvResult.toFixed(2)} ثانية</p>
              <p className="text-sm text-muted-foreground">
                الإنتاجية المتوقعة: {Math.round(3600 / smvResult)} قطعة/ساعة
              </p>
            </div>
          )}
        </div>

        {/* تحليل مهارات العمال */}
        <div className="bg-accent/5 border border-accent/20 p-6 rounded-xl">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-foreground">
            <TrendingUp className="h-5 w-5 text-accent" />
            تحليل مهارات العمال (Skill Matrix)
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            يقوم الذكاء الاصطناعي بتقييم مستوى كل عامل وتوزيع المهام الصعبة على الأكثر كفاءة
          </p>

          <div className="space-y-4">
            {workers.map((worker, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-card p-4 rounded-lg border border-border">
                <div className="w-32 font-medium text-foreground">{worker.name}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm text-muted-foreground">المهارة: {worker.skill}%</span>
                    <Progress value={worker.skill} className="flex-1" />
                  </div>
                  {worker.efficiency > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-primary">الكفاءة المتوقعة: {worker.efficiency}%</span>
                      <Progress value={worker.efficiency} className="flex-1 [&>div]:bg-primary" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <Button
            onClick={analyzeSkills}
            disabled={isAnalyzing}
            className="mt-4 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Brain className="ml-2 h-4 w-4" />
            {isAnalyzing ? "جاري التحليل..." : "تحليل بالذكاء الاصطناعي"}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
