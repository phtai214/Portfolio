"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if already shown in this session
    const hasShown = sessionStorage.getItem("pageLoaderShown")

    if (hasShown) {
      setIsLoading(false)
      return
    }

    // Show loader
    const timer = setTimeout(() => {
      setIsLoading(false)
      sessionStorage.setItem("pageLoaderShown", "true")
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence mode="wait">
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-lg"
        >
          <div className="flex items-center gap-2">
            {/* Letter P */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                opacity: 1,
              }}
              transition={{
                duration: 0.6,
                times: [0, 0.6, 1],
                ease: "easeOut"
              }}
              className="relative"
            >
              <motion.span
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  delay: 0.8,
                  duration: 0.4,
                  ease: "easeInOut"
                }}
                className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
              >
                P
              </motion.span>
            </motion.div>

            {/* Letter T */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1.2, 1],
                opacity: 1,
              }}
              transition={{
                delay: 0.3,
                duration: 0.6,
                times: [0, 0.6, 1],
                ease: "easeOut"
              }}
              className="relative"
            >
              <motion.span
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  delay: 1.1,
                  duration: 0.4,
                  ease: "easeInOut"
                }}
                className="text-6xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent"
              >
                T
              </motion.span>
            </motion.div>
          </div>

          {/* Loading dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="absolute bottom-1/3 flex gap-2"
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
                className="w-2 h-2 rounded-full bg-primary"
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
