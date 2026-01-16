"use client"

import { useEffect, useRef } from "react"
import { Heart, ChevronLeft, ChevronRight } from "lucide-react"

export function CalendarSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const weddingDate = 6
  const daysInJune = 30
  const firstDayOfJune2026 = 0 // Понедельник = 0 для нашей сетки (Пн-Вс)

  const weekDays = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"]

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

  // Генерация дней календаря
  const calendarDays = []
  // Пустые ячейки до первого дня месяца
  for (let i = 0; i < firstDayOfJune2026; i++) {
    calendarDays.push(null)
  }
  // Дни месяца
  for (let i = 1; i <= daysInJune; i++) {
    calendarDays.push(i)
  }

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-secondary/30">
      <div className="max-w-md mx-auto">
        <div className="fade-in-section bg-card rounded-3xl p-6 md:p-8 shadow-lg border border-primary/10">
          {/* Заголовок календаря */}
          <div className="flex items-center justify-between mb-6">
            <ChevronLeft className="w-6 h-6 text-muted-foreground/30" />
            <h3 className="text-2xl md:text-3xl font-display font-semibold text-foreground">Июнь 2026</h3>
            <ChevronRight className="w-6 h-6 text-muted-foreground/30" />
          </div>

          {/* Дни недели */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {weekDays.map((day, index) => (
              <div
                key={day}
                className={`text-center text-sm font-medium py-2 ${
                  index === 5 || index === 6 ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Дни месяца */}
          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => {
              const dayOfWeek = day ? (firstDayOfJune2026 + day - 1) % 7 : -1
              const isWeekend = dayOfWeek === 5 || dayOfWeek === 6

              return (
                <div
                  key={index}
                  className={`aspect-square flex items-center justify-center relative ${
                    day === null ? "" : isWeekend ? "text-primary/70" : "text-foreground"
                  }`}
                >
                  {day === weddingDate ? (
                    <div className="relative">
                      <Heart className="w-10 h-10 md:w-12 md:h-12 text-primary fill-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                      <span className="relative z-10 text-white font-semibold text-lg">{day}</span>
                    </div>
                  ) : (
                    <span className={day ? "text-lg" : ""}>{day}</span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Дата под календарём */}
        <div className="scale-in flex items-center justify-center gap-3 mt-8">
          <Heart className="w-5 h-5 text-primary fill-primary" />
          <span className="text-2xl md:text-3xl font-display font-semibold text-foreground">06.06.2026</span>
          <Heart className="w-5 h-5 text-primary fill-primary" />
        </div>
      </div>
    </section>
  )
}
