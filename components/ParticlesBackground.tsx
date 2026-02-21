"use client"

import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'

declare global {
  interface Window {
    particlesJS: (elementId: string, config: any) => void
  }
}

export function ParticlesBackground() {
  const particlesRef = useRef<HTMLDivElement>(null)
  const { theme, resolvedTheme } = useTheme()
  const scriptLoadedRef = useRef(false)

  useEffect(() => {
    // Load particles.js script
    if (!scriptLoadedRef.current) {
      const script = document.createElement('script')
      script.src = '/particles.min.js'
      script.async = true
      script.onload = () => {
        scriptLoadedRef.current = true
        initParticles()
      }
      document.body.appendChild(script)

      return () => {
        if (script.parentNode) {
          document.body.removeChild(script)
        }
      }
    } else {
      initParticles()
    }
  }, [theme, resolvedTheme])

  const initParticles = () => {
    if (typeof window !== 'undefined' && window.particlesJS && particlesRef.current) {
      const currentTheme = resolvedTheme || theme
      const isDark = currentTheme === 'dark'

      // Clear existing particles
      const canvas = particlesRef.current.querySelector('canvas')
      if (canvas) {
        canvas.remove()
      }

      window.particlesJS('particles-js', {
        particles: {
          number: {
            value: 80,
            density: {
              enable: true,
              value_area: 800
            }
          },
          color: {
            value: isDark ? '#ffffff' : '#000000'
          },
          shape: {
            type: 'circle',
            stroke: {
              width: 0,
              color: '#000000'
            },
            polygon: {
              nb_sides: 5
            }
          },
          opacity: {
            value: isDark ? 0.6 : 0.5,
            random: true,
            anim: {
              enable: true,
              speed: 1,
              opacity_min: 0.2,
              sync: false
            }
          },
          size: {
            value: 4,
            random: true,
            anim: {
              enable: true,
              speed: 2,
              size_min: 1,
              sync: false
            }
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: isDark ? '#ffffff' : '#000000',
            opacity: isDark ? 0.3 : 0.25,
            width: 1.5
          },
          move: {
            enable: true,
            speed: 1.5,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false,
            attract: {
              enable: false,
              rotateX: 600,
              rotateY: 1200
            }
          }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: {
              enable: true,
              mode: 'grab'
            },
            onclick: {
              enable: true,
              mode: 'push'
            },
            resize: true
          },
          modes: {
            grab: {
              distance: 140,
              line_linked: {
                opacity: isDark ? 0.5 : 0.4
              }
            },
            bubble: {
              distance: 400,
              size: 40,
              duration: 2,
              opacity: 8,
              speed: 3
            },
            repulse: {
              distance: 200,
              duration: 0.4
            },
            push: {
              particles_nb: 4
            },
            remove: {
              particles_nb: 2
            }
          }
        },
        retina_detect: true
      })
    }
  }

  return (
    <div 
      id="particles-js" 
      ref={particlesRef}
      className="absolute inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: 0 }}
    />
  )
}
