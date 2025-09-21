"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { deterministicRandom, getConsistentTimestamp } from "./use-ssr-safe-id"

export interface IoTData {
  soilMoisture: number
  tankLevel: number
  efficiency: number
  cropHealth: number
  waterSaved: number
  temperature: number
  humidity: number
  lastUpdate: Date
  pumpStatus: "active" | "inactive" | "maintenance"
  sensorStatus: {
    soil1: boolean
    soil2: boolean
    weather: boolean
    tank: boolean
  }
  irrigationHistory: Array<{
    timestamp: Date
    duration: number
    waterUsed: number
    zone: string
  }>
}

export function useIoTData() {
  const [data, setData] = useState<IoTData>({
    soilMoisture: 46,
    tankLevel: 78,
    efficiency: 92,
    cropHealth: 78,
    waterSaved: 2340,
    temperature: 24,
    humidity: 65,
    lastUpdate: new Date(getConsistentTimestamp()),
    pumpStatus: "inactive",
    sensorStatus: {
      soil1: true,
      soil2: true,
      weather: true,
      tank: true,
    },
    irrigationHistory: [],
  })

  const [isIrrigating, setIsIrrigating] = useState(false)
  const [irrigationStartTime, setIrrigationStartTime] = useState<Date | null>(null)
  const [error, setError] = useState<string | null>(null)

  const isIrrigatingRef = useRef(isIrrigating)
  const irrigationStartTimeRef = useRef(irrigationStartTime)

  // Update refs when state changes
  useEffect(() => {
    isIrrigatingRef.current = isIrrigating
  }, [isIrrigating])

  useEffect(() => {
    irrigationStartTimeRef.current = irrigationStartTime
  }, [irrigationStartTime])

  const simulateRealisticData = useCallback(() => {
    try {
      const now = new Date()
      const hour = now.getHours()

      // Simulate daily patterns
      const isDaytime = hour >= 6 && hour <= 18
      const isHotPeriod = hour >= 11 && hour <= 16

      setData((prev) => {
        // Soil moisture decreases faster during hot periods
        let moistureChange = -0.5
        if (isHotPeriod) moistureChange = -1.2
        if (!isDaytime) moistureChange = -0.2
        if (isIrrigatingRef.current) moistureChange = 3.5

        // Temperature follows daily cycle
        const baseTemp = 22
        const tempVariation = isDaytime ? 8 : -3
        const randomTemp = baseTemp + tempVariation + (deterministicRandom(now.getTime() + "temp", -0.5, 0.5) * 4)

        // Humidity inversely related to temperature
        const baseHumidity = 70
        const humidityVariation = isDaytime ? -15 : 10
        const randomHumidity = baseHumidity + humidityVariation + (deterministicRandom(now.getTime() + "humid", -0.5, 0.5) * 10)

        // Tank level decreases when irrigating
        let tankChange = 0
        if (isIrrigatingRef.current) tankChange = -0.8

        // Efficiency improves with consistent irrigation
        const efficiencyChange = isIrrigatingRef.current ? 0.1 : (deterministicRandom(now.getTime() + "eff", -0.5, 0.5) * 0.5)

        // Crop health improves with optimal soil moisture
        let healthChange = 0
        if (prev.soilMoisture > 40 && prev.soilMoisture < 70) {
          healthChange = 0.2
        } else if (prev.soilMoisture < 30) {
          healthChange = -0.3
        }

        // Simulate occasional sensor issues
        const sensorReliability = 0.995 // 99.5% uptime

        return {
          ...prev,
          soilMoisture: Math.max(15, Math.min(95, prev.soilMoisture + moistureChange)),
          tankLevel: Math.max(0, Math.min(100, prev.tankLevel + tankChange)),
          efficiency: Math.max(75, Math.min(100, prev.efficiency + efficiencyChange)),
          cropHealth: Math.max(50, Math.min(100, prev.cropHealth + healthChange)),
          temperature: Math.max(15, Math.min(40, randomTemp)),
          humidity: Math.max(30, Math.min(95, randomHumidity)),
          lastUpdate: now,
          pumpStatus: isIrrigatingRef.current ? "active" : "inactive",
          sensorStatus: {
            soil1: deterministicRandom(now.getTime() + "soil1", 0, 1) > 1 - sensorReliability,
            soil2: deterministicRandom(now.getTime() + "soil2", 0, 1) > 1 - sensorReliability,
            weather: deterministicRandom(now.getTime() + "weather", 0, 1) > 1 - sensorReliability,
            tank: deterministicRandom(now.getTime() + "tank", 0, 1) > 1 - sensorReliability,
          },
        }
      })
    } catch (err) {
      console.error("Error simulating data:", err)
      setError("Failed to update sensor data")
    }
  }, []) // Removed isIrrigating dependency to prevent recreation

  useEffect(() => {
    const interval = setInterval(simulateRealisticData, 2000) // Update every 2 seconds
    return () => clearInterval(interval)
  }, [simulateRealisticData])

  const startIrrigation = useCallback(() => {
    try {
      setIsIrrigating(true)
      setIrrigationStartTime(new Date())
      setError(null)

      // Simulate pump startup delay
      setTimeout(() => {
        setData((prev) => ({
          ...prev,
          pumpStatus: "active",
        }))
      }, 1000)
    } catch (err) {
      console.error("Error starting irrigation:", err)
      setError("Failed to start irrigation")
    }
  }, [])

  const stopIrrigation = useCallback(() => {
    try {
      const startTime = irrigationStartTimeRef.current
      if (startTime) {
        const duration = Math.floor((getConsistentTimestamp() - startTime.getTime()) / 1000 / 60) // minutes
        const waterUsed = duration * 3.5 // Approximate water usage

        setData((prev) => ({
          ...prev,
          irrigationHistory: [
            {
              timestamp: startTime,
              duration,
              waterUsed,
              zone: "Upper Terrace",
            },
            ...prev.irrigationHistory.slice(0, 9), // Keep last 10 records
          ],
          waterSaved: prev.waterSaved + Math.floor(waterUsed * 0.25), // 25% savings vs manual
        }))
      }

      setIsIrrigating(false)
      setIrrigationStartTime(null)
      setData((prev) => ({
        ...prev,
        pumpStatus: "inactive",
      }))
      setError(null)
    } catch (err) {
      console.error("Error stopping irrigation:", err)
      setError("Failed to stop irrigation")
    }
  }, [])

  const emergencyStop = useCallback(() => {
    try {
      setIsIrrigating(false)
      setIrrigationStartTime(null)
      setData((prev) => ({
        ...prev,
        pumpStatus: "inactive",
      }))
      setError(null)
    } catch (err) {
      console.error("Error during emergency stop:", err)
      setError("Emergency stop failed")
    }
  }, [])

  useEffect(() => {
    const weatherInterval = setInterval(() => {
      try {
        setData((prev) => {
          // Auto-irrigation trigger when soil moisture is low and it's daytime
          const now = new Date(getConsistentTimestamp())
          const hour = now.getHours()
          const isDaytime = hour >= 6 && hour <= 18

          if (!isIrrigatingRef.current && prev.soilMoisture < 35 && isDaytime && deterministicRandom(now.getTime() + "auto", 0, 1) > 0.7) {
            // 30% chance to auto-start irrigation when conditions are met
            setTimeout(() => {
              if (!isIrrigatingRef.current) {
                setIsIrrigating(true)
                setIrrigationStartTime(new Date(getConsistentTimestamp()))
              }
            }, 5000)
          }

          return prev
        })
      } catch (err) {
        console.error("Error in auto-irrigation check:", err)
        setError("Auto-irrigation check failed")
      }
    }, 30000) // Check every 30 seconds

    return () => clearInterval(weatherInterval)
  }, []) // Removed dependencies to prevent recreation

  const getSystemAlerts = useCallback(() => {
    try {
      const alerts = []

      if (data.soilMoisture < 30) {
        alerts.push({
          type: "warning",
          message: "Soil moisture critically low",
          priority: "high",
        })
      }

      if (data.tankLevel < 20) {
        alerts.push({
          type: "error",
          message: "Water tank level critically low",
          priority: "critical",
        })
      }

      if (!data.sensorStatus.soil1 || !data.sensorStatus.soil2) {
        alerts.push({
          type: "warning",
          message: "Soil sensor offline",
          priority: "medium",
        })
      }

      if (data.efficiency < 85) {
        alerts.push({
          type: "info",
          message: "System efficiency below optimal",
          priority: "low",
        })
      }

      return alerts
    } catch (err) {
      console.error("Error getting system alerts:", err)
      return []
    }
  }, [data])

  return {
    data,
    isIrrigating,
    startIrrigation,
    stopIrrigation,
    emergencyStop,
    getSystemAlerts,
    error, // Added error state to return
    
  }
}
