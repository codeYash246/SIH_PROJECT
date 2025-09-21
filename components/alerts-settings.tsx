"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  AlertTriangle,
  MessageSquare,
  Smartphone,
  Mail,
  MessageCircle,
  Clock,
  Droplets,
  Zap,
  CloudRain,
  Wifi,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function AlertsSettings() {
  const [notifications, setNotifications] = useState({
    sms: true,
    push: true,
    email: false,
    whatsapp: true,
  })

  const [quietHours, setQuietHours] = useState({
    from: "22:00",
    to: "06:00",
  })

  const [emergencyTriggers, setEmergencyTriggers] = useState({
    soilDry: { enabled: true, threshold: 30, priority: "high" },
    tankLow: { enabled: true, threshold: 20, priority: "high" },
    pumpFailure: { enabled: true, detection: "immediate", priority: "critical" },
    sensorOffline: { enabled: true, timeout: 15, priority: "medium" },
    weatherAlerts: { enabled: true, type: "heavy-rain", priority: "medium" },
  })

  const { toast } = useToast()

  const handleNotificationToggle = (type: keyof typeof notifications) => {
    setNotifications((prev) => ({
      ...prev,
      [type]: !prev[type],
    }))
  }

  const handleTriggerToggle = (trigger: keyof typeof emergencyTriggers) => {
    setEmergencyTriggers((prev) => ({
      ...prev,
      [trigger]: {
        ...prev[trigger],
        enabled: !prev[trigger].enabled,
      },
    }))
  }

  const handleSaveSettings = () => {
    toast({
      title: "Alert Settings Saved",
      description: "Your notification preferences have been updated successfully.",
    })
  }

  const simulateAlert = (type: string) => {
    const alertMessages = {
      "soil-dry": "Soil moisture below 30% in Upper Terrace",
      "tank-low": "Water tank level critically low (18%)",
      "pump-failure": "Pump system failure detected - immediate attention required",
      "sensor-offline": "Soil moisture sensor offline for 15 minutes",
      "weather-alert": "Heavy rain warning - automatic irrigation paused",
    }

    toast({
      title: "Alert Triggered",
      description: alertMessages[type as keyof typeof alertMessages],
      variant: type === "pump-failure" ? "destructive" : "default",
    })
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Alerts & Notification Settings</h2>
        <p className="text-muted-foreground max-w-3xl mx-auto">
          Configure your notification preferences to stay informed about critical system events and optimize your
          farming operations.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Notification Channels */}
        <Card>
          <CardHeader>
            <CardTitle>Notification Channels</CardTitle>
            <CardDescription>Choose how you want to receive alerts and notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <MessageSquare className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium">SMS Notifications</h4>
                  <p className="text-sm text-muted-foreground">+91 98765-43210</p>
                </div>
              </div>
              <Switch checked={notifications.sms} onCheckedChange={() => handleNotificationToggle("sms")} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Smartphone className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium">Push Notifications</h4>
                  <p className="text-sm text-muted-foreground">AgroSmart Mobile App</p>
                </div>
              </div>
              <Switch checked={notifications.push} onCheckedChange={() => handleNotificationToggle("push")} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-500/10 rounded-lg">
                  <Mail className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium">Email Alerts</h4>
                  <p className="text-sm text-muted-foreground">farmer@agrosmart.com</p>
                </div>
              </div>
              <Switch checked={notifications.email} onCheckedChange={() => handleNotificationToggle("email")} />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <MessageCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium">WhatsApp Updates</h4>
                  <p className="text-sm text-muted-foreground">Daily summary & alerts</p>
                </div>
              </div>
              <Switch checked={notifications.whatsapp} onCheckedChange={() => handleNotificationToggle("whatsapp")} />
            </div>
          </CardContent>
        </Card>

        {/* Quiet Hours */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Quiet Hours
            </CardTitle>
            <CardDescription>Set time periods when non-critical notifications will be silenced</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="quiet-from">From</Label>
                <Input
                  id="quiet-from"
                  type="time"
                  value={quietHours.from}
                  onChange={(e) => setQuietHours((prev) => ({ ...prev, from: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quiet-to">To</Label>
                <Input
                  id="quiet-to"
                  type="time"
                  value={quietHours.to}
                  onChange={(e) => setQuietHours((prev) => ({ ...prev, to: e.target.value }))}
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Non-critical notifications will be silenced during these hours. Emergency alerts will still be delivered
              immediately.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Triggers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-warning" />
            Emergency Triggers
          </CardTitle>
          <CardDescription>Configure alert thresholds and emergency response settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Soil Too Dry */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <Droplets className="h-4 w-4 text-red-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">Soil Too Dry</h4>
                  <Badge variant="destructive" className="text-xs">
                    Critical
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="soil-threshold" className="text-xs">
                      Threshold:
                    </Label>
                    <Input
                      id="soil-threshold"
                      type="number"
                      value={emergencyTriggers.soilDry.threshold}
                      onChange={(e) =>
                        setEmergencyTriggers((prev) => ({
                          ...prev,
                          soilDry: { ...prev.soilDry, threshold: Number.parseInt(e.target.value) },
                        }))
                      }
                      className="w-16 h-8 text-xs"
                    />
                    <span className="text-xs text-muted-foreground">%</span>
                  </div>
                  <Select
                    value={emergencyTriggers.soilDry.priority}
                    onValueChange={(value) =>
                      setEmergencyTriggers((prev) => ({
                        ...prev,
                        soilDry: { ...prev.soilDry, priority: value },
                      }))
                    }
                  >
                    <SelectTrigger className="w-24 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" onClick={() => simulateAlert("soil-dry")}>
                    Test Alert
                  </Button>
                </div>
              </div>
            </div>
            <Switch
              checked={emergencyTriggers.soilDry.enabled}
              onCheckedChange={() => handleTriggerToggle("soilDry")}
            />
          </div>

          {/* Tank Low Water */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Droplets className="h-4 w-4 text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">Tank Low Water</h4>
                  <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                    High
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="tank-threshold" className="text-xs">
                      Threshold:
                    </Label>
                    <Input
                      id="tank-threshold"
                      type="number"
                      value={emergencyTriggers.tankLow.threshold}
                      onChange={(e) =>
                        setEmergencyTriggers((prev) => ({
                          ...prev,
                          tankLow: { ...prev.tankLow, threshold: Number.parseInt(e.target.value) },
                        }))
                      }
                      className="w-16 h-8 text-xs"
                    />
                    <span className="text-xs text-muted-foreground">%</span>
                  </div>
                  <Select
                    value={emergencyTriggers.tankLow.priority}
                    onValueChange={(value) =>
                      setEmergencyTriggers((prev) => ({
                        ...prev,
                        tankLow: { ...prev.tankLow, priority: value },
                      }))
                    }
                  >
                    <SelectTrigger className="w-24 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" onClick={() => simulateAlert("tank-low")}>
                    Test Alert
                  </Button>
                </div>
              </div>
            </div>
            <Switch
              checked={emergencyTriggers.tankLow.enabled}
              onCheckedChange={() => handleTriggerToggle("tankLow")}
            />
          </div>

          {/* Pump Failure */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 rounded-lg">
                <Zap className="h-4 w-4 text-red-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">Pump Failure</h4>
                  <Badge variant="destructive" className="text-xs">
                    Critical
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="pump-detection" className="text-xs">
                      Detection:
                    </Label>
                    <Select
                      value={emergencyTriggers.pumpFailure.detection}
                      onValueChange={(value) =>
                        setEmergencyTriggers((prev) => ({
                          ...prev,
                          pumpFailure: { ...prev.pumpFailure, detection: value },
                        }))
                      }
                    >
                      <SelectTrigger className="w-28 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="immediate">Immediate</SelectItem>
                        <SelectItem value="5min">5 minutes</SelectItem>
                        <SelectItem value="10min">10 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Select
                    value={emergencyTriggers.pumpFailure.priority}
                    onValueChange={(value) =>
                      setEmergencyTriggers((prev) => ({
                        ...prev,
                        pumpFailure: { ...prev.pumpFailure, priority: value },
                      }))
                    }
                  >
                    <SelectTrigger className="w-24 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" onClick={() => simulateAlert("pump-failure")}>
                    Test Alert
                  </Button>
                </div>
              </div>
            </div>
            <Switch
              checked={emergencyTriggers.pumpFailure.enabled}
              onCheckedChange={() => handleTriggerToggle("pumpFailure")}
            />
          </div>

          {/* Sensor Offline */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <Wifi className="h-4 w-4 text-orange-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">Sensor Offline</h4>
                  <Badge variant="secondary" className="text-xs bg-orange-100 text-orange-700">
                    Medium
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="sensor-timeout" className="text-xs">
                      Timeout:
                    </Label>
                    <Input
                      id="sensor-timeout"
                      type="number"
                      value={emergencyTriggers.sensorOffline.timeout}
                      onChange={(e) =>
                        setEmergencyTriggers((prev) => ({
                          ...prev,
                          sensorOffline: { ...prev.sensorOffline, timeout: Number.parseInt(e.target.value) },
                        }))
                      }
                      className="w-16 h-8 text-xs"
                    />
                    <span className="text-xs text-muted-foreground">min</span>
                  </div>
                  <Select
                    value={emergencyTriggers.sensorOffline.priority}
                    onValueChange={(value) =>
                      setEmergencyTriggers((prev) => ({
                        ...prev,
                        sensorOffline: { ...prev.sensorOffline, priority: value },
                      }))
                    }
                  >
                    <SelectTrigger className="w-24 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" onClick={() => simulateAlert("sensor-offline")}>
                    Test Alert
                  </Button>
                </div>
              </div>
            </div>
            <Switch
              checked={emergencyTriggers.sensorOffline.enabled}
              onCheckedChange={() => handleTriggerToggle("sensorOffline")}
            />
          </div>

          {/* Weather Alerts */}
          <div className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <CloudRain className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-medium">Weather Alerts</h4>
                  <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                    Medium
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Label htmlFor="weather-type" className="text-xs">
                      Type:
                    </Label>
                    <Select
                      value={emergencyTriggers.weatherAlerts.type}
                      onValueChange={(value) =>
                        setEmergencyTriggers((prev) => ({
                          ...prev,
                          weatherAlerts: { ...prev.weatherAlerts, type: value },
                        }))
                      }
                    >
                      <SelectTrigger className="w-32 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="heavy-rain">Heavy Rain</SelectItem>
                        <SelectItem value="drought">Drought</SelectItem>
                        <SelectItem value="frost">Frost</SelectItem>
                        <SelectItem value="storm">Storm</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Select
                    value={emergencyTriggers.weatherAlerts.priority}
                    onValueChange={(value) =>
                      setEmergencyTriggers((prev) => ({
                        ...prev,
                        weatherAlerts: { ...prev.weatherAlerts, priority: value },
                      }))
                    }
                  >
                    <SelectTrigger className="w-24 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button size="sm" variant="outline" onClick={() => simulateAlert("weather-alert")}>
                    Test Alert
                  </Button>
                </div>
              </div>
            </div>
            <Switch
              checked={emergencyTriggers.weatherAlerts.enabled}
              onCheckedChange={() => handleTriggerToggle("weatherAlerts")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-center">
        <Button onClick={handleSaveSettings} size="lg" className="px-8">
          Save Alert Settings
        </Button>
      </div>
    </div>
  )
}
