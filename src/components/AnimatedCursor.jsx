import { motion, useMotionValue, useSpring } from "framer-motion"
import { useEffect } from "react"

export default function AnimatedCursor() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springX = useSpring(mouseX, { stiffness: 250, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 250, damping: 20 })

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX - 12)
      mouseY.set(e.clientY - 12)
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 rounded-full bg-indigo-500 pointer-events-none z-50 opacity-70 blur-sm"
      style={{ x: springX, y: springY }}
    />
  )
}