"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { personalInfo, education } from "@/lib/data"
import { GraduationCap, MapPin, Mail, Phone } from "lucide-react"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import { motion } from "framer-motion"

export function About() {
  const { t } = useLanguage()
  
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-16">
            <h2 className="mb-4">{t.about.title}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.about.subtitle}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardContent className="pt-6">
                <h3 className="mb-4">{t.about.background}</h3>
                <p className="text-muted-foreground mb-6">
                  {personalInfo.bio}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{personalInfo.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                    <a href={`mailto:${personalInfo.email}`} className="text-sm hover:text-foreground transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{personalInfo.phone}</span>
                  </div>
                </div>

                {personalInfo.available && (
                  <Badge variant="secondary" className="mt-4">
                    {t.contact.availableForWork}
                  </Badge>
                )}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-6">
              <h3 className="mb-6">{t.about.education}</h3>
              {education.map((edu, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-3">
                      <GraduationCap className="h-5 w-5 text-primary mt-1" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{edu.degree}</h4>
                        <p className="text-sm text-muted-foreground">{edu.school}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-muted-foreground">{edu.duration}</p>
                      <Badge variant="outline">{t.about.gpa}: {edu.gpa}</Badge>
                    </div>
                    <div className="space-y-2">
                      {edu.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <p className="text-sm text-muted-foreground">{highlight}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
