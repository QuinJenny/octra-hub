"use client"

import { Button } from "@/components/ui/button"
import { CountdownTimer } from "@/components/countdown-timer"

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
      {/* Background glow effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px] bg-secondary/10 rounded-full blur-[100px]" />
      </div>
      
      <div className="mb-12 relative">
        <div className="h-28 w-28 rounded-full bg-primary shadow-[0_0_60px_rgba(0,243,255,0.4)] animate-pulse" />
        <div className="absolute inset-0 h-28 w-28 rounded-full border border-primary/50 animate-ping" />
      </div>
      
      <h1 className="max-w-5xl text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl leading-none">
        Universal <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-gradient">Encrypted</span> Compute
      </h1>
      
      <p className="mt-8 max-w-2xl text-lg text-white/70 sm:text-xl leading-relaxed">
        Octra is the world's first FHE-powered Layer-1 blockchain, enabling private AI agents, confidential smart contracts, and secure applications.
      </p>

      <div className="mt-16 flex flex-col items-center space-y-10">
        <div className="flex flex-col items-center space-y-6">
          <div className="inline-flex flex-col items-center space-y-2">
            <div className="inline-flex items-center space-x-2 rounded-full border border-secondary/30 bg-secondary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary shadow-[0_0_15px_rgba(0,255,65,0.1)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span>Uniswap CCA Auction</span>
            </div>
            <div className="text-2xl font-black text-white sm:text-4xl tracking-tighter">
              AUCTION ENDS IN <span className="text-secondary underline decoration-secondary/30 underline-offset-8 decoration-4">2 DAYS</span> – APRIL 20, 2026
            </div>
            <div className="text-sm font-bold text-primary/80 uppercase tracking-[0.2em]">
              10% of total OCT supply available
            </div>
          </div>
          <CountdownTimer />
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          <Button size="xl" variant="neon" asChild className="min-w-[280px] h-20 text-2xl shadow-[0_0_40px_rgba(0,243,255,0.4)] hover:shadow-[0_0_60px_rgba(0,243,255,0.6)] border-2 uppercase font-black tracking-tighter transition-all duration-500 hover:scale-105">
            <a href="https://app.uniswap.org/explore/auctions/ethereum/0xb3079Ec6b82f22A1ABfDCA1A22659aB07Cdf2f0F" target="_blank" rel="noopener noreferrer">
              Buy OCT on Uniswap
            </a>
          </Button>
          <Button size="xl" variant="outline" asChild className="min-w-[240px] h-20 text-xl border-2 border-white/20 text-white hover:border-primary hover:text-primary transition-all duration-300">
            <a href="https://docs.octra.org" target="_blank" rel="noopener noreferrer">
              Read Documentation
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
