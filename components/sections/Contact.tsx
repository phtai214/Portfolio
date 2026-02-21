"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Phone, Send } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { useLanguage } from "@/lib/contexts/LanguageContext"
import { motion } from "framer-motion"
import Image from "next/image"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const { t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      toast({
        title: t.contact.messageSuccess,
        description: t.contact.messageSuccessDesc,
      })
      ;(e.target as HTMLFormElement).reset()
    }, 1500)
  }

  const socialLinks = [
    { 
      name: 'GitHub', 
      href: personalInfo.social.github, 
      icon: 'https://cdn.simpleicons.org/github/white',
    },
    { 
      name: 'LinkedIn', 
      href: personalInfo.social.linkedin, 
      icon: 'https://cdn.simpleicons.org/linkedin/0A66C2',
    },
    { 
      name: 'Facebook', 
      href: 'https://facebook.com', 
      icon: 'https://cdn.simpleicons.org/facebook/0866FF',
    },
    { 
      name: 'Threads', 
      href: 'https://threads.net', 
      icon: 'https://cdn.simpleicons.org/threads/white',
    },
  ]

  return (
    <section id="contact" className="section relative overflow-hidden bg-gradient-to-b from-background via-muted/20 to-background">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              {t.contact.title}
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Send Message Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 bg-card/50 backdrop-blur border-2 border-border hover:border-primary/50 transition-colors duration-500">
              <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                <Send className="h-6 w-6 text-primary" />
                {t.contact.sendMessage}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                {t.contact.formDescription}
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                    <span className="text-primary">✦</span> {t.contact.name}
                  </label>
                  <Input 
                    id="name" 
                    name="name" 
                    placeholder={t.contact.namePlaceholder}
                    className="bg-background/50 border-border focus:border-primary h-12 transition-colors"
                    required 
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                    <span className="text-primary">✦</span> {t.contact.email}
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.contact.emailPlaceholder}
                    className="bg-background/50 border-border focus:border-primary h-12 transition-colors"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium flex items-center gap-2 text-muted-foreground uppercase tracking-wider">
                    <span className="text-primary">✦</span> {t.contact.message}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder={t.contact.messagePlaceholder}
                    rows={6}
                    className="bg-background/50 border-border focus:border-primary resize-none transition-colors"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-12 bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white font-semibold uppercase tracking-wider text-sm shadow-lg hover:shadow-xl transition-all duration-300"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin">⏳</span>
                      {t.contact.sending}
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      {t.contact.send}
                      <Send className="h-4 w-4" />
                    </span>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Direct Contact & Social */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Direct Contact */}
            <Card className="p-8 bg-card/50 backdrop-blur border-2 border-border hover:border-secondary/50 transition-colors duration-500">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-primary">📧</span> Direct Contact
              </h3>
              
              <div className="space-y-6">
                {/* Email */}
                <motion.div 
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">EMAIL</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-foreground hover:text-primary transition-colors font-medium"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.div 
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <Phone className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">PHONE</p>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-foreground hover:text-secondary transition-colors font-medium"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div 
                  className="flex items-start gap-4 group"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">LOCATION</p>
                    <p className="text-foreground font-medium">{personalInfo.location}</p>
                  </div>
                </motion.div>
              </div>
            </Card>

            {/* Social Presence */}
            <Card className="p-8 bg-card/50 backdrop-blur border-2 border-border hover:border-accent/50 transition-colors duration-500">
              <h3 className="text-2xl font-bold mb-6">Social Presence</h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 rounded-lg bg-muted/50 hover:bg-primary/10 flex items-center justify-center transition-all duration-300 border-2 border-transparent hover:border-primary/50 group"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    title={social.name}
                  >
                    <div className="relative w-8 h-8">
                      <Image
                        src={social.icon}
                        alt={social.name}
                        width={32}
                        height={32}
                        className="group-hover:scale-110 transition-transform duration-300"
                        unoptimized
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
