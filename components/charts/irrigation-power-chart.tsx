"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"
import { TrendingUp } from "lucide-react"

export function IrrigationPowerChart() {
  const data = [
    { name: "Vegetables", value: 35, fill: "hsl(var(--chart-1))" },
    { name: "Fruits", value: 28, fill: "hsl(var(--chart-2))" },
    { name: "Grains", value: 22, fill: "hsl(var(--chart-3))" },
    { name: "Herbs", value: 15, fill: "hsl(var(--chart-4))" },
  ]

  const chartConfig = {
    vegetables: {
      label: "Vegetables",
      color: "hsl(var(--chart-1))",
    },
    fruits: {
      label: "Fruits",
      color: "hsl(var(--chart-2))",
    },
    grains: {
      label: "Grains",
      color: "hsl(var(--chart-3))",
    },
    herbs: {
      label: "Herbs",
      color: "hsl(var(--chart-4))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-600" />
          Irrigation Power by Crop Type
        </CardTitle>
        <CardDescription>Distribution of irrigation resources across different crop categories</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <ChartTooltip content={<ChartTooltipContent />} formatter={(value: number) => [`${value}%`, "Usage"]} />
          </PieChart>
        </ChartContainer>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.fill }} />
                <span>{item.name}</span>
              </div>
              <span className="font-medium">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
