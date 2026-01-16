"use client"

import { useEffect, useRef } from "react"
import { Heart } from "lucide-react"

export function Wishes() {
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

    const elements = sectionRef.current?.querySelectorAll(".fade-in-section")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-secondary/30">
      <div className="max-w-2xl mx-auto">
        <div className="fade-in-section text-center mb-12">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <Heart className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">Пожелания</h2>
        </div>

        <div className="fade-in-section bg-card border border-primary/10 rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="text-center text-lg md:text-xl text-foreground leading-relaxed space-y-4">
            <p>Мы очень ценим ваше присутствие на нашем празднике.</p>

            <p>Просим воздержаться от цветов — они быстро вянут.</p>

            <p>Вместо этого будем рады пополнению нашего домашнего бара.</p>

            <p>Ваш алкоголь станет основой для вкусных коктейлей,</p>

            <p>которые мы будем делать и пить вместе,</p>

            <p>вспоминая этот чудесный день.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
