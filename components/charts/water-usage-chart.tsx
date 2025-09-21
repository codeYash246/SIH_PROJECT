"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts"
import { BarChart3 } from "lucide-react"
import { deterministicRandom, getConsistentTimestamp } from "@/hooks/use-ssr-safe-id"

interface WaterUsageChartProps {
  dateRange: string
}

export function WaterUsageChart({ dateRange }: WaterUsageChartProps) {
  const generateData = () => {
    const days = dateRange === "7days" ? 7 : dateRange === "30days" ? 30 : 90
    const data = []
    const baseTimestamp = getConsistentTimestamp()

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(baseTimestamp)
      date.setDate(date.getDate() - i)

      const smartUsage = 80 + deterministicRandom(baseTimestamp + "smart" + i, 0, 40)
      const manualUsage = smartUsage * (1.2 + deterministicRandom(baseTimestamp + "manual" + i, 0, 0.3))

      data.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        smartIrrigation: smartUsage,
        manualIrrigation: manualUsage,
        savings: manualUsage - smartUsage,
      })
    }

    return data
  }

  const data = generateData()

  const chartConfig = {
    smartIrrigation: {
      label: "Smart Irrigation",
      color: "hsl(var(--chart-1))",
    },
    manualIrrigation: {
      label: "Manual Irrigation",
      color: "hsl(var(--chart-5))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-chart-1" />
          Water Usage Comparison
        </CardTitle>
        <CardDescription>Smart irrigation vs manual irrigation water consumption</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <ChartTooltip
              content={<ChartTooltipContent />}
              formatter={(value: number) => [`${value.toFixed(0)}L`, ""]}
            />
            <Bar dataKey="smartIrrigation" fill="hsl(var(--chart-1))" radius={[2, 2, 0, 0]} />
            <Bar dataKey="manualIrrigation" fill="hsl(var(--chart-5))" radius={[2, 2, 0, 0]} opacity={0.7} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
