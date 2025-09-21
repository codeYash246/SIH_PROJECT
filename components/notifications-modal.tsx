"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Bell, AlertTriangle, CheckCircle, Info, Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface NotificationsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  language: "en" | "hi"
  notifications: any[]
  onMarkAsRead: (id: number) => Promise<void>
  onMarkAllAsRead: () => Promise<void>
}

export function NotificationsModal({ open, onOpenChange, language, notifications, onMarkAsRead, onMarkAllAsRead }: NotificationsModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = async (id: number) => {
    await onMarkAsRead(id)
  }

  const markAllAsRead = async () => {
    await onMarkAllAsRead()
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "info":
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              {language === "hi" ? "सूचनाएं" : "Notifications"}
              {unreadCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {unreadCount}
                </Badge>
              )}
            </div>
            {unreadCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                disabled={isLoading}
                aria-label={language === "hi" ? "सभी सूचनाएं पढ़ें" : "Mark all notifications as read"}
              >
                {isLoading && <Loader2 className="h-3 w-3 mr-1 animate-spin" />}
                {language === "hi" ? "सभी पढ़ें" : "Mark all read"}
              </Button>
            )}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {language === "hi" 
              ? `आपके सिंचाई सिस्टम से ${unreadCount} अपठित सूचनाएं`
              : `${unreadCount} unread notifications from your irrigation system`}
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  notification.read ? "bg-muted/30 border-muted" : "bg-background border-border hover:bg-muted/50"
                } ${isLoading ? "opacity-50 pointer-events-none" : ""}`}
                onClick={() => markAsRead(notification.id)}
                role="button"
                tabIndex={0}
                aria-label={`${notification.title} - ${notification.read ? "Read" : "Unread"}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    markAsRead(notification.id)
                  }
                }}
              >
                <div className="flex items-start gap-3">
                  {getIcon(notification.type)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`text-sm font-medium ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                      >
                        {notification.title}
                      </h4>
                      {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
