"use client"

import { useEffect, useRef } from "react"

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-in-section, .scale-in")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col">
      <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
        {/* Background Image - placeholder */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/romantic-couple-wedding-photo-soft-pink-sunset.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-white/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <h2 className="scale-in text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-display font-semibold text-foreground">
            Ваня <span className="text-primary">&</span> Алёна
          </h2>
        </div>
      </div>
    </section>
  )
}
