import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, Image as ImageIcon, Sparkles, ShieldCheck } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Octra NFTs - Private & Confidential Digital Assets",
  description: "Explore Octra's ecosystem NFTs and future encrypted assets for the community.",
}

const nfts = [
  {
    id: 1,
    name: "Octra Genesis #001",
    description: "Exclusive Genesis NFT for early Octra Hub community members.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop",
    status: "Coming Soon"
  },
  {
    id: 2,
    name: "Encrypted Node Key",
    description: "Utility NFT representing ownership of an Octra validator node.",
    image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=2832&auto=format&fit=crop",
    status: "Auction Active"
  },
  {
    id: 3,
    name: "FHE Pioneer Pass",
    description: "Governance-focused NFT for participating in the Octra FHE DAO.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2874&auto=format&fit=crop",
    status: "Minting April 20"
  },
  {
    id: 4,
    name: "Privacy Shield v1",
    description: "Collectible NFT with future onchain utility in private dApps.",
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2940&auto=format&fit=crop",
    status: "Coming Soon"
  }
]

export default function NFTs() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-7xl">
          Octra <span className="text-secondary shadow-[0_0_30px_#00ff41]">NFTs</span>
        </h1>
        <p className="mt-6 text-base sm:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed px-4">
          The first standard for truly private NFTs. Only the owner can view encrypted traits, media, and metadata powered by Octra FHE.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 px-4">
          <div className="flex items-center space-x-2 rounded-full border border-secondary/20 bg-secondary/5 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-sm text-secondary shadow-[0_0_15px_rgba(0,255,65,0.05)]">
            <ShieldCheck className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="font-medium">FHE-Powered Metadata</span>
          </div>
          <div className="flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 sm:px-4 sm:py-2 text-[10px] sm:text-sm text-primary shadow-[0_0_15px_rgba(0,243,255,0.05)]">
            <Lock className="h-3 w-3 sm:h-4 sm:w-4" />
            <span className="font-medium">Confidential Ownership</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {nfts.map((nft) => (
          <Card key={nft.id} className="group relative flex flex-col overflow-hidden border-white/5 bg-navy-950/50 hover:border-secondary/50 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-[0_20px_40px_rgba(0,255,65,0.1)]">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img 
                src={nft.image} 
                alt={nft.name} 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent opacity-80" />
              
              {/* Futuristic overlay */}
              <div className="absolute inset-0 border-[1px] border-white/5 group-hover:border-secondary/20 transition-colors" />
              <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-secondary shadow-[0_0_10px_#00ff41] animate-pulse" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <div className="inline-flex items-center rounded-lg bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-bold text-secondary border border-secondary/30 shadow-[0_0_10px_rgba(0,255,65,0.2)]">
                  {nft.status}
                </div>
              </div>
            </div>
            <CardHeader className="p-6">
              <CardTitle className="text-xl font-bold group-hover:text-secondary transition-colors">{nft.name}</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 flex-grow">
              <p className="text-sm text-white/50 leading-relaxed">{nft.description}</p>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button variant="outline" className="w-full border-white/10 text-white/70 hover:border-secondary hover:text-secondary hover:bg-secondary/5 transition-all duration-300" disabled>
                Details Locked
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-32 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 border border-white/10 p-12 lg:p-20 text-center relative overflow-hidden group">
        <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,243,255,0.05)_0,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        <Sparkles className="mx-auto h-16 w-16 text-primary mb-8 animate-pulse shadow-[0_0_30px_rgba(0,243,255,0.3)]" />
        <h2 className="text-4xl font-bold text-white mb-6 uppercase tracking-tight">Early Access & Future Drops</h2>
        <p className="mt-4 text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
          While dedicated Octra NFT collections are coming soon, you can secure early exposure to the Octra ecosystem by participating in the <span className="text-primary font-bold">$OCT token auction</span> on Uniswap.
        </p>
        <p className="mt-6 text-lg text-white/50 max-w-2xl mx-auto italic">
          Bidding is live and ends April 20, 2026 (very soon!).<br />
          Bid with ETH → Receive wOCT → Bridge to Octra mainnet.
        </p>

        <div className="mt-12">
          <Button variant="neon" size="xl" className="min-w-[280px] text-xl h-16 shadow-[0_0_30px_rgba(0,243,255,0.3)] hover:shadow-[0_0_50px_rgba(0,243,255,0.5)] border-2 uppercase tracking-tighter" asChild>
            <a href="https://app.uniswap.org/explore/auctions/ethereum/0xb3079Ec6b82f22A1ABfDCA1A22659aB07Cdf2f0F" target="_blank" rel="noopener noreferrer">
              Participate in OCT Auction
            </a>
          </Button>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-secondary">
            Octra NFT Ecosystem • Coming Soon • Early supporters via token auction get priority access to future drops.
          </p>
        </div>
      </div>
    </div>
  )
}
