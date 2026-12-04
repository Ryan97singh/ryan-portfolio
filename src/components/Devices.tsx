import type { ReactNode } from 'react'

/** A laptop frame. Children render inside the 16:10 screen. */
export function Laptop({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative rounded-[14px] border border-white/15 bg-[#0c0c14] p-[2.2%] shadow-[0_30px_80px_-20px_rgba(139,92,246,0.45)]">
        <div className="absolute left-1/2 top-[0.9%] h-[1.2%] w-[1.2%] -translate-x-1/2 rounded-full bg-white/20" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-white">{children}</div>
      </div>
      <div className="relative mx-auto h-[10px] w-[112%] -translate-x-[5.4%] rounded-b-[14px] bg-gradient-to-b from-[#2a2a38] to-[#14141c] sm:h-[14px]">
        <div className="mx-auto h-[45%] w-[16%] rounded-b-md bg-[#0b0b12]" />
      </div>
    </div>
  )
}

/** A phone frame. Children render inside a 9:19.5 screen. */
export function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[18%/8.5%] border border-white/20 bg-[#0c0c14] p-[4.5%] shadow-[0_30px_60px_-15px_rgba(34,211,238,0.45)] ${className}`}>
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[14%/6.5%] bg-white">
        <div className="absolute left-1/2 top-[1.6%] z-20 h-[3%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  )
}
