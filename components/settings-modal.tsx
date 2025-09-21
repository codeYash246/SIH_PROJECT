"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Settings, Bell, Globe, Thermometer, Droplets } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SettingsModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  language: "en" | "hi"
  onLanguageChange: (language: "en" | "hi") => void
}

export function SettingsModal({ open, onOpenChange, language, onLanguageChange }: SettingsModalProps) {
  const { toast } = useToast()
  const [settings, setSettings] = useState({
    notifications: true,
    autoIrrigation: true,
    temperatureUnit: "celsius",
    moistureThreshold: [30],
    irrigationDuration: [15],
  })

  const handleSave = () => {
    toast({
      title: language === "hi" ? "सेटिंग्स सहेजी गईं" : "Settings Saved",
      description:
        language === "hi" ? "आपकी सेटिंग्स सफलतापूर्वक अपडेट हो गईं" : "Your settings have been updated successfully",
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            {language === "hi" ? "सेटिंग्स" : "Settings"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Language Settings */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              <Label className="text-sm font-medium">{language === "hi" ? "भाषा" : "Language"}</Label>
            </div>
            <Select value={language} onValueChange={onLanguageChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notification Settings */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <Label className="text-sm font-medium">{language === "hi" ? "सूचनाएं" : "Notifications"}</Label>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="notifications" className="text-sm">
                {language === "hi" ? "पुश सूचनाएं सक्षम करें" : "Enable push notifications"}
              </Label>
              <Switch
                id="notifications"
                checked={settings.notifications}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, notifications: checked }))}
              />
            </div>
          </div>

          {/* Auto Irrigation */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Droplets className="h-4 w-4" />
              <Label className="text-sm font-medium">{language === "hi" ? "स्वचालित सिंचाई" : "Auto Irrigation"}</Label>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-irrigation" className="text-sm">
                {language === "hi" ? "स्वचालित सिंचाई सक्षम करें" : "Enable automatic irrigation"}
              </Label>
              <Switch
                id="auto-irrigation"
                checked={settings.autoIrrigation}
                onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoIrrigation: checked }))}
              />
            </div>
          </div>

          {/* Temperature Unit */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Thermometer className="h-4 w-4" />
              <Label className="text-sm font-medium">{language === "hi" ? "तापमान इकाई" : "Temperature Unit"}</Label>
            </div>
            <Select
              value={settings.temperatureUnit}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, temperatureUnit: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="celsius">Celsius (°C)</SelectItem>
                <SelectItem value="fahrenheit">Fahrenheit (°F)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Moisture Threshold */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              {language === "hi"
                ? `नमी सीमा: ${settings.moistureThreshold[0]}%`
                : `Moisture Threshold: ${settings.moistureThreshold[0]}%`}
            </Label>
            <Slider
              value={settings.moistureThreshold}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, moistureThreshold: value }))}
              max={100}
              min={10}
              step={5}
              className="w-full"
            />
          </div>

          {/* Irrigation Duration */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">
              {language === "hi"
                ? `सिंचाई अवधि: ${settings.irrigationDuration[0]} मिनट`
                : `Irrigation Duration: ${settings.irrigationDuration[0]} minutes`}
            </Label>
            <Slider
              value={settings.irrigationDuration}
              onValueChange={(value) => setSettings((prev) => ({ ...prev, irrigationDuration: value }))}
              max={60}
              min={5}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {language === "hi" ? "रद्द करें" : "Cancel"}
          </Button>
          <Button onClick={handleSave}>{language === "hi" ? "सहेजें" : "Save"}</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
