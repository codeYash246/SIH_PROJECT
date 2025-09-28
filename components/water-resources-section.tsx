"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplet } from "lucide-react"
import { motion, useInView, animate, Variants } from "framer-motion"
import { useEffect, useRef } from "react"

interface TankProps {
  name: string
  maxCapacity: number
  currentLevel: number
}

function AnimatedCounter({ to }: { to: number }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView && ref.current) {
      animate(0, to, {
        duration: 1.5,
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = `${Math.round(value)}L`
          }
        },
      })
    }
  }, [isInView, to])

  return <p ref={ref} className="text-3xl font-bold text-green-900">0L</p>
}

function WaterTank({ name, maxCapacity, currentLevel }: TankProps) {
  const percentage = (currentLevel / maxCapacity) * 100

  const tankVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-4 p-6 rounded-lg bg-gradient-to-br from-green-50 to-green-100 border border-green-200 shadow-lg"
      variants={tankVariants}
      whileHover={{ scale: 1.05, y: -5, transition: { type: "spring", stiffness: 300 } }}
    >
      <h3 className="text-lg font-medium text-green-800">{name}</h3>
      <div className="relative w-28 h-56 bg-green-200/50 rounded-lg overflow-hidden border-2 border-green-300">
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-green-500"
          initial={{ height: 0 }}
          whileInView={{ height: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="absolute -top-1 left-0 w-full h-2 bg-green-400/80 opacity-75 rounded-full wave-animation"></div>
        </motion.div>
      </div>
      <div className="text-center mt-2">
        <AnimatedCounter to={currentLevel} />
        <p className="text-sm text-green-700">{percentage.toFixed(1)}% Full</p>
      </div>
    </motion.div>
  )
}

export function WaterResourcesSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <Droplet className="w-7 h-7 text-green-600" />
          <span className="text-2xl font-bold">Water Resources</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <motion.div
          className="flex flex-wrap justify-center gap-8 pt-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <WaterTank name="Rainwater Tank (Liters)" maxCapacity={1000} currentLevel={750} />
          <WaterTank name="AWG Tank (Liters)" maxCapacity={600} currentLevel={420} />
        </motion.div>
      </CardContent>
    </Card>
  )
}
