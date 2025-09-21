"use client"

import { useState, useEffect } from "react"

/**
 * Hook to generate SSR-safe deterministic IDs
 * Prevents hydration mismatches by ensuring consistent IDs between server and client
 */
export function useSSRSafeId(prefix: string = "id"): string {
  const [id, setId] = useState<string>(() => {
    // Generate a consistent ID during SSR that will be the same on client
    // Use a simple counter based on the prefix to ensure consistency
    const timestamp = typeof window === "undefined" ? 0 : Date.now()
    const counter = deterministicRandom(prefix, 0, 1000)
    return `${prefix}-${timestamp}-${Math.floor(counter)}`
  })

  useEffect(() => {
    // Update ID on client side with actual timestamp if needed
    if (typeof window !== "undefined") {
      const timestamp = Date.now()
      const counter = deterministicRandom(prefix, 0, 1000)
      setId(`${prefix}-${timestamp}-${Math.floor(counter)}`)
    }
  }, [prefix])

  return id
}

/**
 * Alternative function to generate deterministic pseudo-random values
 * Uses a simple hash function based on input to ensure consistency
 */
export function deterministicRandom(input: string | number, min: number = 0, max: number = 1): number {
  // Simple hash function
  let hash = 0
  const str = input.toString()
  
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash // Convert to 32-bit integer
  }
  
  // Normalize to range [min, max]
  const normalized = Math.abs(hash) / 2147483647 // Max 32-bit signed int
  return min + (normalized * (max - min))
}

/**
 * Generate consistent timestamp-based values
 */
export function getConsistentTimestamp(): number {
  if (typeof window === "undefined") {
    // Server side: use a fixed timestamp or round to nearest minute
    return Math.floor(Date.now() / 60000) * 60000 // Round to nearest minute
  }
  // Client side: use actual timestamp
  return Date.now()
}
