"use client"

import { useEffect, useState } from "react"
import HomeView from "@/components/home-view"
import AdminLogin from "@/components/admin-login"
import ClientPortal from "@/components/client-portal"
import OwnerDashboard from "@/components/owner-dashboard"
import ProductionSection from "@/components/production-section"
import StoreSection from "@/components/store-section"
import FinanceSection from "@/components/finance-section"
import LeadTimePrediction from "@/components/lead-time-prediction"
import CuttingSection from "@/components/cutting-section"
import QualitySection from "@/components/quality-section"
import PackagingSection from "@/components/packaging-section"
import AiMaintenance from "@/components/ai-maintenance"
import AiBalancing from "@/components/ai-balancing"

// 1. استيراد الملف الجديد 👇
import SmartScheduling from "@/components/smart-scheduling"

import DesignSection from "@/components/design-section"
import PatternSection from "@/components/pattern-section"
import PlanningSection from "@/components/planning-section"
import EngineeringSection from "@/components/engineering-section"

export type ViewType = 
  | "home" | "login" | "dashboard" | "client" 
  | "production" | "store" | "finance" | "lead-time" | "cutting" 
  | "quality" | "packaging" 
  | "design" | "planning" | "engineering" | "pattern" 
  | "ai-maintenance" | "ai-balancing" 
  | "smart-scheduling" // 2. الاسم الجديد هنا 👇

export default function FactoryPage() {
  const [currentView, setCurrentView] = useState<ViewType>("login")
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem("auth") : null
    if (saved === "1") {
      setIsAuthenticated(true)
      setCurrentView("dashboard")
    }
  }, [])

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    if (typeof window !== "undefined") window.localStorage.setItem("auth", "1")
    setCurrentView("dashboard")
  }

  const handleNavigate = (view: ViewType) => {
    if (!isAuthenticated && view !== "login" && view !== "home" && view !== "client") {
      setCurrentView("login")
      return
    }
    setCurrentView(view)
  }

  const renderView = () => {
    switch (currentView) {
      case "home": return <HomeView onNavigate={handleNavigate} />
      case "login": return <AdminLogin onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />
      case "dashboard": return <OwnerDashboard onNavigate={handleNavigate} />
      case "client": return <ClientPortal onNavigate={handleNavigate} />
      
      case "store": return <StoreSection onNavigate={handleNavigate} />
      case "finance": return <FinanceSection onNavigate={handleNavigate} />
      case "production": return <ProductionSection onNavigate={handleNavigate} />
      case "cutting": return <CuttingSection onNavigate={handleNavigate} />
      case "quality": return <QualitySection onNavigate={handleNavigate} />
      case "packaging": return <PackagingSection onNavigate={handleNavigate} />
      
      case "design": return <DesignSection onNavigate={handleNavigate} />
      case "pattern": return <PatternSection onNavigate={handleNavigate} />
      case "planning": return <PlanningSection onNavigate={handleNavigate} />
      case "engineering": return <EngineeringSection onNavigate={handleNavigate} />

      case "lead-time": return <LeadTimePrediction onNavigate={handleNavigate} />
      case "ai-maintenance": return <AiMaintenance onNavigate={handleNavigate} />
      case "ai-balancing": return <AiBalancing onNavigate={handleNavigate} />
      
      // 3. تشغيل الصفحة الجديدة 👇
      case "smart-scheduling": return <SmartScheduling onNavigate={handleNavigate} />
      
      default: return <OwnerDashboard onNavigate={handleNavigate} />
    }
  }

  return (
    <main className="min-h-screen bg-background">
      {renderView()}
    </main>
  )
}
