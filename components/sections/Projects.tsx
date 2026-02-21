"use client"

import { ProjectCard } from "@/components/ProjectCard"
import { projects } from "@/lib/data"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import { motion } from "framer-motion"

export function Projects() {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = [t.common.all, ...Array.from(new Set(projects.map((p) => p.category)))]

  const filteredProjects =
    activeCategory === t.common.all
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="section bg-muted/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <h2 className="mb-4">{t.projects.title}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.projects.subtitle}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
