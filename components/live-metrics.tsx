"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Droplets, Zap, TrendingUp, DollarSign, ArrowUp, ArrowDown, Wifi, WifiOff } from "lucide-react"
import type { IoTData } from "@/hooks/use-iot-data"

interface LiveMetricsProps {
  data: IoTData
}

export function LiveMetrics({ data }: LiveMetricsProps) {
  const metrics = [
    {
      title: "Precision Harvesting",
      value: `${data.efficiency.toFixed(1)}%`,
      description: "System Uptime",
      icon: Zap,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
      trend: data.efficiency > 90 ? "up" : "down",
      trendValue: data.efficiency > 90 ? "3% improvement" : "Below optimal",
      status: data.pumpStatus,
    },
    {
      title: "AWS System",
      value: `${data.soilMoisture.toFixed(1)}%`,
      description: "Soil Moisture Level",
      icon: Droplets,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
      trend: data.soilMoisture > 50 ? "up" : "down",
      trendValue: data.soilMoisture > 50 ? "Optimal range" : "Needs irrigation",
      sensorOnline: data.sensorStatus.soil1 && data.sensorStatus.soil2,
    },
    {
      title: "Soil Moisture",
      value: `${data.cropHealth.toFixed(1)}%`,
      description: "Crop Health Score",
      icon: TrendingUp,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      trend: data.cropHealth > 75 ? "up" : "down",
      trendValue: data.cropHealth > 75 ? "Excellent condition" : "Needs attention",
    },
    {
      title: "Water Cost Saved",
      value: `₹${data.waterSaved.toLocaleString()}`,
      description: "This Week",
      icon: DollarSign,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
      trend: "up",
      trendValue: "vs manual irrigation",
      lastUpdate: data.lastUpdate,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === "up" ? ArrowUp : ArrowDown

        return (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </div>
                {metric.sensorOnline !== undefined && (
                  <div className="flex items-center">
                    {metric.sensorOnline ? (
                      <Wifi className="h-3 w-3 text-success" />
                    ) : (
                      <WifiOff className="h-3 w-3 text-destructive" />
                    )}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-1">{metric.value}</div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground">{metric.description}</p>
                <div
                  className={`flex items-center gap-1 text-xs ${
                    metric.trend === "up" ? "text-success" : "text-warning"
                  }`}
                >
                  <TrendIcon className="h-3 w-3" />
                  <span>{metric.trendValue}</span>
                </div>
              </div>

              {/* Progress bar for percentage metrics */}
              {metric.value.includes("%") && (
                <div className="mt-3">
                  <Progress value={Number.parseFloat(metric.value)} className="h-2" />
                </div>
              )}

              {metric.status && (
                <div className="mt-2">
                  <Badge variant={metric.status === "active" ? "default" : "secondary"} className="text-xs">
                    {metric.status === "active" ? "Pump Active" : "Standby"}
                  </Badge>
                </div>
              )}

              {metric.lastUpdate && (
                <div className="mt-2 text-xs text-muted-foreground">
                  Updated: {metric.lastUpdate.toLocaleTimeString()}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
