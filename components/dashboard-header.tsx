"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, User, Settings, Languages } from "lucide-react"
import { MobileNavigation } from "@/components/mobile-navigation"
import { NotificationsModal } from "@/components/notifications-modal"
import { SettingsModal } from "@/components/settings-modal"
import { ProfileModal } from "@/components/profile-modal"

interface DashboardHeaderProps {
  onMenuClick: () => void
  onNavigate: (section: string) => void
  activeSection?: string
  language: "en" | "hi"
  onLanguageChange: (language: "en" | "hi") => void
  unreadCount: number
  notifications: any[]
  onMarkAsRead: (id: number) => Promise<void>
  onMarkAllAsRead: () => Promise<void>
}

export function DashboardHeader({
  onMenuClick,
  onNavigate,
  activeSection = "home",
  language,
  onLanguageChange,
  unreadCount,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
}: DashboardHeaderProps) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const toggleLanguage = () => {
    onLanguageChange(language === "en" ? "hi" : "en")
  }

  return (
    <>
      <header className="bg-card border-b sticky top-0 z-30">
        <div className="flex items-center justify-between px-4 lg:px-6 py-4">
          <div className="flex items-center gap-4">
            <MobileNavigation activeSection={activeSection} onNavigate={onNavigate} />

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AS</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-lg">AgroSmart</h1>
                <p className="text-xs text-muted-foreground">IoT Dashboard</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            <Badge variant="outline" className="bg-success/10 text-success border-success/20 hidden sm:flex">
              <div className="w-2 h-2 bg-success rounded-full mr-2 animate-pulse"></div>
              {language === "hi" ? "ऑनलाइन" : "Online"}
            </Badge>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              title={language === "hi" ? "Switch to English" : "हिंदी में बदलें"}
            >
              <Languages className="h-4 w-4" />
              <span className="ml-1 text-xs font-medium">{language === "hi" ? "EN" : "हि"}</span>
            </Button>

            <div className="relative">
              <Button variant="ghost" size="sm" onClick={() => setNotificationsOpen(true)}>
                <Bell className="h-4 w-4" />
              </Button>
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
              >
                {unreadCount}
              </Badge>
            </div>

            <Button variant="ghost" size="sm" className="hidden sm:flex" onClick={() => setSettingsOpen(true)}>
              <Settings className="h-4 w-4" />
            </Button>

            <Button variant="ghost" size="sm" onClick={() => setProfileOpen(true)}>
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <NotificationsModal 
        open={notificationsOpen} 
        onOpenChange={setNotificationsOpen} 
        language={language} 
        notifications={notifications}
        onMarkAsRead={onMarkAsRead}
        onMarkAllAsRead={onMarkAllAsRead}
      />
      <SettingsModal
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        language={language}
        onLanguageChange={onLanguageChange}
      />
      <ProfileModal open={profileOpen} onOpenChange={setProfileOpen} language={language} />
    </>
  )
}
