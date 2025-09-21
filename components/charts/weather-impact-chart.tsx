"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid } from "recharts"
import { Cloud } from "lucide-react"
import { deterministicRandom, getConsistentTimestamp } from "@/hooks/use-ssr-safe-id"

interface WeatherImpactChartProps {
  dateRange: string
}

export function WeatherImpactChart({ dateRange }: WeatherImpactChartProps) {
  // Generate sample data based on date range
  const generateData = () => {
    const days = dateRange === "7days" ? 7 : dateRange === "30days" ? 30 : 90
    const data = []
    const baseTimestamp = getConsistentTimestamp()

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(baseTimestamp)
      date.setDate(date.getDate() - i)

      data.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        rainfall: deterministicRandom(baseTimestamp + "rain" + i, 0, 15),
        temperature: 20 + deterministicRandom(baseTimestamp + "temp" + i, 0, 15),
        irrigation: deterministicRandom(baseTimestamp + "irrigation" + i, 0, 100),
      })
    }

    return data
  }

  const data = generateData()

  const chartConfig = {
    rainfall: {
      label: "Rainfall (mm)",
      color: "hsl(var(--chart-2))",
    },
    temperature: {
      label: "Temperature (°C)",
      color: "hsl(var(--chart-4))",
    },
    irrigation: {
      label: "Irrigation (%)",
      color: "hsl(var(--chart-1))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-chart-2" />
          Weather Impact on Irrigation
        </CardTitle>
        <CardDescription>Correlation between weather conditions and irrigation requirements</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar yAxisId="left" dataKey="rainfall" fill="hsl(var(--chart-2))" opacity={0.7} />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="temperature"
              stroke="hsl(var(--chart-4))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-4))", strokeWidth: 2, r: 4 }}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="irrigation"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--chart-1))", strokeWidth: 2, r: 4 }}
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
