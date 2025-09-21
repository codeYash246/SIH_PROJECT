"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Info,
  X,
  ChevronDown,
  ChevronUp,
  Droplets,
  Zap,
  Thermometer,
} from "lucide-react"
import { useIoTData } from "@/hooks/use-iot-data"
import { deterministicRandom, getConsistentTimestamp } from "@/hooks/use-ssr-safe-id"
import type React from "react"

interface Notification {
  id: string
  type: "success" | "warning" | "info" | "error"
  title: string
  message: string
  timestamp: Date
  expanded: boolean
  details?: string
  icon?: React.ComponentType<{ className?: string }>
}

interface SystemNotificationsProps {
  language?: "en" | "hi"
}

export function SystemNotifications({ language = "en" }: SystemNotificationsProps) {
  const { data, isIrrigating } = useIoTData()

  const dataRef = useRef(data)
  const isIrrigatingRef = useRef(isIrrigating)

  useEffect(() => {
    dataRef.current = data
  }, [data])

  useEffect(() => {
    isIrrigatingRef.current = isIrrigating
  }, [isIrrigating])

  const translations = {
    en: {
      systemNotifications: "System Notifications",
      liveUpdates: "Live updates from your irrigation system",
      active: "Active",
      irrigationCompleted: "Irrigation Completed",
      upperTerraceCompleted: "Upper terrace irrigation cycle completed successfully",
      tankLevelLow: "Tank Level Low",
      tankLevelWarning: "Water tank level at 22% - refill recommended",
      weatherUpdate: "Weather Update",
      rainExpected: "Light rain expected tomorrow - irrigation schedule adjusted",
      soilMoistureLow: "Soil Moisture Low",
      irrigationRecommended: "irrigation recommended",
      tankLevelCritical: "Tank Level Critical",
      immediateRefill: "immediate refill required",
      sensorOffline: "Sensor Offline",
      checkConnections: "check connections",
      irrigationActive: "Irrigation Active",
      manualIrrigationStarted: "Manual irrigation cycle started",
      systemUpdate: "System Update",
      dataSynchronized: "Sensor data synchronized successfully",
      efficiencyOptimized: "Efficiency Optimized",
      scheduleAdjusted: "Irrigation schedule automatically adjusted",
      maintenanceReminder: "Maintenance Reminder",
      scheduledMaintenance: "Scheduled system maintenance in 3 days",
      justNow: "Just now",
      ago: "ago",
      details: "Details",
      less: "Less",
    },
    hi: {
      systemNotifications: "सिस्टम सूचनाएं",
      liveUpdates: "आपके सिंचाई सिस्टम से लाइव अपडेट",
      active: "सक्रिय",
      irrigationCompleted: "सिंचाई पूर्ण",
      upperTerraceCompleted: "ऊपरी छत की सिंचाई चक्र सफलतापूर्वक पूर्ण",
      tankLevelLow: "टैंक स्तर कम",
      tankLevelWarning: "पानी की टंकी का स्तर 22% पर - रिफिल की सिफारिश",
      weatherUpdate: "मौसम अपडेट",
      rainExpected: "कल हल्की बारिश की उम्मीद - सिंचाई कार्यक्रम समायोजित",
      soilMoistureLow: "मिट्टी की नमी कम",
      irrigationRecommended: "सिंचाई की सिफारिश",
      tankLevelCritical: "टैंक स्तर गंभीर",
      immediateRefill: "तत्काल रिफिल आवश्यक",
      sensorOffline: "सेंसर ऑफलाइन",
      checkConnections: "कनेक्शन जांचें",
      irrigationActive: "सिंचाई सक्रिय",
      manualIrrigationStarted: "मैनुअल सिंचाई चक्र शुरू",
      systemUpdate: "सिस्टम अपडेट",
      dataSynchronized: "सेंसर डेटा सफलतापूर्वक सिंक्रोनाइज़",
      efficiencyOptimized: "दक्षता अनुकूलित",
      scheduleAdjusted: "सिंचाई कार्यक्रम स्वचालित रूप से समायोजित",
      maintenanceReminder: "रखरखाव अनुस्मारक",
      scheduledMaintenance: "3 दिनों में निर्धारित सिस्टम रखरखाव",
      justNow: "अभी",
      ago: "पहले",
      details: "विवरण",
      less: "कम",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.en

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const baseTimestamp = getConsistentTimestamp()
    return [
      {
        id: "1",
        type: "success",
        title: t.irrigationCompleted,
        message: t.upperTerraceCompleted,
        timestamp: new Date(baseTimestamp - 5 * 60 * 1000),
        expanded: false,
        details: "Duration: 15 minutes | Water used: 45L | Soil moisture increased from 35% to 68%",
        icon: Droplets,
      },
      {
        id: "2",
        type: "warning",
        title: t.tankLevelLow,
        message: t.tankLevelWarning,
        timestamp: new Date(baseTimestamp - 15 * 60 * 1000),
        expanded: false,
        details: "Current level: 22% (220L remaining) | Estimated time until empty: 2.5 hours at current usage",
        icon: Droplets,
      },
      {
        id: "3",
        type: "info",
        title: t.weatherUpdate,
        message: t.rainExpected,
        timestamp: new Date(baseTimestamp - 30 * 60 * 1000),
        expanded: false,
        details: "Forecast: 5-8mm rainfall expected | Automatic irrigation delayed by 6 hours",
        icon: Thermometer,
      },
    ]
  })

  const checkSystemConditions = useCallback(() => {
    try {
      const now = new Date(getConsistentTimestamp())
      const currentData = dataRef.current
      const currentIsIrrigating = isIrrigatingRef.current

      setNotifications((prevNotifications) => {
        let newNotifications = [...prevNotifications]

        // Check for low soil moisture
        if (currentData.soilMoisture < 30 && !newNotifications.some((n) => n.title.includes(t.soilMoistureLow))) {
          const newNotification: Notification = {
            id: `soil-${now.getTime()}`,
            type: "warning",
            title: t.soilMoistureLow,
            message: `${t.soilMoistureLow} ${currentData.soilMoisture.toFixed(1)}% - ${t.irrigationRecommended}`,
            timestamp: now,
            expanded: false,
            details: `Current moisture: ${currentData.soilMoisture.toFixed(1)}% | Optimal range: 50-70% | Auto-irrigation will start if conditions persist`,
            icon: Droplets,
          }
          newNotifications = [newNotification, ...newNotifications.slice(0, 9)]
        }

        // Check for low tank level
        if (currentData.tankLevel < 25 && !newNotifications.some((n) => n.title.includes(t.tankLevelCritical))) {
          const newNotification: Notification = {
            id: `tank-${now.getTime()}`,
            type: "error",
            title: t.tankLevelCritical,
            message: `${t.tankLevelCritical} ${currentData.tankLevel.toFixed(1)}% - ${t.immediateRefill}`,
            timestamp: now,
            expanded: false,
            details: `Current level: ${currentData.tankLevel.toFixed(1)}% | Estimated remaining: ${Math.floor(currentData.tankLevel * 10)}L | Irrigation may be limited`,
            icon: Droplets,
          }
          newNotifications = [newNotification, ...newNotifications.slice(0, 9)]
        }

        // Check for sensor issues
        const offlineSensors = Object.entries(currentData.sensorStatus).filter(([_, status]) => !status)
        if (offlineSensors.length > 0 && !newNotifications.some((n) => n.title.includes(t.sensorOffline))) {
          const newNotification: Notification = {
            id: `sensor-${now.getTime()}`,
            type: "warning",
            title: t.sensorOffline,
            message: `${offlineSensors.length} ${t.sensorOffline} - ${t.checkConnections}`,
            timestamp: now,
            expanded: false,
            details: `Offline sensors: ${offlineSensors.map(([name]) => name).join(", ")} | System may operate with reduced accuracy`,
            icon: Zap,
          }
          newNotifications = [newNotification, ...newNotifications.slice(0, 9)]
        }

        // Irrigation status updates
        if (currentIsIrrigating && !newNotifications.some((n) => n.title.includes(t.irrigationActive))) {
          const newNotification: Notification = {
            id: `irrigation-${now.getTime()}`,
            type: "info",
            title: t.irrigationActive,
            message: t.manualIrrigationStarted,
            timestamp: now,
            expanded: false,
            details: `Target zone: Upper Terrace | Current flow rate: 45L/min | Estimated duration: 15 minutes`,
            icon: Droplets,
          }
          newNotifications = [newNotification, ...newNotifications.slice(0, 9)]
        }

        return newNotifications
      })
    } catch (error) {
      console.error("Error checking system conditions:", error)
    }
  }, [t]) // Only depend on translations, not data or notifications

  useEffect(() => {
    const interval = setInterval(checkSystemConditions, 10000) // Check every 10 seconds
    return () => clearInterval(interval)
  }, [checkSystemConditions])

  useEffect(() => {
    const interval = setInterval(() => {
      try {
        if (deterministicRandom(getConsistentTimestamp() + "notification", 0, 1) > 0.8) {
          // 20% chance every 15 seconds
          const updateTypes = [
            {
              type: "info" as const,
              title: t.systemUpdate,
              message: t.dataSynchronized,
              details: "All sensors reporting normal values | Data integrity verified | Next sync in 5 minutes",
            },
            {
              type: "success" as const,
              title: t.efficiencyOptimized,
              message: t.scheduleAdjusted,
              details: "Weather forecast integrated | Water usage optimized by 12% | Next optimization in 2 hours",
            },
            {
              type: "info" as const,
              title: t.maintenanceReminder,
              message: t.scheduledMaintenance,
              details: "Filter cleaning required | Sensor calibration scheduled | Estimated downtime: 30 minutes",
            },
          ]

          const randomUpdate = updateTypes[Math.floor(deterministicRandom(getConsistentTimestamp() + "updateType", 0, 1) * updateTypes.length)]
          const newNotification: Notification = {
            id: `notification-${getConsistentTimestamp()}-${Math.floor(deterministicRandom(getConsistentTimestamp() + "id", 0, 1) * 1000)}`,
            ...randomUpdate,
            timestamp: new Date(getConsistentTimestamp()),
            expanded: false,
            icon: randomUpdate.type === "success" ? CheckCircle : Info,
          }

          setNotifications((prev) => [newNotification, ...prev.slice(0, 9)])
        }
      } catch (error) {
        console.error("Error generating random notification:", error)
      }
    }, 15000)

    return () => clearInterval(interval)
  }, [t]) // Only depend on translations

  const getIcon = (type: string, customIcon?: React.ComponentType<{ className?: string }>) => {
    if (customIcon) return customIcon
    switch (type) {
      case "success":
        return CheckCircle
      case "warning":
        return AlertTriangle
      case "error":
        return AlertTriangle
      default:
        return Info
    }
  }

  const getIconColor = (type: string) => {
    switch (type) {
      case "success":
        return "text-success"
      case "warning":
        return "text-warning"
      case "error":
        return "text-destructive"
      default:
        return "text-info"
    }
  }

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "success":
        return "default"
      case "warning":
        return "secondary"
      case "error":
        return "destructive"
      default:
        return "outline"
    }
  }

  const toggleExpanded = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, expanded: !notif.expanded } : notif)))
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const formatTime = (date: Date) => {
    const now = new Date(getConsistentTimestamp())
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / (1000 * 60))

    if (diffMins < 1) return t.justNow
    if (diffMins < 60) return `${diffMins}m ${t.ago}`
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ${t.ago}`
    return date.toLocaleDateString()
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              {t.systemNotifications}
            </CardTitle>
            <CardDescription>{t.liveUpdates}</CardDescription>
          </div>
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
            {notifications.length} {t.active}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-80">
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = getIcon(notification.type, notification.icon)
              return (
                <div key={notification.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={`p-1 rounded-full ${getIconColor(notification.type)}`}>
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">{notification.title}</h4>
                        <div className="flex items-center gap-2">
                          <Badge variant={getBadgeVariant(notification.type)} className="text-xs">
                            {notification.type}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => dismissNotification(notification.id)}
                            className="h-6 w-6 p-0"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>

                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{formatTime(notification.timestamp)}</span>

                        {notification.details && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleExpanded(notification.id)}
                            className="h-6 text-xs"
                          >
                            {notification.expanded ? (
                              <>
                                <ChevronUp className="h-3 w-3 mr-1" />
                                {t.less}
                              </>
                            ) : (
                              <>
                                <ChevronDown className="h-3 w-3 mr-1" />
                                {t.details}
                              </>
                            )}
                          </Button>
                        )}
                      </div>

                      {notification.expanded && notification.details && (
                        <div className="mt-3 p-3 bg-muted/50 rounded-md">
                          <p className="text-xs text-muted-foreground">{notification.details}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
