"use client"

export function InvitedBanner() {
  return (
    <div className="bg-primary-dark py-4 overflow-hidden rotate-[-2deg] -my-4 relative z-10">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="text-white text-xl md:text-2xl font-semibold mx-8 uppercase tracking-widest">
            Вы приглашены ✦
          </span>
        ))}
      </div>
    </div>
  )
}
