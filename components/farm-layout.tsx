"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { MapPin, Droplets, Zap } from "lucide-react"
import type { IoTData } from "@/hooks/use-iot-data"

interface FarmLayoutProps {
  data: IoTData
  isIrrigating: boolean
}

export function FarmLayout({ data, isIrrigating }: FarmLayoutProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5 text-chart-3" />
          Farm Layout - Live Status
        </CardTitle>
        <CardDescription>Real-time monitoring of irrigation zones</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 rounded-lg p-6 min-h-[300px]">
          {/* Upper Terrace */}
          <div className="absolute top-4 left-4 right-4 h-24 bg-green-200 dark:bg-green-800/30 rounded-lg border-2 border-dashed border-green-400 dark:border-green-600">
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">Upper Terrace</h4>
                <Badge variant={isIrrigating ? "default" : "secondary"} className="text-xs">
                  {isIrrigating ? "Irrigating" : "Standby"}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <Droplets className="h-3 w-3 text-chart-2" />
                  <span>{data.soilMoisture}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="h-3 w-3 text-chart-1" />
                  <span>Active</span>
                </div>
              </div>
              {isIrrigating && (
                <div className="mt-2">
                  <Progress value={75} className="h-1" />
                </div>
              )}
            </div>
          </div>

          {/* Lower Terrace */}
          <div className="absolute bottom-4 left-4 right-4 h-24 bg-green-200 dark:bg-green-800/30 rounded-lg border-2 border-dashed border-green-400 dark:border-green-600">
            <div className="p-3">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-sm">Lower Terrace</h4>
                <Badge variant="secondary" className="text-xs">
                  Standby
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <Droplets className="h-3 w-3 text-chart-2" />
                  <span>{Math.max(data.soilMoisture - 10, 0)}%</span>
                </div>
                <div className="flex items-center gap-1">
                  <Zap className="h-3 w-3 text-muted-foreground" />
                  <span>Inactive</span>
                </div>
              </div>
            </div>
          </div>

          {/* Water Source */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-blue-200 dark:bg-blue-800/30 rounded-full border-2 border-blue-400 dark:border-blue-600 flex items-center justify-center">
            <div className="text-center">
              <Droplets className="h-6 w-6 text-blue-600 dark:text-blue-400 mx-auto" />
              <div className="text-xs font-medium mt-1">{data.tankLevel}%</div>
            </div>
          </div>

          {/* Irrigation Lines */}
          {isIrrigating && (
            <>
              <div className="absolute top-1/2 left-1/2 w-0.5 h-12 bg-blue-400 transform -translate-x-1/2 -translate-y-full animate-pulse"></div>
              <div className="absolute top-1/2 left-1/2 w-0.5 h-12 bg-blue-400 transform -translate-x-1/2 animate-pulse"></div>
            </>
          )}

          {/* Sensors */}
          <div className="absolute top-8 right-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 right-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div className="absolute top-8 left-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div className="absolute bottom-8 left-8 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center justify-between">
            <span>Active Sensors</span>
            <Badge variant="outline" className="bg-success/10 text-success border-success/20">
              4/4 Online
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Water Pressure</span>
            <span className="font-medium">2.3 bar</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
