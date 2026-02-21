import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { projects } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, Github, Calendar, Users, TrendingUp } from "lucide-react"

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }))
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.id === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container max-w-4xl">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/#projects">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>
        </Button>

        <div className="space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="mb-2">{project.title}</h1>
                <p className="text-lg text-muted-foreground mb-4">{project.role}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{project.date}</span>
              </div>
              {project.teamSize && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span className="text-sm">{project.teamSize}</span>
                </div>
              )}
              <Badge variant="outline">{project.category}</Badge>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.github && (
                <Button asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </Button>
              )}
              {project.liveDemo && (
                <Button asChild variant="outline">
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Image */}
          <Card className="overflow-hidden">
            <div className="relative h-96">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </Card>

          {/* Description */}
          <Card>
            <CardContent className="pt-6">
              <h2 className="mb-4">About this project</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
            </CardContent>
          </Card>

          {/* Features */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="mb-4">Key Features</h3>
              <ul className="space-y-3">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary mt-1 text-lg">•</span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Metrics */}
          {project.metrics && Object.keys(project.metrics).length > 0 && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <h3>Project Metrics</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.metrics.performance && (
                    <div className="p-4 rounded-lg bg-muted">
                      <p className="text-sm text-muted-foreground mb-1">Performance</p>
                      <p className="font-semibold">{project.metrics.performance}</p>
                    </div>
                  )}
                  {project.metrics.users && (
                    <div className="p-4 rounded-lg bg-muted">
                      <p className="text-sm text-muted-foreground mb-1">Impact</p>
                      <p className="font-semibold">{project.metrics.users}</p>
                    </div>
                  )}
                  {project.metrics.stability && (
                    <div className="p-4 rounded-lg bg-muted">
                      <p className="text-sm text-muted-foreground mb-1">Stability</p>
                      <p className="font-semibold">{project.metrics.stability}</p>
                    </div>
                  )}
                  {project.metrics.improvement && (
                    <div className="p-4 rounded-lg bg-muted">
                      <p className="text-sm text-muted-foreground mb-1">Improvement</p>
                      <p className="font-semibold">{project.metrics.improvement}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Technologies */}
          <Card>
            <CardContent className="pt-6">
              <h3 className="mb-4">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}
