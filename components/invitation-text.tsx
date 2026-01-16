"use client"

import { useEffect, useRef } from "react"
import { Heart } from "lucide-react"

export function InvitationText() {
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
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-3xl mx-auto text-center">
        <div className="fade-in-section">
          <Heart className="w-10 h-10 mx-auto mb-8 text-primary fill-primary/20" />
        </div>
        <p className="fade-in-section text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed font-light">
          Дорогие наши родные и друзья!
        </p>
        <p className="fade-in-section text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed font-light mt-6">
          Мы рады сообщить, что наступает один из самых важных дней в нашей жизни. В этот особенный момент мы хотим
          видеть рядом тех, кто дорог нашему сердцу.
        </p>
        <p className="fade-in-section text-xl md:text-2xl lg:text-3xl text-foreground leading-relaxed font-light mt-6">
          Приглашаем вас разделить с нами радость нашего союза и стать частью нашей истории любви.
        </p>
      </div>
    </section>
  )
}
