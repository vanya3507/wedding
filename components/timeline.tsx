"use client"

import { useEffect, useRef, useState } from "react"
import { Clock } from "lucide-react"

const events = [
  { time: "15:30", title: "Сбор гостей" },
  { time: "16:00", title: "Церемония" },
  { time: "17:00", title: "Банкет" },
]

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animationStarted, setAnimationStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            if (entry.target.classList.contains("timeline-container")) {
              setAnimationStarted(true)
            }
          }
        })
      },
      { threshold: 0.2 },
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-in-section, .timeline-container")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 bg-secondary/30 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="fade-in-section text-center mb-16">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto">
            <Clock className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-foreground">Тайминг</h2>
        </div>

        <div className="timeline-container relative">
          <svg
            viewBox="0 0 400 500"
            className="absolute left-1/2 -translate-x-1/2 w-full max-w-[400px] h-[500px] pointer-events-none z-10"
            style={{ top: "-30px" }}
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Пунктирный путь змейкой */}
            <path
              d="M200,20 
                 Q80,60 80,100
                 Q80,140 200,160
                 Q320,180 320,220
                 Q320,260 200,280
                 Q80,300 80,340
                 Q80,380 200,400
                 L200,480"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="10 8"
              strokeLinecap="round"
              className={`text-primary/50 ${animationStarted ? "trail-path" : "opacity-0"}`}
            />

            {/* Бумажный самолётик */}
            {animationStarted && (
              <g
                className="plane-timeline"
                style={{
                  offsetPath: `path('M200,20 Q80,60 80,100 Q80,140 200,160 Q320,180 320,220 Q320,260 200,280 Q80,300 80,340 Q80,380 200,400 L200,480')`,
                }}
              >
                <polygon points="0,-8 20,0 0,8 4,0" fill="currentColor" className="text-primary" />
              </g>
            )}
          </svg>

          <div className="relative z-20 flex flex-col gap-20 py-8">
            {events.map((event, index) => (
              <div key={index} className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"} px-4 md:px-8`}>
                <div
                  className={`cloud-shape px-8 py-6 max-w-[240px] text-center transition-all duration-700 ${
                    animationStarted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${(index + 1) * 700}ms` }}
                >
                  <span className="block text-3xl md:text-4xl font-mono text-primary mb-2">{event.time}</span>
                  <span className="text-lg md:text-xl text-foreground font-medium">{event.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
