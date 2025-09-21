"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import { Droplets } from "lucide-react"
import { deterministicRandom, getConsistentTimestamp } from "@/hooks/use-ssr-safe-id"

interface SoilMoistureChartProps {
  dateRange: string
  selectedTerrace: string
  onTerraceChange: (value: string) => void
}

export function SoilMoistureChart({ dateRange, selectedTerrace, onTerraceChange }: SoilMoistureChartProps) {
  const generateData = () => {
    const days = dateRange === "7days" ? 7 : dateRange === "30days" ? 30 : 90
    const data = []
    const baseTimestamp = getConsistentTimestamp()

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(baseTimestamp)
      date.setDate(date.getDate() - i)

      const baseUpper = 45 + Math.sin(i * 0.3) * 15
      const baseLower = 40 + Math.sin(i * 0.2) * 12

      data.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        upperTerrace: Math.max(20, Math.min(80, baseUpper + (deterministicRandom(baseTimestamp + "upper" + i, -0.5, 0.5) * 10))),
        lowerTerrace: Math.max(15, Math.min(75, baseLower + (deterministicRandom(baseTimestamp + "lower" + i, -0.5, 0.5) * 8))),
        optimal: 60,
      })
    }

    return data
  }

  const data = generateData()

  const chartConfig = {
    upperTerrace: {
      label: "Upper Terrace",
      color: "hsl(var(--chart-1))",
    },
    lowerTerrace: {
      label: "Lower Terrace",
      color: "hsl(var(--chart-3))",
    },
    optimal: {
      label: "Optimal Level",
      color: "hsl(var(--muted-foreground))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Droplets className="h-5 w-5 text-chart-2" />
              Soil Moisture Trends
            </CardTitle>
            <CardDescription>Monitor soil moisture levels across different terraces</CardDescription>
          </div>
          <Select value={selectedTerrace} onValueChange={onTerraceChange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="both">Both Terraces</SelectItem>
              <SelectItem value="upper">Upper Terrace</SelectItem>
              <SelectItem value="lower">Lower Terrace</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0, 100]} />
            <ChartTooltip
              content={<ChartTooltipContent />}
              formatter={(value: number) => [`${value.toFixed(1)}%`, ""]}
            />

            {/* Optimal level line */}
            <Line
              type="monotone"
              dataKey="optimal"
              stroke="hsl(var(--muted-foreground))"
              strokeWidth={1}
              strokeDasharray="5 5"
              dot={false}
            />

            {(selectedTerrace === "both" || selectedTerrace === "upper") && (
              <Line
                type="monotone"
                dataKey="upperTerrace"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
              />
            )}

            {(selectedTerrace === "both" || selectedTerrace === "lower") && (
              <Line
                type="monotone"
                dataKey="lowerTerrace"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-3))", strokeWidth: 2, r: 4 }}
              />
            )}
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
