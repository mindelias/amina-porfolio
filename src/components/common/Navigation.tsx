'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Typography } from '../ui/Typography'
import { Button } from '../ui/CustomButton'

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQs', href: '#faqs' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/idea8-logo.svg"
              alt="IDEA8LAB"
              width={180}
              height={180}
                className="object-contain"
            />
             
          </Link>
          
          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <li key={index}>
                <a 
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  <Typography variant="nav-title">{item.label}</Typography>
                </a>
              </li>
            ))}
          </ul>
          
          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <button className="btn-primary px-6 py-3 rounded-full hidden md:block">
              <Typography variant="button">Book an intro call</Typography>
            </button>
            
            {/* Mobile Menu Toggle */}
            <Button
            variant='primary'
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </Button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-6 border-t border-border mt-4">
            <ul className="space-y-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    <Typography variant="body-medium">{item.label}</Typography>
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <button className="w-full btn-primary py-3 rounded-full">
                  <Typography variant="button">Book an intro call</Typography>
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

/**
 * NOTES FOR REPLACEMENT:
 * 
 * Logo Path:
 * - /images/logo-icon.svg
 * 
 * Place your logo in: public/images/
 * 
 * Logo Requirements:
 * - Format: SVG preferred (scalable)
 * - Size: 32x32px
 * - Transparent background
 * 
 * Features:
 * - Sticky navigation
 * - Backdrop blur effect
 * - Mobile hamburger menu
 * - Smooth scroll to sections
 * - Responsive design
 */