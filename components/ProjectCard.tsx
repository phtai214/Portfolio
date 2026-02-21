"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Calendar, Users, Globe } from "lucide-react"
import { Project } from "@/lib/types"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import { useState } from "react"

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="h-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <Card className="overflow-hidden h-full flex flex-col relative border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 bg-card">
        {/* Spotlight Effect */}
        {isHovering && (
          <div
            className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--primary-rgb, 139, 92, 246), 0.15), transparent 40%)`,
            }}
          />
        )}

        {/* Image Container */}
        <div className="relative h-64 overflow-hidden bg-muted">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            unoptimized
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="flex-1 flex flex-col p-6 relative z-20">
          {/* Title */}
          <CardTitle className="text-2xl mb-3 line-clamp-1">
            {project.title}
          </CardTitle>
          
          {/* Description */}
          <CardDescription className="line-clamp-3 text-base leading-relaxed mb-6 flex-1">
            {project.description}
          </CardDescription>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.slice(0, 5).map((tech) => (
              <Badge 
                key={tech}
                variant="secondary" 
                className="bg-primary/15 hover:bg-primary/25 text-foreground border-0 px-3 py-1 text-xs font-medium transition-colors duration-200"
              >
                {tech}
              </Badge>
            ))}
            {project.tech.length > 5 && (
              <Badge 
                variant="secondary"
                className="bg-muted text-muted-foreground font-semibold px-3 py-1 text-xs"
              >
                +{project.tech.length - 5}
              </Badge>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            {/* View Details Button */}
            <Button 
              asChild 
              className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold uppercase text-xs tracking-wider h-11 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Link href={`/projects/${project.id}`} className="flex items-center justify-center gap-2">
                <Globe className="h-4 w-4" />
                {t.projects.viewDetails}
              </Link>
            </Button>
            
            {/* Source Button */}
            {project.github && (
              <Button 
                asChild 
                variant="outline" 
                className="border-2 border-border hover:border-primary hover:bg-primary/10 font-semibold uppercase text-xs tracking-wider h-11 px-6 transition-all duration-300"
              >
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                  title={t.projects.sourceCode}
                >
                  <Github className="h-4 w-4" />
                  SOURCE
                </a>
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
