import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const city = searchParams.get("city")

  if (!city) {
    return NextResponse.json({ error: "City parameter is required" }, { status: 400 })
  }

  // Use server-side environment variable (without NEXT_PUBLIC prefix)
  const API_KEY = process.env.WEATHER_API_KEY

  if (!API_KEY) {
    // Return demo data for the requested city
    const demoData = {
      temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
      humidity: Math.floor(Math.random() * 30) + 60, // 60-90%
      rainfall: Math.floor(Math.random() * 5), // 0-5mm
      windSpeed: Math.floor(Math.random() * 15) + 5, // 5-20 km/h
      condition: "Partly Cloudy (Demo)",
      location: city,
      forecast: [
        {
          day: "Today",
          temp: Math.floor(Math.random() * 15) + 20,
          condition: "cloudy",
        },
        {
          day: "Tomorrow",
          temp: Math.floor(Math.random() * 15) + 20,
          condition: "sunny",
        },
        {
          day: "Wed",
          temp: Math.floor(Math.random() * 15) + 20,
          condition: "rainy",
        },
      ],
    }
    return NextResponse.json(demoData)
  }

  try {
    // Fetch current weather
    const weatherResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
    )

    if (!weatherResponse.ok) {
      return NextResponse.json({ error: "Weather data not found" }, { status: 404 })
    }

    const weatherData = await weatherResponse.json()

    // Fetch forecast data
    const forecastResponse = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
    )

    let forecastData = []
    if (forecastResponse.ok) {
      const forecast = await forecastResponse.json()
      forecastData = [
        {
          day: "Today",
          temp: Math.round(weatherData.main.temp),
          condition: weatherData.weather[0].main.toLowerCase(),
        },
        {
          day: "Tomorrow",
          temp: Math.round(forecast.list[8].main.temp),
          condition: forecast.list[8].weather[0].main.toLowerCase(),
        },
        {
          day: "Wed",
          temp: Math.round(forecast.list[16].main.temp),
          condition: forecast.list[16].weather[0].main.toLowerCase(),
        },
      ]
    }

    const result = {
      temperature: Math.round(weatherData.main.temp),
      humidity: weatherData.main.humidity,
      rainfall: weatherData.rain?.["1h"] || 0,
      windSpeed: Math.round(weatherData.wind.speed * 3.6), // Convert m/s to km/h
      condition: weatherData.weather[0].description,
      location: weatherData.name,
      forecast: forecastData,
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error("Weather API error:", error)
    return NextResponse.json({ error: "Failed to fetch weather data" }, { status: 500 })
  }
}
