"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import Image from "next/image"

const techStack = [
  { icon: "react", name: "React", delay: 0 },
  { icon: "ts", name: "TypeScript", delay: 0.1 },
  { icon: "nodejs", name: "Node.js", delay: 0.2 },
  { icon: "dotnet", name: ".NET Core", delay: 0.3 },
  { icon: "flutter", name: "Flutter", delay: 0.4 },
  { icon: "mysql", name: "MySQL", delay: 0.5 },
  { icon: "firebase", name: "Firebase", delay: 0.6 },
  { icon: "git", name: "Git", delay: 0.7 },
]

export function Hero() {
  const { t } = useLanguage()
  
  const scrollToNext = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Gradient Blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            {/* Welcome Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Badge variant="secondary" className="px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 mr-2 text-yellow-500" />
                {t.hero.welcome}
              </Badge>
            </motion.div>

            {/* Name with Gradient */}
            <motion.h1
              className="mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
            >
              {personalInfo.name}
            </motion.h1>
            
            {/* Title */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                {t.hero.title}
              </h2>
              <div className="h-1 w-24 mx-auto bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
            </motion.div>

            {/* Bio/Tagline */}
            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {t.hero.bio}
            </motion.p>
          </div>

          {/* Tech Stack Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-16"
          >
            <motion.p 
              className="text-sm text-muted-foreground mb-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {t.hero.techStack}
            </motion.p>
            <div className="flex flex-wrap gap-4 justify-center max-w-2xl mx-auto">
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.9 + tech.delay,
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                  }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 5,
                    y: -8,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative"
                  title={tech.name}
                >
                  <div className="w-16 h-16 rounded-xl bg-background border-2 border-border hover:border-primary flex items-center justify-center p-2 shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300">
                    <Image
                      src={`https://skillicons.dev/icons?i=${tech.icon}`}
                      alt={tech.name}
                      width={48}
                      height={48}
                      className="rounded-lg"
                      unoptimized
                    />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                      {tech.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                asChild 
                className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <a href="#contact">
                  {t.hero.getInTouch}
                  <Sparkles className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" asChild className="border-2">
                <a href="#projects">{t.hero.viewProjects}</a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" asChild className="border-2">
                <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
                  {t.hero.downloadCV}
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex gap-6 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
          >
            {[
              { href: personalInfo.social.github, Icon: Github, label: "GitHub" },
              { href: personalInfo.social.linkedin, Icon: Linkedin, label: "LinkedIn" },
              { href: `mailto:${personalInfo.email}`, Icon: Mail, label: "Email" },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.label !== "Email" ? "_blank" : undefined}
                rel={social.label !== "Email" ? "noopener noreferrer" : undefined}
                className="w-12 h-12 rounded-full bg-muted/50 hover:bg-primary flex items-center justify-center text-muted-foreground hover:text-white transition-all duration-300 group"
                whileHover={{ scale: 1.15, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.1 }}
                title={social.label}
              >
                <social.Icon className="h-5 w-5" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
