"use client"

import type React from "react"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Save, Scissors } from "lucide-react"

interface PatternSectionProps {
  onNavigate: (view: ViewType) => void
}

export default function PatternSection({ onNavigate }: PatternSectionProps) {
  const [preview, setPreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => setPreview(ev.target?.result as string)
      reader.readAsDataURL(file)
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center justify-center gap-2">
          <Scissors className="h-7 w-7 text-primary" />
          إدارة الباترون والماركر
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="المقاسات" className="bg-card border-border" />
          <Input placeholder="تدريج المقاسات" className="bg-card border-border" />
          <Input type="number" placeholder="كفاءة التعشيق %" className="bg-card border-border" />
          <select className="p-2 border border-border rounded-lg bg-card text-foreground">
            <option>آلي</option>
            <option>يدوي</option>
          </select>
          <Input placeholder="طول وعرض الماركر" className="bg-card border-border" />
          <Input type="file" accept="image/*" onChange={handleImageChange} className="bg-card border-border" />
        </div>

        {preview && (
          <div className="h-48 border-2 border-dashed border-primary rounded-xl flex items-center justify-center bg-muted">
            <img
              src={preview || "/placeholder.svg"}
              alt="معاينة الباترون"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Save className="ml-2 h-4 w-4" />
          حفظ
        </Button>
      </CardContent>
    </Card>
  )
}
