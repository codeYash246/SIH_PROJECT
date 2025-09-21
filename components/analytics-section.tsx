"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BarChart3, TrendingUp, Calendar, Download } from "lucide-react"
import type { IoTData } from "@/hooks/use-iot-data"
import { getConsistentTimestamp } from "@/hooks/use-ssr-safe-id"

interface AnalyticsSectionProps {
  data: IoTData
  language?: "en" | "hi"
}

export function AnalyticsSection({ data, language = "en" }: AnalyticsSectionProps) {
  const [dateRange, setDateRange] = useState("7days")

  const translations = {
    en: {
      analyticsInsights: "Analytics & Insights",
      comprehensiveAnalysis:
        "Comprehensive data analysis to optimize your irrigation strategy and maximize crop yields while conserving water resources.",
      last7Days: "Last 7 Days",
      last30Days: "Last 30 Days",
      last90Days: "Last 90 Days",
      downloadReport: "Download Report",
      thisWeek: "This Week",
      totalWaterUsed: "Total Water Used",
      lessLastWeek: "less than last week",
      efficiency: "Efficiency",
      systemUptime: "System Uptime",
      improvement: "improvement",
      growth: "Growth",
      cropHealthScore: "Crop Health Score",
      excellentCondition: "Excellent condition",
      savings: "Savings",
      waterCostSaved: "Water Cost Saved",
      vsManualIrrigation: "vs manual irrigation",
    },
    hi: {
      analyticsInsights: "विश्लेषण और अंतर्दृष्टि",
      comprehensiveAnalysis:
        "पानी के संसाधनों का संरक्षण करते हुए अपनी सिंचाई रणनीति को अनुकूलित करने और फसल की पैदावार को अधिकतम करने के लिए व्यापक डेटा विश्लेषण।",
      last7Days: "पिछले 7 दिन",
      last30Days: "पिछले 30 दिन",
      last90Days: "पिछले 90 दिन",
      downloadReport: "रिपोर्ट डाउनलोड करें",
      thisWeek: "इस सप्ताह",
      totalWaterUsed: "कुल पानी का उपयोग",
      lessLastWeek: "पिछले सप्ताह से कम",
      efficiency: "दक्षता",
      systemUptime: "सिस्टम अपटाइम",
      improvement: "सुधार",
      growth: "वृद्धि",
      cropHealthScore: "फसल स्वास्थ्य स्कोर",
      excellentCondition: "उत्कृष्ट स्थिति",
      savings: "बचत",
      waterCostSaved: "पानी की लागत बचाई",
      vsManualIrrigation: "मैनुअल सिंचाई बनाम",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.en

  const handleDownloadReport = () => {
    const reportData = {
      dateRange,
      waterUsage: "1,250L",
      efficiency: "92%",
      cropHealth: "78%",
      costSaved: "₹2,340",
      generatedAt: new Date(getConsistentTimestamp()).toISOString(),
    }

    const csvContent = `Date Range,Water Usage,Efficiency,Crop Health,Cost Saved,Generated At\n${dateRange},${reportData.waterUsage},${reportData.efficiency},${reportData.cropHealth},${reportData.costSaved},${reportData.generatedAt}`

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `irrigation-report-${dateRange}-${getConsistentTimestamp()}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold mb-2">{t.analyticsInsights}</h2>
          <p className="text-muted-foreground">{t.comprehensiveAnalysis}</p>
        </div>

        <div className="flex items-center gap-3">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">{t.last7Days}</SelectItem>
              <SelectItem value="30days">{t.last30Days}</SelectItem>
              <SelectItem value="90days">{t.last90Days}</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleDownloadReport} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            {t.downloadReport}
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/20 dark:to-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-sm font-medium text-green-700 dark:text-green-300">{t.thisWeek}</div>
            </div>
            <div className="text-2xl font-bold text-green-800 dark:text-green-200 mb-1">1,250L</div>
            <div className="text-sm text-green-600 dark:text-green-400">{t.totalWaterUsed}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600 dark:text-green-400">
              <TrendingUp className="h-3 w-3" />
              <span>15% {t.lessLastWeek}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/20 border-blue-200 dark:border-blue-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-sm font-medium text-blue-700 dark:text-blue-300">{t.efficiency}</div>
            </div>
            <div className="text-2xl font-bold text-blue-800 dark:text-blue-200 mb-1">92%</div>
            <div className="text-sm text-blue-600 dark:text-blue-400">{t.systemUptime}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-blue-600 dark:text-blue-400">
              <TrendingUp className="h-3 w-3" />
              <span>3% {t.improvement}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/20 dark:to-amber-900/20 border-amber-200 dark:border-amber-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="text-sm font-medium text-amber-700 dark:text-amber-300">{t.growth}</div>
            </div>
            <div className="text-2xl font-bold text-amber-800 dark:text-amber-200 mb-1">78%</div>
            <div className="text-sm text-amber-600 dark:text-amber-400">{t.cropHealthScore}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-amber-600 dark:text-amber-400">
              <TrendingUp className="h-3 w-3" />
              <span>{t.excellentCondition}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/20 dark:to-purple-900/20 border-purple-200 dark:border-purple-800">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Calendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-sm font-medium text-purple-700 dark:text-purple-300">{t.savings}</div>
            </div>
            <div className="text-2xl font-bold text-purple-800 dark:text-purple-200 mb-1">₹2,340</div>
            <div className="text-sm text-purple-600 dark:text-purple-400">{t.waterCostSaved}</div>
            <div className="flex items-center gap-1 mt-2 text-xs text-purple-600 dark:text-purple-400">
              <TrendingUp className="h-3 w-3" />
              <span>{t.vsManualIrrigation}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    
  )
}
