// components/sections/ProjectsSection.tsx
'use client'

import Image from 'next/image'
import { Typography } from '../ui/Typography'

const projects = [
  {
    title: 'From idea to industry-ready: The travel platform trusted by banks and airlines',
    tags: ['Travel', 'Mobile/Web', 'Widget'],
    imageSrc: '/images/projects/karibu-app.svg',
    bgColor: 'bg-gray-100',
  },
  {
    title: 'Building a secure global payment platform for enterprise-scale transactions',
    tags: ['Fintech', 'Web app', 'Global payments'],
    imageSrc: '/images/projects/payment-platform.svg',
    bgColor: 'bg-gray-100',
  },
]

export function ProjectsSection() {
  return (
    <section className="py-12 md:py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <Typography variant="title-2" as="h2" className="mb-4">
            Our recent projects
          </Typography>
          <Typography variant="subtitle" className="text-muted-foreground max-w-2xl">
            Dive into our diverse collection of innovative projects, where creativity meets cutting-edge technology to solve real-world challenges.
          </Typography>
        </div>
        
        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
        
        {/* View More Button */}
        <div className="text-center">
          <button className="btn-secondary px-8 py-4 rounded-full border-2 border-primary text-primary hover:bg-primary/5">
            <Typography variant="button">View more work</Typography>
          </button>
        </div>
      </div>
    </section>
  )
}

/**
 * Project Card Component
 */
interface ProjectCardProps {
  title: string
  tags: string[]
  imageSrc: string
  bgColor: string
}

function ProjectCard({ title, tags, imageSrc, bgColor }: ProjectCardProps) {
  return (
    <div className={`rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all group ${bgColor}`} id="projects">
      {/* Image Container */}
      <div className="relative h-[400px] overflow-hidden">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      
      {/* Content */}
      <div className="p-8">
        <Typography variant="title-3" className="mb-4 leading-snug">
          {title}
        </Typography>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-border rounded-full"
            >
              <Typography variant="body" className="font-semibold">
                {tag}
              </Typography>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/**
 * NOTES FOR REPLACEMENT:
 * 
 * Project Image Paths:
 * 1. /images/projects/karibu-app.jpg
 * 2. /images/projects/payment-platform.jpg
 * 
 * Place your images in: public/images/projects/
 * 
 * Image Requirements:
 * - Format: JPG or WebP
 * - Size: 800x800px (square)
 * - Max file size: <500KB
 */