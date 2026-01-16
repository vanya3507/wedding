"use client"

import { useEffect, useRef } from "react"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RsvpSection() {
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
      <div className="max-w-2xl mx-auto text-center">
        <div className="fade-in-section mb-8">
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">
            Подтвердите присутствие
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Пожалуйста, заполните короткую форму, чтобы мы знали, что вы будете с нами в этот важный день
          </p>
        </div>

        <div className="scale-in">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-10 py-6 rounded-full shadow-lg shadow-primary/25 transition-all hover:scale-105"
            onClick={() => window.open("https://forms.google.com", "_blank")}
          >
            <Send className="w-5 h-5 mr-2" />
            Заполнить форму
          </Button>
        </div>

        <p className="fade-in-section text-sm text-muted-foreground mt-6">Просим ответить до 20 мая 2026</p>

        <div className="fade-in-section mt-12 pt-8 border-t border-primary/10">
          <p className="text-muted-foreground mb-3">По всем вопросам наш организатор</p>
          <p className="text-xl font-display font-semibold text-foreground mb-2">Яблокова Евгения</p>
          <a
            href="https://t.me/username"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
            @username
          </a>
        </div>
      </div>
    </section>
  )
}
