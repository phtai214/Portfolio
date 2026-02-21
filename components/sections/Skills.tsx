"use client"

import { motion } from "framer-motion"
import { ParticlesBackground } from "@/components/ParticlesBackground"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import Image from "next/image"

interface SkillRowProps {
  title: string
  skills: Array<{ name: string; icon: string }>
  index: number
}

function SkillRow({ title, skills, index }: SkillRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="mb-12 last:mb-0"
    >
      {/* Title */}
      <motion.h3 
        className="text-sm font-bold tracking-wider text-foreground/80 mb-6 uppercase"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15 + 0.2 }}
      >
        {title}
      </motion.h3>
      
      {/* Skills Row */}
      <div className="flex flex-wrap gap-8">
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ 
              duration: 0.4, 
              delay: index * 0.15 + idx * 0.08,
              type: "spring",
              stiffness: 200
            }}
            whileHover={{ 
              scale: 1.15, 
              y: -8,
              transition: { duration: 0.2 }
            }}
            className="group relative"
          >
            <div className="flex flex-col items-center gap-3 cursor-pointer">
              {/* Icon Container */}
              <div className="relative w-16 h-16 transition-all duration-300 bg-background/80 backdrop-blur-sm rounded-xl p-2 border border-border/50">
                <Image
                  src={`https://skillicons.dev/icons?i=${skill.icon}`}
                  alt={skill.name}
                  width={64}
                  height={64}
                  className="rounded-lg"
                  unoptimized
                />
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-primary/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
              
              {/* Skill Name */}
              <span className="text-xs font-medium text-center text-foreground group-hover:text-primary transition-colors duration-300 max-w-[80px]">
                {skill.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export function Skills() {
  const { t } = useLanguage()

  const skillCategories = [
    {
      title: 'FRONTEND',
      skills: [
        { name: 'JavaScript', icon: 'js' },
        { name: 'React', icon: 'react' },
        { name: 'Tailwind CSS', icon: 'tailwind' },
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'css' },
        { name: 'Bootstrap', icon: 'bootstrap' },
        { name: 'Flutter', icon: 'flutter' },
        { name: 'Python', icon: 'py' },
      ]
    },
    {
      title: 'BACKEND',
      skills: [
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Next.js', icon: 'nextjs' },
        { name: 'ASP.NET Core', icon: 'dotnet' },
        { name: 'C#', icon: 'cs' },
        { name: 'Dart', icon: 'dart' },
      ]
    },
    {
      title: 'DATABASE',
      skills: [
        { name: 'MySQL', icon: 'mysql' },
        { name: 'SQL Server', icon: 'azure' },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'Firebase', icon: 'firebase' },
      ]
    },
    {
      title: 'TOOLS',
      skills: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Postman', icon: 'postman' },
        { name: 'Docker', icon: 'docker' },
      ]
    }
  ]

  return (
    <section id="skills" className="section relative overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Particles Background */}
      <div className="absolute inset-0 -z-10">
        <ParticlesBackground />
      </div>
      
      {/* Subtle Background Gradients */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/3 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {t.skills.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            {t.skills.subtitle}
          </motion.p>
        </div>

        {/* Skills Rows */}
        <div className="space-y-12">
          {skillCategories.map((category, index) => (
            <SkillRow
              key={category.title}
              title={category.title}
              skills={category.skills}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
