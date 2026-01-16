"use client"

import { useEffect, useRef } from "react"
import { Sparkles } from "lucide-react"

export function DressCode() {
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
    <section ref={sectionRef} className="py-20 md:py-32 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="fade-in-section text-center mb-12">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <Sparkles className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">Дресс-код</h2>
        </div>

        <div className="scale-in bg-card border border-primary/10 rounded-2xl p-8 md:p-12 text-center shadow-lg shadow-primary/5">
          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-6">У нас нет строгого дресс-кода.</p>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Главное — чтобы <span className="text-primary font-medium">вам было удобно</span> и вы чувствовали себя
            комфортно на нашем празднике.
          </p>

          <div className="mt-8 pt-8 border-t border-primary/10">
            <p className="text-muted-foreground">Приходите такими, какие вы есть — красивыми и счастливыми!</p>
          </div>
        </div>
      </div>
    </section>
  )
}
