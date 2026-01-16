"use client"

import { useState, useEffect, useRef } from "react"
import { Heart } from "lucide-react"

export function IntroAnimation() {
  const [showText, setShowText] = useState(false)
  const [hideTrail, setHideTrail] = useState(false)
  const maskPathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const maskPath = maskPathRef.current
    if (!maskPath) return

    // Получаем длину пути
    const length = maskPath.getTotalLength()

    // Скрываем маску полностью
    maskPath.style.strokeDasharray = `${length}`
    maskPath.style.strokeDashoffset = `${length}`

    // Рисуем маску за самолётиком
    requestAnimationFrame(() => {
      maskPath.style.transition = "stroke-dashoffset 5s linear"
      maskPath.style.strokeDashoffset = "0"
    })

    // Скрываем шлейф через 5 секунд
    const hideTimer = setTimeout(() => {
      setHideTrail(true)
    }, 5000)

    // Показываем текст через 5.5 секунд
    const textTimer = setTimeout(() => {
      setShowText(true)
    }, 5500)

    return () => {
      clearTimeout(hideTimer)
      clearTimeout(textTimer)
    }
  }, [])

  // Путь: влетает слева, рисует сердце в центре, улетает вправо
  const flightPath =
    "M -50 300 C 100 300 200 450 350 450 C 350 450 500 350 500 250 C 500 150 400 100 350 180 C 300 100 200 150 200 250 C 200 350 350 450 350 450 C 500 450 600 300 750 300 C 900 300 1050 300 1250 300"

  return (
    <section className="min-h-screen bg-primary/10 flex items-center justify-center relative overflow-hidden">
      {/* Анимация самолётика */}
      {!showText && (
        <div className="absolute inset-0">
          <svg viewBox="0 0 1200 600" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              {/* Маска для раскрытия пунктира */}
              <mask id="reveal-mask">
                <path
                  ref={maskPathRef}
                  d={flightPath}
                  fill="none"
                  stroke="white"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </mask>
            </defs>

            {/* Видимый пунктир */}
            <path
              d={flightPath}
              fill="none"
              className="stroke-primary/60"
              strokeWidth="2"
              strokeDasharray="10 10"
              strokeLinecap="round"
              mask="url(#reveal-mask)"
              style={{
                opacity: hideTrail ? 0 : 1,
                transition: "opacity 1s ease",
              }}
            />

            {/* Бумажный самолётик */}
            <g
              className="plane-animation"
              style={{
                offsetPath: `path("${flightPath}")`,
                offsetRotate: "auto",
              }}
            >
              <path d="M-15,-10 L15,0 L-15,10 L-10,0 Z" className="fill-primary/80" />
            </g>
          </svg>
        </div>
      )}

      {/* Текст появляется после анимации */}
      {showText && (
        <div className="text-center px-4 animate-fade-in">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-semibold text-foreground leading-tight mb-8">
            Приглашаем вас
            <br />
            на нашу свадьбу
          </h1>
          <Heart className="w-12 h-12 md:w-16 md:h-16 text-primary fill-primary mx-auto animate-pulse" />
        </div>
      )}
    </section>
  )
}
