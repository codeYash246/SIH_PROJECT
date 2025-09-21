"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, MapPin, Search, Loader2 } from "lucide-react"

interface ForecastItem {
  day: string
  temp: number
  condition: string
}

interface WeatherData {
  temperature: number
  humidity: number
  rainfall: number
  windSpeed: number
  condition: string
  location: string
  forecast: ForecastItem[]
}

interface WeatherPanelProps {
  language?: "en" | "hi"
}

export function WeatherPanel({ language = "en" }: WeatherPanelProps) {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 24,
    humidity: 78,
    rainfall: 2.5,
    windSpeed: 8,
    condition: "Partly Cloudy",
    location: "Current Location",
    forecast: [
      { day: "Today", temp: 24, condition: "cloudy" },
      { day: "Tomorrow", temp: 26, condition: "sunny" },
      { day: "Wed", temp: 22, condition: "rainy" },
    ],
  })

  const [searchLocation, setSearchLocation] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const abortControllerRef = useRef<AbortController | null>(null)

  const translations = {
    en: {
      weatherConditions: "Weather Conditions",
      currentWeatherForecast: "Current weather and 3-day forecast",
      humidity: "Humidity",
      rain: "Rain",
      feelsLike: "Feels like",
      forecast: "3-Day Forecast",
      today: "Today",
      tomorrow: "Tomorrow",
      searchPlaceholder: "Enter city name...",
      search: "Search",
      windSpeed: "Wind",
      loading: "Loading...",
      errorNotFound: "Weather data not found",
      errorFailed: "Failed to load weather data",
    },
    hi: {
      weatherConditions: "मौसम की स्थिति",
      currentWeatherForecast: "वर्तमान मौसम और 3-दिन का पूर्वानुमान",
      humidity: "आर्द्रता",
      rain: "बारिश",
      feelsLike: "महसूस होता है",
      forecast: "3-दिन का पूर्वानुमान",
      today: "आज",
      tomorrow: "कल",
      searchPlaceholder: "शहर का नाम दर्ज करें...",
      search: "खोजें",
      windSpeed: "हवा",
      loading: "लोड हो रहा है...",
      errorNotFound: "मौसम डेटा नहीं मिला",
      errorFailed: "मौसम डेटा लोड नहीं हो सका",
    },
  }

  const t = translations[language as keyof typeof translations] || translations.en

  useEffect(() => {
    fetchWeatherData("New Delhi")

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort()
      }
    }
  }, [])

  const fetchWeatherData = async (city: string) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }

    // Create new abort controller for this request
    abortControllerRef.current = new AbortController()

    setLoading(true)
    setError("")

    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`, {
        signal: abortControllerRef.current.signal, // Added abort signal
      })

      if (response.ok) {
        const data = await response.json()

        // Update forecast with translated day names
        const translatedForecast = data.forecast.map((item: ForecastItem, index: number) => ({
          ...item,
          day: index === 0 ? t.today : index === 1 ? t.tomorrow : item.day,
        }))

        setWeatherData({
          ...data,
          forecast: translatedForecast,
        })
      } else {
        const errorData = await response.json()
        console.error("Weather API error:", errorData)
        setError(t.errorNotFound)
      }
    } catch (error: unknown) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Weather fetch error:", error)
        setError(t.errorFailed)
      }
    } finally {
      if (abortControllerRef.current && !abortControllerRef.current.signal.aborted) {
        setLoading(false)
      }
    }
  }

  const handleSearch = () => {
    if (searchLocation.trim()) {
      fetchWeatherData(searchLocation.trim())
    }
  }

  const getWeatherIcon = (condition: string) => {
    const conditionLower = condition.toLowerCase()
    if (conditionLower.includes("clear") || conditionLower.includes("sunny")) {
      return Sun
    } else if (conditionLower.includes("rain") || conditionLower.includes("drizzle")) {
      return CloudRain
    } else if (conditionLower.includes("cloud")) {
      return Cloud
    } else {
      return Cloud
    }
  }

  const formatCondition = (condition: string) => {
    return condition.charAt(0).toUpperCase() + condition.slice(1)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-chart-2" />
          {t.weatherConditions}
        </CardTitle>
        <CardDescription>{t.currentWeatherForecast}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
          <Input
            placeholder={t.searchPlaceholder}
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            disabled={loading}
          />
          <Button onClick={handleSearch} disabled={loading || !searchLocation.trim()} size="sm">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>

        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md border border-destructive/20">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">{t.loading}</p>
          </div>
        ) : (
          <>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{weatherData.location}</span>
              </div>
              <div className="text-3xl font-bold mb-2">{weatherData.temperature}°C</div>
              <Badge variant="outline" className="mb-4">
                {formatCondition(weatherData.condition)}
              </Badge>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-chart-2" />
                  <span>
                    {weatherData.humidity}% {t.humidity}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Wind className="h-4 w-4 text-chart-3" />
                  <span>{weatherData.windSpeed} km/h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CloudRain className="h-4 w-4 text-chart-4" />
                  <span>
                    {weatherData.rainfall}mm {t.rain}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-chart-1" />
                  <span>
                    {t.feelsLike} {weatherData.temperature + 2}°C
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-sm">{t.forecast}</h4>
              {weatherData.forecast.map((day, index) => {
                const Icon = getWeatherIcon(day.condition)
                return (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{day.day}</span>
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{day.temp}°C</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
