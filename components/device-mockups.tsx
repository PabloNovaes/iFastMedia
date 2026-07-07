"use client"

import { Heart, MessageCircle, Send, Search, TrendingUp, Bookmark } from "lucide-react"

export function BrowserFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl overflow-hidden border border-white/10 bg-[#0c0c11] ${className}`}>
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/8 bg-white/[0.03]">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
        <div className="flex-1 flex justify-center">
          <span className="h-3.5 w-28 rounded-full bg-white/8" />
        </div>
      </div>
      {children}
    </div>
  )
}

export function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-[1.75rem] overflow-hidden border-4 border-[#0c0c11] bg-[#0c0c11] ${className}`}>
      <div className="flex items-center justify-center py-1.5 bg-[#0c0c11]">
        <span className="w-10 h-1 rounded-full bg-white/15" />
      </div>
      {children}
    </div>
  )
}

export function SiteMockup({ className = "" }: { className?: string }) {
  return (
    <BrowserFrame className={className}>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-md bg-gradient-to-br from-primary to-primary/50" />
            <span className="h-2 w-14 rounded-full bg-white/20" />
          </div>
          <div className="flex gap-2">
            <span className="h-2 w-8 rounded-full bg-white/10" />
            <span className="h-2 w-8 rounded-full bg-white/10" />
            <span className="h-2 w-8 rounded-full bg-white/10" />
          </div>
        </div>
        <div className="relative rounded-lg overflow-hidden h-20 bg-gradient-to-br from-primary/25 via-neutral-900 to-neutral-950 border border-white/8">
          <div className="absolute inset-0 flex flex-col justify-center gap-1.5 pl-3">
            <div className="h-2.5 w-2/3 rounded-full bg-white/40" />
            <div className="h-2 w-1/3 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="h-2 w-full rounded-full bg-white/8" />
        <div className="h-2 w-4/5 rounded-full bg-white/8" />
        <div className="flex items-center gap-2 pt-1">
          <span className="h-6 w-20 rounded-full bg-primary shadow-[0_0_12px_rgba(0,0,0,0.3)]" />
          <span className="h-6 w-16 rounded-full border border-white/15" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-12 rounded-lg bg-white/8 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-white/15" />
          </div>
          <div className="h-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-primary/40" />
          </div>
          <div className="h-12 rounded-lg bg-white/8 flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-white/15" />
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function SocialMockup({ className = "" }: { className?: string }) {
  return (
    <PhoneFrame className={className}>
      <div className="bg-[#111116] p-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-primary via-primary/70 to-primary/30 ring-2 ring-[#111116]" />
            <span className="h-2 w-16 rounded-full bg-white/25" />
          </div>
          <div className="w-1 h-1 rounded-full bg-white/30" />
        </div>
        <div className="relative aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-primary/30 via-neutral-900 to-black border border-white/8">
          <div className="absolute bottom-2 left-2 right-2 h-2 rounded-full bg-black/40 backdrop-blur-sm" />
        </div>
        <div className="flex items-center justify-between text-white/40">
          <div className="flex items-center gap-3">
            <Heart className="w-4 h-4" />
            <MessageCircle className="w-4 h-4" />
            <Send className="w-4 h-4" />
          </div>
          <Bookmark className="w-4 h-4" />
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-20 rounded-full bg-white/20" />
          <div className="h-2 w-28 rounded-full bg-white/10" />
        </div>
      </div>
    </PhoneFrame>
  )
}

export function AdsMockup({ className = "" }: { className?: string }) {
  const bars = [40, 65, 45, 80, 55, 90, 70]
  return (
    <BrowserFrame className={className}>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="h-2 w-24 rounded-full bg-white/20" />
          <div className="flex items-center gap-1 text-primary">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="text-[10px] font-semibold">+18%</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-white/5 border border-white/8 p-2">
            <div className="text-sm font-bold text-white">2.4k</div>
            <div className="text-[9px] text-white/35 uppercase tracking-wide">Click</div>
          </div>
          <div className="rounded-lg bg-primary/10 border border-primary/25 p-2">
            <div className="text-sm font-bold text-primary">98k</div>
            <div className="text-[9px] text-white/35 uppercase tracking-wide">Impression</div>
          </div>
          <div className="rounded-lg bg-white/5 border border-white/8 p-2">
            <div className="text-sm font-bold text-white">3.2%</div>
            <div className="text-[9px] text-white/35 uppercase tracking-wide">CTR</div>
          </div>
        </div>
        <div className="flex items-end gap-1.5 h-16 pt-1">
          {bars.map((h, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t-sm ${i === bars.length - 2 ? "bg-primary" : "bg-primary/40"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

export function SearchMockup({ className = "" }: { className?: string }) {
  return (
    <BrowserFrame className={className}>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
          <Search className="w-3.5 h-3.5 text-white/35" />
          <span className="h-2 w-32 rounded-full bg-white/15" />
        </div>
        <div className="space-y-3 pt-2">
          <div className="rounded-lg border border-primary/30 bg-black/40 p-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-24 rounded-full bg-primary/70" />
              <span className="text-[8px] uppercase tracking-wide text-primary border border-primary/40 rounded-full px-1.5 py-0.5">Tu</span>
            </div>
            <div className="h-2 w-40 rounded-full bg-white/15" />
          </div>
          <div className="space-y-1.5 opacity-40">
            <div className="h-2 w-20 rounded-full bg-white/15" />
            <div className="h-2 w-36 rounded-full bg-white/10" />
          </div>
          <div className="space-y-1.5 opacity-25">
            <div className="h-2 w-24 rounded-full bg-white/15" />
            <div className="h-2 w-32 rounded-full bg-white/10" />
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}
