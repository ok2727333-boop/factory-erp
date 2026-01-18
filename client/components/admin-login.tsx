"use client"

import { useState } from "react"
import type { ViewType } from "@/app/page"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowRight, Lock, User } from "lucide-react"

interface AdminLoginProps {
  onNavigate: (view: ViewType) => void
  onLoginSuccess: () => void
}

export default function AdminLogin({ onNavigate, onLoginSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    if (username && password) {
      onLoginSuccess()
    } else {
      alert("يرجى إدخال اسم المستخدم وكلمة المرور")
    }
  }

  return (
    <Card className="border-border bg-card shadow-2xl max-w-md mx-auto">
      <CardHeader className="border-b border-border bg-sidebar">
        <Button variant="secondary" onClick={() => onNavigate("home")} className="w-fit mb-4">
          <ArrowRight className="ml-2 h-4 w-4" />
          رجوع
        </Button>
        <CardTitle className="text-2xl text-center text-sidebar-foreground">تسجيل دخول المصنع</CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4 bg-background">
        <div className="relative">
          <User className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="اسم المستخدم"
            className="pr-10 bg-card border-border"
          />
        </div>
        <div className="relative">
          <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة المرور"
            className="pr-10 bg-card border-border"
          />
        </div>
        <Button onClick={handleLogin} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          دخول النظام
        </Button>
      </CardContent>
    </Card>
  )
}
