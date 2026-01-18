"use client"

import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Save, Calendar } from "lucide-react"

interface PlanningSectionProps {
  onNavigate: (view: ViewType) => void
}

export default function PlanningSection({ onNavigate }: PlanningSectionProps) {
  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-2">
          <Calendar className="h-7 w-7 text-primary" />
          إدارة التخطيط والمتابعة
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">تخطيط الميرش</div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="اسم العميل" className="bg-card border-border" />
          <Input type="number" placeholder="عدد القطع المطلوبة" className="bg-card border-border" />
          <Input type="file" title="ملف سير العمل" className="bg-card border-border" />
        </div>

        <div className="bg-muted p-4 rounded-lg border-r-4 border-accent font-bold text-foreground">جداول التحكم</div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-muted">
                <th className="border border-border p-3 text-foreground">القسم</th>
                <th className="border border-border p-3 text-foreground">الحالة / الملف</th>
                <th className="border border-border p-3 text-foreground">تعليقات</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2 text-center text-foreground">كنترول الباترون</td>
                <td className="border border-border p-2">
                  <Input type="number" placeholder="عدد القطع" className="bg-card border-border" />
                </td>
                <td className="border border-border p-2">
                  <Input placeholder="مراجعة" className="bg-card border-border" />
                </td>
              </tr>
              <tr>
                <td className="border border-border p-2 text-center text-foreground">كنترول القص</td>
                <td className="border border-border p-2">
                  <Input placeholder="كود الطلبية" className="bg-card border-border" />
                </td>
                <td className="border border-border p-2">
                  <Input placeholder="القطع المقصوصة" className="bg-card border-border" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Save className="ml-2 h-4 w-4" />
          حفظ
        </Button>
      </CardContent>
    </Card>
  )
}
