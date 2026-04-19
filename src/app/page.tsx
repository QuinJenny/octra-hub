import { Hero } from "@/components/hero"
import { StatCard } from "@/components/stat-card"
import { ActionCard } from "@/components/action-card"
import { Activity, Shield, Cpu, Zap, Coins, Lock } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Mainnet Alpha Badge */}
      <div className="flex justify-center pt-8">
        <a 
          href="https://octra.org" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center space-x-3 rounded-full border border-primary/20 bg-primary/5 px-6 py-2 transition-all hover:border-primary/50 hover:bg-primary/10"
        >
          <div className="flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </div>
          <span className="text-sm font-bold tracking-tight text-white/90">Mainnet Alpha is Live</span>
          <Activity className="h-4 w-4 text-primary group-hover:animate-pulse" />
        </a>
      </div>

      <Hero />

      {/* Stats Section */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mx-auto max-w-2xl text-lg text-white/50 leading-relaxed">
            Octra is a privacy-focused FHE Layer-1 for encrypted compute in blockchain and AI applications. 
            Build, deploy, and scale confidential dApps on the world's first fully homomorphic encrypted network.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard 
            title="Mainnet Status" 
            value="Live" 
            icon={Activity} 
            description="Build axFH017/2026" 
          />
          <StatCard 
            title="Total Supply" 
            value="1,000,000,000" 
            icon={Coins} 
            description="$OCT tokens" 
          />
          <StatCard 
            title="Uniswap Auction" 
            value="10% Supply" 
            icon={Zap} 
            description="Live until April 20" 
          />
          <StatCard 
            title="Privacy Engine" 
            value="FHE v1" 
            icon={Shield} 
            description="Fully Homomorphic Encryption" 
          />
        </div>
      </section>

      {/* Featured Sections */}
      <section className="bg-white/5 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Explore the Octra Hub</h2>
            <p className="mt-4 text-white/50">Everything you need to know about the most advanced privacy blockchain.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <ActionCard 
              title="Octra Details"
              description="Deep dive into the technology, tokenomics, and use cases of the Octra FHE network."
              icon={Cpu}
              actionText="Learn More"
              actionHref="/octra-details"
            />
            <ActionCard 
              title="Octra NFTs"
              description="Discover the exclusive NFT collections powering future encrypted assets in the ecosystem."
              icon={Lock}
              actionText="View NFTs"
              actionHref="/nfts"
            />
            <ActionCard 
              title="Uniswap Activities"
              description="Participate in the CCA auction, bridge your tokens, and provide liquidity."
              icon={Zap}
              actionText="Go to Uniswap"
              actionHref="/uniswap"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
