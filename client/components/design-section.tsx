"use client"

import type React from "react"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Save, Palette } from "lucide-react"

interface DesignSectionProps {
  onNavigate: (view: ViewType) => void
}

export default function DesignSection({ onNavigate }: DesignSectionProps) {
  const [embStitches, setEmbStitches] = useState(0)
  const [embRate, setEmbRate] = useState(0)
  const embTotal = (embStitches / 1000) * embRate

  const [embPreview, setEmbPreview] = useState<string | null>(null)
  const [printPreview, setPrintPreview] = useState<string | null>(null)
  const [laserPreview, setLaserPreview] = useState<string | null>(null)

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string | null) => void) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (ev) => setter(ev.target?.result as string)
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
          <Palette className="h-7 w-7 text-primary" />
          إدارة التصميم الفني
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6 bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input placeholder="مصدر الاقتباس" className="bg-card border-border" />
          <Input placeholder="الألوان" className="bg-card border-border" />
        </div>

        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          التطريز / الطباعة / الليزر
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <fieldset className="border border-border rounded-xl p-4 space-y-3 bg-card">
            <legend className="px-2 font-bold text-primary">التطريز</legend>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, setEmbPreview)}
              className="bg-muted border-border"
            />
            <Input placeholder="نوع الغرزة / كثافة الغرز" className="bg-muted border-border" />
            <Input
              type="number"
              placeholder="عدد الغرز"
              value={embStitches || ""}
              onChange={(e) => setEmbStitches(Number(e.target.value))}
              className="bg-muted border-border"
            />
            <Input
              type="number"
              placeholder="سعر الـ 1000 غرزة"
              value={embRate || ""}
              onChange={(e) => setEmbRate(Number(e.target.value))}
              className="bg-muted border-border"
            />
            <Input
              value={embTotal > 0 ? embTotal.toFixed(2) : ""}
              placeholder="التكلفة النهائية"
              readOnly
              className="bg-primary/10 border-primary/30 text-primary font-medium"
            />
            {embPreview && (
              <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted">
                <img
                  src={embPreview || "/placeholder.svg"}
                  alt="معاينة"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
          </fieldset>

          <fieldset className="border border-border rounded-xl p-4 space-y-3 bg-card">
            <legend className="px-2 font-bold text-primary">الطباعة</legend>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, setPrintPreview)}
              className="bg-muted border-border"
            />
            <Input placeholder="مكان الطباعة / المساحة" className="bg-muted border-border" />
            <select className="w-full p-2 border border-border rounded-lg bg-muted text-foreground">
              <option>ديجيتال</option>
              <option>سلك سكرين</option>
            </select>
            {printPreview && (
              <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted">
                <img
                  src={printPreview || "/placeholder.svg"}
                  alt="معاينة"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
          </fieldset>

          <fieldset className="border border-border rounded-xl p-4 space-y-3 bg-card">
            <legend className="px-2 font-bold text-primary">الليزر</legend>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, setLaserPreview)}
              className="bg-muted border-border"
            />
            <Input placeholder="شدة الشعاع / السمك" className="bg-muted border-border" />
            <select className="w-full p-2 border border-border rounded-lg bg-muted text-foreground">
              <option>قص</option>
              <option>نقش</option>
              <option>حفر</option>
            </select>
            {laserPreview && (
              <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-muted">
                <img
                  src={laserPreview || "/placeholder.svg"}
                  alt="معاينة"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}
          </fieldset>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Save className="ml-2 h-4 w-4" />
          حفظ وطباعة
        </Button>
      </CardContent>
    </Card>
  )
}
