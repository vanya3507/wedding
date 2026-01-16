"use client"

import { useEffect, useRef } from "react"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LocationSection() {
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
      <div className="max-w-2xl mx-auto">
        <div className="fade-in-section text-center mb-12">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <MapPin className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-4">Локация</h2>
        </div>

        <div className="scale-in bg-card rounded-3xl overflow-hidden shadow-lg border border-primary/10">
          {/* Фото места */}
          <div className="aspect-video relative">
            <img
              src="/beautiful-wedding-venue-restaurant-hall.jpg"
              alt="Место проведения свадьбы"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Информация о месте */}
          <div className="p-6 md:p-8 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground mb-2">Название места</h3>
            <p className="text-muted-foreground text-lg mb-6">ул. Примерная, д. 1, г. Москва</p>

            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8"
              onClick={() => window.open("https://maps.google.com", "_blank")}
            >
              <MapPin className="w-5 h-5 mr-2" />
              Открыть на карте
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
