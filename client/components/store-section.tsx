"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Save, Warehouse, RefreshCcw } from "lucide-react"

interface StoreSectionProps {
  onNavigate: (view: ViewType) => void
}

// تعريف شكل البيانات اللي جاية من بايثون
interface InventoryItem {
  id: number
  item_name: string
  quantity: number
  unit: string
}

export default function StoreSection({ onNavigate }: StoreSectionProps) {
  // 1. متغيرات لتخزين البيانات
  const [items, setItems] = useState<InventoryItem[]>([]) // قائمة المخزن
  const [loading, setLoading] = useState(false)
  
  // بيانات الإدخال الجديدة
  const [newItemName, setNewItemName] = useState("")
  const [newItemQty, setNewItemQty] = useState("")
  const [newItemUnit, setNewItemUnit] = useState("")

  // 2. دالة لجلب البيانات من سيرفر بايثون
  const fetchInventory = async () => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost:8000/inventory/")
      if (response.ok) {
        const data = await response.json()
        setItems(data)
      }
    } catch (error) {
      console.error("فشل الاتصال بالسيرفر:", error)
    } finally {
      setLoading(false)
    }
  }

  // تشغيل الدالة أول ما الصفحة تفتح
  useEffect(() => {
    fetchInventory()
  }, [])

  // 3. دالة الحفظ (بتبعت البيانات لبايثون)
  const handleSave = async () => {
    if (!newItemName || !newItemQty || !newItemUnit) {
      alert("من فضلك املأ جميع البيانات")
      return
    }

    try {
      // إرسال البيانات للرابط اللي عملناه في بايثون
      const url = `http://localhost:8000/add-item/?name=${newItemName}&qty=${newItemQty}&unit=${newItemUnit}`
      const response = await fetch(url, { method: "POST" })
      
      if (response.ok) {
        alert("تم الحفظ بنجاح!")
        setNewItemName("") // تفريغ الخانات
        setNewItemQty("")
        setNewItemUnit("")
        fetchInventory() // تحديث القائمة عشان نشوف الجديد
      }
    } catch (error) {
      console.error("Error saving:", error)
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full">
      <CardHeader className="border-b border-border bg-sidebar">
        <div className="flex justify-between items-center">
          <Button variant="secondary" onClick={() => onNavigate("dashboard")} className="w-fit">
            <ArrowRight className="ml-2 h-4 w-4" />
            رجوع
          </Button>
          <CardTitle className="text-2xl text-center text-sidebar-foreground flex items-center gap-2">
            <Warehouse className="h-7 w-7 text-primary" />
            إدارة المخازن (المتصلة بالسيرفر)
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={fetchInventory} title="تحديث البيانات">
            <RefreshCcw className={`h-5 w-5 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-6 bg-background overflow-y-auto max-h-[80vh]">
        {/* قسم الإضافة */}
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold text-foreground">
          إضافة خامات جديدة
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input 
            placeholder="اسم الخامة (مثال: قماش قطن)" 
            className="bg-card border-border"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)} 
          />
          <Input 
            type="number" 
            placeholder="الكمية" 
            className="bg-card border-border"
            value={newItemQty}
            onChange={(e) => setNewItemQty(e.target.value)} 
          />
          <Input 
            placeholder="الوحدة (متر / كيلو / قطعة)" 
            className="bg-card border-border"
            value={newItemUnit}
            onChange={(e) => setNewItemUnit(e.target.value)} 
          />
        </div>

        <Button 
          onClick={handleSave}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          <Save className="ml-2 h-4 w-4" />
          حفظ في قاعدة البيانات
        </Button>

        {/* جدول عرض البيانات الحالية */}
        <div className="mt-8">
          <div className="bg-muted p-4 rounded-lg border-r-4 border-accent font-bold text-foreground mb-4">
            جرد المخزن الحالي
          </div>
          
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-right">
              <thead className="bg-muted text-muted-foreground">
                <tr>
                  <th className="p-3">م</th>
                  <th className="p-3">اسم الصنف</th>
                  <th className="p-3">الكمية</th>
                  <th className="p-3">الوحدة</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-muted-foreground">
                      لا توجد بيانات في المخزن حتى الآن...
                    </td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item.id} className="hover:bg-accent/5 transition-colors">
                      <td className="p-3 font-mono text-sm">{item.id}</td>
                      <td className="p-3 font-medium">{item.item_name}</td>
                      <td className="p-3 text-primary font-bold">{item.quantity}</td>
                      <td className="p-3 text-sm">{item.unit}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}