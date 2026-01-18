"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { 
  ArrowRight, CheckCircle, Upload, Save, Scissors, Printer, Zap, 
  Search, Package, Shirt, Activity, Loader2 
} from "lucide-react"

interface ClientPortalProps {
  onNavigate: (view: ViewType) => void
}

export default function ClientPortal({ onNavigate }: ClientPortalProps) {
  const [activeTab, setActiveTab] = useState("new") // للتبديل بين الطلب والتتبع
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState<number | null>(null)

  // --- 1. متغيرات التتبع ---
  const [searchId, setSearchId] = useState("")
  const [trackResult, setTrackResult] = useState<any>(null)
  const [trackError, setTrackError] = useState("")

  // --- 2. متغيرات الفورم (الطلب الجديد) ---
  const [formData, setFormData] = useState({
    clientName: "",
    designParts: "",
    colors: "",
    embroideryStitches: "", embroideryPrice: "",
    printType: "ديجيتال", printSizes: "", printCost: "",
    laserType: "قص", laserDimensions: "", laserCost: "",
    sizes: "", totalQty: "", packagingType: "أكياس"
  })

  // --- دالة إرسال الطلب ---
  const handleSubmit = async () => {
    if (!formData.clientName || !formData.totalQty) {
      alert("يرجى إدخال اسم العميل وإجمالي العدد")
      return
    }
    setLoading(true)
    try {
      const fullDescription = `${formData.designParts} | ألوان: ${formData.colors} | تطريز: ${formData.embroideryStitches} | طباعة: ${formData.printType} | تعبئة: ${formData.packagingType}`
      const url = `http://localhost:8000/create-order/?client=${encodeURIComponent(formData.clientName)}&product=${encodeURIComponent(fullDescription)}&qty=${formData.totalQty}`
      
      const res = await fetch(url, { method: "POST" })
      if (res.ok) {
        const data = await res.json()
        setOrderId(data.order_id)
        setFormData({
            clientName: "", designParts: "", colors: "",
            embroideryStitches: "", embroideryPrice: "",
            printType: "ديجيتال", printSizes: "", printCost: "",
            laserType: "قص", laserDimensions: "", laserCost: "",
            sizes: "", totalQty: "", packagingType: "أكياس"
        })
      }
    } catch (err) { alert("فشل الاتصال") } finally { setLoading(false) }
  }

  // --- دالة التتبع ---
  const handleTrack = async () => {
    if (!searchId) return
    setLoading(true); setTrackError(""); setTrackResult(null)
    try {
      const res = await fetch("http://localhost:8000/orders/")
      if (res.ok) {
        const orders = await res.json()
        const found = orders.find((o: any) => o.id === parseInt(searchId))
        if (found) setTrackResult(found)
        else setTrackError("لم يتم العثور على طلب بهذا الرقم")
      }
    } catch (err) { setTrackError("خطأ في الاتصال") } finally { setLoading(false) }
  }

  // مساعد الألوان والحالة
  const getStatusInfo = (status: string) => {
    switch(status) {
        case 'pending': return { text: "قيد المراجعة", color: "text-orange-600", icon: Loader2 }
        case 'accepted': return { text: "تم القبول وجاري التحضير", color: "text-blue-600", icon: Package }
        case 'cutting': return { text: "مرحلة القص", color: "text-purple-600", icon: Scissors }
        case 'sewing': return { text: "مرحلة الخياطة", color: "text-indigo-600", icon: Shirt }
        case 'quality': return { text: "مرحلة الجودة", color: "text-pink-600", icon: Activity }
        case 'packaging': return { text: "تغليف نهائي", color: "text-yellow-600", icon: Package }
        case 'completed': return { text: "تم الانتهاء وجاهز للتسليم", color: "text-green-600", icon: CheckCircle }
        case 'rejected': return { text: "تم رفض الطلب", color: "text-red-600", icon: Search }
        default: return { text: "غير معروف", color: "text-gray-600", icon: Search }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8" dir="rtl">
      {/* رأس الصفحة */}
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" onClick={() => onNavigate("home")}>
          <ArrowRight className="ml-2 h-4 w-4" /> خروج
        </Button>
        <h1 className="text-3xl font-bold text-gray-800">بوابة العملاء</h1>
        <div className="w-20"></div>
      </div>

      {/* أزرار التبديل (الجديد) */}
      <div className="max-w-md mx-auto mb-8 bg-white p-1 rounded-lg border shadow-sm flex">
        <Button 
            onClick={() => setActiveTab("new")} 
            variant={activeTab === "new" ? "default" : "ghost"} 
            className={`flex-1 ${activeTab === "new" ? "bg-[#00a685] hover:bg-[#008f72]" : ""}`}
        >
            تقديم طلب جديد
        </Button>
        <Button 
            onClick={() => setActiveTab("track")} 
            variant={activeTab === "track" ? "default" : "ghost"} 
            className={`flex-1 ${activeTab === "track" ? "bg-[#00a685] hover:bg-[#008f72]" : ""}`}
        >
            تتبع طلبك
        </Button>
      </div>

      {/* === شاشة التتبع === */}
      {activeTab === "track" && (
        <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4">
             <Card className="shadow-md border-0">
                <CardHeader className="bg-gray-100 border-b">
                    <CardTitle className="text-center">الاستعلام عن حالة طلب</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                    <div className="flex gap-2">
                        <Input 
                            placeholder="ادخل رقم التتبع (مثال: 5)" 
                            className="text-lg h-12"
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                        />
                        <Button onClick={handleTrack} className="h-12 w-32 bg-[#00a685] hover:bg-[#008f72]">
                            {loading ? <Loader2 className="animate-spin" /> : "بحث"}
                        </Button>
                    </div>

                    {trackError && <div className="text-red-500 bg-red-50 p-3 rounded text-center">{trackError}</div>}

                    {trackResult && (
                        <div className="border rounded-xl p-6 bg-gray-50 mt-4 text-center">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{trackResult.product_name}</h3>
                            <div className="text-sm text-gray-500 mb-6">العميل: {trackResult.client_name}</div>
                            
                            {(() => {
                                const info = getStatusInfo(trackResult.status)
                                const StatusIcon = info.icon
                                return (
                                    <div className="flex flex-col items-center">
                                        <div className={`p-4 rounded-full bg-white shadow-sm mb-3 ${info.color}`}>
                                            <StatusIcon className="h-12 w-12" />
                                        </div>
                                        <h4 className={`text-2xl font-bold ${info.color}`}>{info.text}</h4>
                                        <p className="text-gray-400 mt-2 text-xs">آخر تحديث من المصنع</p>
                                    </div>
                                )
                            })()}
                        </div>
                    )}
                </CardContent>
             </Card>
        </div>
      )}

      {/* === شاشة الطلب الجديد (الفورم الكبير) === */}
      {activeTab === "new" && (
          orderId ? (
            <Card className="max-w-2xl mx-auto border-green-200 bg-green-50 animate-in zoom-in">
                <CardContent className="p-12 text-center space-y-4">
                    <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
                    <h2 className="text-3xl font-bold text-green-800">تم إرسال الطلبية بنجاح!</h2>
                    <div className="text-xl">رقم التتبع الخاص بك: <span className="font-mono font-bold text-4xl block mt-2 text-black">#{orderId}</span></div>
                    <p className="text-gray-600">يمكنك استخدام هذا الرقم في تبويب "تتبع طلبك"</p>
                    <Button onClick={() => setOrderId(null)} className="mt-8 bg-green-600 hover:bg-green-700 text-white">
                        تسجيل طلبية جديدة
                    </Button>
                </CardContent>
            </Card>
          ) : (
            <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
                {/* نفس الفورم اللي فات بالظبط */}
                <Card className="shadow-sm border-0">
                    <CardHeader className="bg-gray-100 border-r-4 border-green-500 py-3">
                        <CardTitle className="text-lg font-bold">بيانات العميل والتصميم</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">اسم العميل الكامل</label>
                            <Input placeholder="ادخل اسمك الكامل" className="bg-gray-50" value={formData.clientName} onChange={(e) => setFormData({...formData, clientName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">أجزاء التصميم</label>
                            <Input placeholder="أكمام، صدر، ظهر..." className="bg-gray-50" value={formData.designParts} onChange={(e) => setFormData({...formData, designParts: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">الألوان المطلوبة</label>
                            <Input placeholder="أبيض، أسود..." className="bg-gray-50" value={formData.colors} onChange={(e) => setFormData({...formData, colors: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">ارفع صورة التصميم</label>
                            <Input type="file" className="bg-gray-50 cursor-pointer" />
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-0">
                    <CardHeader className="bg-gray-100 border-r-4 border-orange-500 py-3">
                        <CardTitle className="text-lg font-bold">المواصفات الفنية المضافة</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* التطريز */}
                            <div className="space-y-4 border p-4 rounded-xl bg-gray-50/50">
                                <div className="flex items-center gap-2 text-green-700 font-bold border-b pb-2"><Scissors className="h-5 w-5" /> التطريز</div>
                                <Input placeholder="عدد الغرز" className="bg-white" value={formData.embroideryStitches} onChange={(e) => setFormData({...formData, embroideryStitches: e.target.value})} />
                                <Input placeholder="سعر الـ 1000 غرزة" className="bg-white" value={formData.embroideryPrice} onChange={(e) => setFormData({...formData, embroideryPrice: e.target.value})} />
                            </div>
                            {/* الطباعة */}
                            <div className="space-y-4 border p-4 rounded-xl bg-gray-50/50">
                                <div className="flex items-center gap-2 text-blue-700 font-bold border-b pb-2"><Printer className="h-5 w-5" /> الطباعة</div>
                                <select className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm" value={formData.printType} onChange={(e) => setFormData({...formData, printType: e.target.value})}>
                                    <option value="ديجيتال">ديجيتال</option><option value="سكرين">سكرين</option><option value="سابليميشن">سابليميشن</option>
                                </select>
                                <Input placeholder="المقاسات" className="bg-white" value={formData.printSizes} onChange={(e) => setFormData({...formData, printSizes: e.target.value})} />
                            </div>
                            {/* الليزر */}
                            <div className="space-y-4 border p-4 rounded-xl bg-gray-50/50">
                                <div className="flex items-center gap-2 text-red-700 font-bold border-b pb-2"><Zap className="h-5 w-5" /> الليزر</div>
                                <select className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm" value={formData.laserType} onChange={(e) => setFormData({...formData, laserType: e.target.value})}>
                                    <option value="قص">قص</option><option value="حفر">حفر</option>
                                </select>
                                <Input placeholder="الأبعاد" className="bg-white" value={formData.laserDimensions} onChange={(e) => setFormData({...formData, laserDimensions: e.target.value})} />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-sm border-0">
                    <CardHeader className="bg-gray-100 border-r-4 border-green-600 py-3">
                        <CardTitle className="text-lg font-bold">الباترون والتعبئة</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">المقاسات</label>
                            <Input className="bg-gray-50" placeholder="S, M, L..." value={formData.sizes} onChange={(e) => setFormData({...formData, sizes: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">إجمالي عدد القطع</label>
                            <Input type="number" className="bg-gray-50" placeholder="0" value={formData.totalQty} onChange={(e) => setFormData({...formData, totalQty: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-600">نوع التعبئة</label>
                            <select className="flex h-10 w-full rounded-md border border-input bg-gray-50 px-3 py-2 text-sm" value={formData.packagingType} onChange={(e) => setFormData({...formData, packagingType: e.target.value})}>
                                <option value="أكياس">أكياس</option><option value="كرتون">كرتون</option><option value="شماعات">شماعات</option>
                            </select>
                        </div>
                    </CardContent>
                </Card>

                <Button onClick={handleSubmit} disabled={loading} className="w-full h-14 text-xl font-bold bg-[#00a685] hover:bg-[#008f72] shadow-lg transition-all">
                    {loading ? "جاري الإرسال..." : "إرسال الطلبية وحفظ ✅"}
                </Button>
            </div>
          )
      )}
    </div>
  )
}