"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Menu, Home, Gauge, BarChart3, AlertTriangle, Info, Phone, Settings, Bell, User, Landmark } from "lucide-react"
import { cn } from "@/lib/utils"

interface MobileNavigationProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function MobileNavigation({ activeSection, onNavigate }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navigationItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "dashboard", label: "Live Dashboard", icon: Gauge },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "control", label: "Control Panel", icon: Settings },
    { id: "govt-schemes", label: "Government Scheme", icon: Landmark },
    { id: "about", label: "About", icon: Info },
    { id: "contact", label: "Contact", icon: Phone },
  ]

  const actionItems = [
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "alerts", label: "Alerts & Settings", icon: AlertTriangle },
  ]

  const handleNavigate = (section: string) => {
    onNavigate(section)
    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <SheetHeader>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">AS</span>
            </div>
            <div>
              <SheetTitle>AgroSmart</SheetTitle>
              <SheetDescription>IoT Dashboard</SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          {/* System Status */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">System Status</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Connection</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-success">Online</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Sensors</span>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-xs">
                  4/4 Active
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Last Update</span>
                <span className="text-muted-foreground">2s ago</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Navigation */}
          <nav className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Navigation</h3>
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3",
                    activeSection === item.id && "bg-primary/10 text-primary",
                  )}
                  onClick={() => handleNavigate(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Button>
              )
            })}
          </nav>

          <Separator />

          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">Notifications & Alerts</h3>
            <div className="space-y-2">
              {actionItems.map((item) => {
                const Icon = item.icon
                return (
                  <Button
                    key={item.id}
                    variant={activeSection === item.id ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3",
                      activeSection === item.id && "bg-primary/10 text-primary",
                    )}
                    onClick={() => handleNavigate(item.id)}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                )
              })}
            </div>
          </div>

          <Separator />

          {/* Quick Actions */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">Quick Actions</h3>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start gap-3 bg-transparent">
                <Settings className="h-4 w-4" />
                Settings
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start gap-3 bg-transparent">
                <User className="h-4 w-4" />
                Profile
              </Button>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
