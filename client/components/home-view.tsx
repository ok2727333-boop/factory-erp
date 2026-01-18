"use client"

import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Factory, User, Cpu, Sparkles } from "lucide-react"

interface HomeViewProps {
  onNavigate: (view: ViewType) => void
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <Card className="border-border bg-card shadow-2xl overflow-hidden">
      <CardHeader className="text-center border-b border-border pb-8 bg-sidebar">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-primary/10">
            <Factory className="h-10 w-10 text-primary" />
          </div>
          <div className="p-2 rounded-lg bg-accent/10">
            <Cpu className="h-6 w-6 text-accent animate-pulse" />
          </div>
        </div>
        <CardTitle className="text-3xl font-bold text-sidebar-foreground">نظام إدارة مصانع الملابس الذكي</CardTitle>
        <p className="text-primary mt-2 text-lg font-medium">Manufacturers ERP System - AI Powered</p>
        <div className="flex items-center justify-center gap-2 mt-4 text-sm text-sidebar-foreground/70">
          <Sparkles className="h-4 w-4 text-accent" />
          <span>مدعوم بالذكاء الاصطناعي للتخطيط الذكي والتنبؤ</span>
        </div>
      </CardHeader>
      <CardContent className="pt-8 pb-8 bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Button
            onClick={() => onNavigate("client")}
            className="h-24 text-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-[1.02] shadow-lg"
          >
            <User className="ml-3 h-8 w-8" />
            بوابة العميل
          </Button>
          <Button
            onClick={() => onNavigate("login")}
            variant="outline"
            className="h-24 text-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all hover:scale-[1.02]"
          >
            <Factory className="ml-3 h-8 w-8" />
            بوابة الإدارة
          </Button>
        </div>

        <div className="mt-10 p-6 bg-muted rounded-xl border border-border">
          <h3 className="text-lg font-bold text-foreground text-center mb-4">مميزات الذكاء الاصطناعي</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-sm">
            <div className="p-4 bg-card rounded-lg shadow-sm border border-border hover:border-primary transition-colors">
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-primary" />
              </div>
              <p className="text-foreground font-medium">موازنة خطوط الإنتاج</p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow-sm border border-border hover:border-primary transition-colors">
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-accent/10 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-accent" />
              </div>
              <p className="text-foreground font-medium">التنبؤ بموعد التسليم</p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow-sm border border-border hover:border-primary transition-colors">
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-primary" />
              </div>
              <p className="text-foreground font-medium">الصيانة الوقائية</p>
            </div>
            <div className="p-4 bg-card rounded-lg shadow-sm border border-border hover:border-primary transition-colors">
              <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-accent/10 flex items-center justify-center">
                <Cpu className="h-5 w-5 text-accent" />
              </div>
              <p className="text-foreground font-medium">تحليل كفاءة العمال</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
