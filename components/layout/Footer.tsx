"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail, Heart } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { useLanguage } from "@/lib/contexts/LanguageContext"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  const socialLinks = [
    {
      name: "GitHub",
      href: personalInfo.social.github,
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: personalInfo.social.linkedin,
      icon: Linkedin,
    },
    {
      name: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
  ]

  return (
    <footer className="bg-gray-900 dark:bg-black border-t border-gray-800">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4">
              Phước Tài
            </h3>
            <p className="text-sm text-gray-400">
              {t.footer.about}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t.footer.quickLinks}</h3>
            <div className="flex flex-col gap-2">
              {[
                { label: t.nav.home, href: '#home' },
                { label: t.nav.about, href: '#about' },
                { label: t.nav.projects, href: '#projects' },
                { label: t.nav.skills, href: '#skills' },
                { label: t.nav.contact, href: '#contact' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-gray-400 hover:text-primary transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">{t.footer.connect}</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-primary transition-colors duration-300"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  title={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} Phước Tài. {t.footer.rightsReserved}
            </p>
            <motion.p
              className="text-sm text-gray-400 flex items-center gap-2"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {t.footer.madeWith} <Heart className="h-4 w-4 text-red-500 fill-red-500" /> in HCMC
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  )
}
