"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Settings, Play, Square, AlertTriangle, Droplets, Timer, Target, Loader2 } from "lucide-react"
import type { IoTData } from "@/hooks/use-iot-data"
import { useToast } from "@/hooks/use-toast"

interface ControlPanelProps {
  data: IoTData
  isIrrigating: boolean
  onManualIrrigation: () => void
  onEmergencyStop: () => void
}

export function ControlPanel({ data, isIrrigating, onManualIrrigation, onEmergencyStop }: ControlPanelProps) {
  const [autoMode, setAutoMode] = useState(true)
  const [targetTerrace, setTargetTerrace] = useState("both")
  const [duration, setDuration] = useState([15])
  const [isTogglingMode, setIsTogglingMode] = useState(false)
  const [isChangingTarget, setIsChangingTarget] = useState(false)
  const [isExecutingEmergencyStop, setIsExecutingEmergencyStop] = useState(false)

  const { toast } = useToast()

  const handleAutoModeToggle = async (checked: boolean) => {
    try {
      setIsTogglingMode(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      setAutoMode(checked)
      toast({
        title: checked ? "Auto Mode Enabled" : "Manual Mode Enabled",
        description: checked
          ? "System will automatically manage irrigation based on sensor data."
          : "Manual control is now active. Monitor irrigation carefully.",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to change irrigation mode. Please try again.",
        variant: "destructive",
      })
      console.error("Failed to toggle auto mode:", error)
    } finally {
      setIsTogglingMode(false)
    }
  }

  const handleTargetTerraceChange = async (value: string) => {
    try {
      setIsChangingTarget(true)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300))

      setTargetTerrace(value)
      toast({
        title: "Target Terrace Updated",
        description: `Irrigation target set to: ${value === "both" ? "Both Terraces" : value === "upper" ? "Upper Terrace" : "Lower Terrace"}`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update target terrace. Please try again.",
        variant: "destructive",
      })
      console.error("Failed to change target terrace:", error)
    } finally {
      setIsChangingTarget(false)
    }
  }

  const handleEmergencyStop = async () => {
    try {
      setIsExecutingEmergencyStop(true)

      // Simulate emergency stop API call
      await new Promise((resolve) => setTimeout(resolve, 800))

      onEmergencyStop()
      toast({
        title: "Emergency Stop Activated",
        description: "All irrigation systems have been immediately stopped.",
        variant: "destructive",
      })
    } catch (error) {
      toast({
        title: "Critical Error",
        description: "Emergency stop failed. Check system manually!",
        variant: "destructive",
      })
      console.error("Emergency stop failed:", error)
    } finally {
      setIsExecutingEmergencyStop(false)
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Irrigation Control Panel</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Take full control of your irrigation systems with automated scheduling and manual override capabilities.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* System Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              System Controls
            </CardTitle>
            <CardDescription>Configure irrigation system settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Auto/Manual Mode */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Auto Mode</h4>
                <p className="text-sm text-muted-foreground">Automatically manage irrigation based on sensor data</p>
              </div>
              <div className="flex items-center gap-2">
                {isTogglingMode && <Loader2 className="h-3 w-3 animate-spin" />}
                <Switch
                  checked={autoMode}
                  onCheckedChange={handleAutoModeToggle}
                  disabled={isTogglingMode}
                  aria-label="Toggle auto mode"
                />
              </div>
            </div>

            <Separator />

            {/* Target Terrace Selection */}
            <div className="space-y-3">
              <h4 className="font-medium">Target Terrace</h4>
              <Select value={targetTerrace} onValueChange={handleTargetTerraceChange} disabled={isChangingTarget}>
                <SelectTrigger>
                  <SelectValue />
                  {isChangingTarget && <Loader2 className="h-3 w-3 animate-spin ml-2" />}
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="both">Both Terraces</SelectItem>
                  <SelectItem value="upper">Upper Terrace</SelectItem>
                  <SelectItem value="lower">Lower Terrace</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Duration Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Duration</h4>
                <Badge variant="outline">{duration[0]} minutes</Badge>
              </div>
              <Slider
                value={duration}
                onValueChange={setDuration}
                max={60}
                min={5}
                step={5}
                className="w-full"
                aria-label="Irrigation duration in minutes"
              />
            </div>

            {/* System Status */}
            <div className="space-y-3">
              <h4 className="font-medium">System Status</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center justify-between">
                  <span>Mode</span>
                  <Badge variant={autoMode ? "default" : "secondary"}>{autoMode ? "Auto" : "Manual"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <Badge variant={isIrrigating ? "default" : "outline"}>{isIrrigating ? "Active" : "Standby"}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span>Pressure</span>
                  <span className="font-medium">2.3 bar</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Flow Rate</span>
                  <span className="font-medium">{isIrrigating ? "45 L/min" : "0 L/min"}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Manual Irrigation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5" />
              Manual Irrigation
            </CardTitle>
            <CardDescription>Direct control over irrigation systems</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Current Status */}
            <div className="text-center p-6 bg-muted/50 rounded-lg">
              <div className="text-2xl font-bold mb-2">{isIrrigating ? "Irrigation Active" : "System Ready"}</div>
              <p className="text-muted-foreground mb-4">
                {isIrrigating
                  ? `Watering ${targetTerrace === "both" ? "both terraces" : targetTerrace + " terrace"}`
                  : "Click start to begin manual irrigation"}
              </p>
              {isIrrigating && (
                <div className="flex items-center justify-center gap-2 text-sm">
                  <Timer className="h-4 w-4" />
                  <span>Running for 3:45</span>
                </div>
              )}
            </div>

            {/* Control Buttons */}
            <div className="space-y-4">
              <Button
                onClick={onManualIrrigation}
                className="w-full"
                size="lg"
                variant={isIrrigating ? "secondary" : "default"}
                disabled={autoMode}
                aria-label={isIrrigating ? "Stop irrigation" : "Start manual irrigation"}
              >
                {isIrrigating ? (
                  <>
                    <Square className="h-4 w-4 mr-2" />
                    Stop Irrigation
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 mr-2" />
                    Start Manual Irrigation
                  </>
                )}
              </Button>

              <Button
                onClick={handleEmergencyStop}
                variant="destructive"
                className="w-full"
                size="lg"
                disabled={isExecutingEmergencyStop}
                aria-label="Emergency stop all irrigation"
              >
                {isExecutingEmergencyStop ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <AlertTriangle className="h-4 w-4 mr-2" />
                )}
                Emergency Stop
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <h4 className="font-medium">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" disabled={autoMode} aria-label="Test irrigation zone 1">
                  <Target className="h-4 w-4 mr-2" />
                  Test Zone 1
                </Button>
                <Button variant="outline" size="sm" disabled={autoMode} aria-label="Test irrigation zone 2">
                  <Target className="h-4 w-4 mr-2" />
                  Test Zone 2
                </Button>
              </div>
            </div>

            {autoMode && (
              <div className="text-center text-sm text-muted-foreground bg-muted/30 p-3 rounded-lg">
                Manual controls are disabled in Auto Mode. Switch to Manual Mode to enable direct control.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
