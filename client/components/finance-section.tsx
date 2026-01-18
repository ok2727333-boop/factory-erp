"use client"

import { useState, useEffect } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, DollarSign, TrendingUp, TrendingDown, Save, RefreshCcw } from "lucide-react"

interface FinanceSectionProps { onNavigate: (view: ViewType) => void }
interface Transaction { id: number, type: string, amount: number, description: string, date: string }

export default function FinanceSection({ onNavigate }: FinanceSectionProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [amount, setAmount] = useState("")
  const [desc, setDesc] = useState("")
  const [type, setType] = useState("expense")

  const fetchFinance = async () => {
    try {
      const res = await fetch("http://localhost:8000/finance/")
      if (res.ok) setTransactions(await res.json())
    } catch (err) { console.error(err) }
  }

  useEffect(() => { fetchFinance() }, [])

  const totalIncome = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
  const totalExpense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
  const netProfit = totalIncome - totalExpense

  const handleSave = async () => {
    if (!amount || !desc) return
    await fetch(`http://localhost:8000/finance/add?type=${type}&amount=${amount}&desc=${desc}`, { method: "POST" })
    setAmount(""); setDesc(""); fetchFinance()
  }

  return (
    <Card className="border-border bg-card shadow-2xl h-full overflow-y-auto">
      <CardHeader className="border-b bg-sidebar flex justify-between items-center">
          <Button variant="secondary" onClick={() => onNavigate("dashboard")}><ArrowRight className="ml-2 h-4 w-4"/> رجوع</Button>
          <CardTitle className="text-2xl flex items-center gap-2"><DollarSign className="text-green-500"/> الإدارة المالية</CardTitle>
          <Button variant="ghost" onClick={fetchFinance}><RefreshCcw/></Button>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-green-100"><CardContent className="p-4 text-center"><span className="block text-green-800 font-bold">الإيرادات</span><span className="text-2xl font-mono">{totalIncome} ج.م</span><TrendingUp className="mx-auto mt-2 text-green-600"/></CardContent></Card>
          <Card className="bg-red-100"><CardContent className="p-4 text-center"><span className="block text-red-800 font-bold">المصروفات</span><span className="text-2xl font-mono">{totalExpense} ج.م</span><TrendingDown className="mx-auto mt-2 text-red-600"/></CardContent></Card>
          <Card className={netProfit >= 0 ? "bg-blue-100" : "bg-orange-100"}><CardContent className="p-4 text-center"><span className="block text-blue-800 font-bold">صافي الربح</span><span className="text-3xl font-bold font-mono">{netProfit} ج.م</span></CardContent></Card>
        </div>
        <div className="bg-muted p-4 rounded-lg border-r-4 border-primary font-bold">تسجيل حركة جديدة</div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select value={type} onValueChange={setType}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="income">إيراد</SelectItem><SelectItem value="expense">مصروف</SelectItem></SelectContent></Select>
          <Input type="number" placeholder="المبلغ" value={amount} onChange={(e)=>setAmount(e.target.value)} />
          <Input placeholder="الوصف" value={desc} onChange={(e)=>setDesc(e.target.value)} className="md:col-span-2"/>
        </div>
        <Button onClick={handleSave} className="w-full bg-primary text-primary-foreground">حفظ الحركة</Button>
      </CardContent>
    </Card>
  )
}