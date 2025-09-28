"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Home, BarChart3, AlertTriangle, Phone, Info, Gauge, X, Bell, Landmark } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavigationSidebarProps {
  isOpen: boolean
  activeSection: string
  onNavigate: (section: string) => void
  onClose: () => void
  language: "en" | "hi"
  onLanguageChange: (lang: "en" | "hi") => void
}

export function NavigationSidebar({
  isOpen,
  activeSection,
  onNavigate,
  onClose,
  language,
  onLanguageChange,
}: NavigationSidebarProps) {
  const translations = {
    en: {
      home: "Home",
      dashboard: "Live Dashboard",
      analytics: "Analytics",
      alerts: "Alerts & Settings",
      notifications: "Notifications",
      govtScheme: "Government Scheme",
      about: "About",
      contact: "Contact",
      systemStatus: "System Status",
      connection: "Connection",
      sensors: "Sensors",
      lastUpdate: "Last Update",
      online: "Online",
      active: "Active",
      ago: "ago",
    },
    hi: {
      home: "होम",
      dashboard: "लाइव डैशबोर्ड",
      analytics: "विश्लेषण",
      alerts: "अलर्ट और सेटिंग्स",
      notifications: "सूचनाएं",
      govtScheme: "सरकारी योजना",
      about: "के बारे में",
      contact: "संपर्क",
      systemStatus: "सिस्टम स्थिति",
      connection: "कनेक्शन",
      sensors: "सेंसर",
      lastUpdate: "अंतिम अपडेट",
      online: "ऑनलाइन",
      active: "सक्रिय",
      ago: "पहले",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.en

  const navigationItems = [
    { id: "home", label: t.home, icon: Home },
    { id: "dashboard", label: t.dashboard, icon: Gauge },
    { id: "analytics", label: t.analytics, icon: BarChart3 },
    { id: "alerts", label: t.alerts, icon: AlertTriangle },
    { id: "notifications", label: t.notifications, icon: Bell },
    { id: "govt-schemes", label: t.govtScheme, icon: Landmark },
    { id: "about", label: t.about, icon: Info },
    { id: "contact", label: t.contact, icon: Phone },
  ]

  return (
    <>
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">AS</span>
            </div>
            <div>
              <h2 className="font-bold text-sidebar-foreground">AgroSmart</h2>
              <p className="text-xs text-muted-foreground">IoT Dashboard</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} className="lg:hidden">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="flex-1 px-4 py-6">
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    activeSection === item.id && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                  onClick={() => onNavigate(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              )
            })}
          </nav>

          <Separator className="my-6" />

          <div className="px-3 mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">Language / भाषा</h3>
            <div className="flex gap-2">
              <Button
                variant={language === "en" ? "default" : "outline"}
                size="sm"
                onClick={() => onLanguageChange("en")}
                className="flex-1"
              >
                EN
              </Button>
              <Button
                variant={language === "hi" ? "default" : "outline"}
                size="sm"
                onClick={() => onLanguageChange("hi")}
                className="flex-1"
              >
                हिं
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="px-3">
              <h3 className="text-sm font-medium text-muted-foreground mb-2">{t.systemStatus}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>{t.connection}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span className="text-success">{t.online}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t.sensors}</span>
                  <span className="text-success">4/4 {t.active}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>{t.lastUpdate}</span>
                  <span className="text-muted-foreground">2s {t.ago}</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </>
  )
}
