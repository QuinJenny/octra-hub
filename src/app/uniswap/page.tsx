import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, ArrowRightLeft, Info, HelpCircle, ShieldAlert, Clock, Activity } from "lucide-react"
import { CountdownTimer } from "@/components/countdown-timer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Buy OCT on Uniswap CCA Auction - Ends April 20, 2026",
  description: "Participate in the Octra CCA auction on Uniswap, bridge tokens, and explore onchain activities.",
}

export default function UniswapPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Onchain <span className="text-primary shadow-[0_0_20px_#00f3ff]">Activities</span>
        </h1>
        <p className="mt-4 text-xl text-white/60">
          Participate in the Octra token sale and ecosystem.
        </p>
      </div>

      <div className="mb-12 flex flex-col items-center justify-center space-y-6">
        <div className="rounded-2xl border-2 border-primary/30 bg-primary/5 p-10 text-center group shadow-[0_0_40px_rgba(0,243,255,0.1)] max-w-2xl w-full">
          <div className="flex flex-col items-center space-y-4 mb-6">
            <div className="flex items-center justify-center gap-2 text-secondary">
              <Clock className="h-6 w-6 animate-pulse" />
              <span className="text-base font-black uppercase tracking-[0.2em]">Time Remaining</span>
            </div>
            <div className="text-2xl font-black text-white sm:text-4xl tracking-tighter">
              ENDS IN <span className="text-secondary underline decoration-secondary/30 underline-offset-8 decoration-4">2 DAYS</span> – APRIL 20, 2026
            </div>
            <div className="text-sm font-bold text-primary uppercase tracking-[0.2em]">
              10% of total OCT supply available in auction
            </div>
          </div>
          <CountdownTimer />
        </div>

        {/* Mainnet Alpha Badge */}
        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="https://octra.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center space-x-3 rounded-xl border border-primary/20 bg-primary/5 px-6 py-3 transition-all hover:border-primary/50 hover:bg-primary/10"
          >
            <Activity className="h-5 w-5 text-primary group-hover:animate-pulse" />
            <span className="text-sm font-bold text-white/90">Mainnet Alpha Live</span>
          </a>
          <a 
            href="https://octrascan.io" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center space-x-3 rounded-xl border border-secondary/20 bg-secondary/5 px-6 py-3 transition-all hover:border-secondary/50 hover:bg-secondary/10"
          >
            <ExternalLink className="h-5 w-5 text-secondary group-hover:animate-bounce" />
            <span className="text-sm font-bold text-white/90">Octrascan Explorer</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main Auction Card */}
        <Card className="lg:col-span-2 border-primary/30 bg-primary/5 shadow-[0_0_30px_rgba(0,243,255,0.05)] hover:shadow-[0_0_40px_rgba(0,243,255,0.1)] transition-all duration-500">
          <CardHeader className="border-b border-white/10 pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-3xl font-bold text-white">Uniswap CCA Auction</CardTitle>
                <CardDescription className="text-primary font-semibold mt-1 text-lg">10% Total Supply Available</CardDescription>
              </div>
              <div className="rounded-full bg-primary/20 px-4 py-1 text-xs font-bold text-primary border border-primary/30 shadow-[0_0_10px_#00f3ff]">
                LIVE NOW
              </div>
            </div>
          </CardHeader>
          <CardContent className="py-8">
            <div className="space-y-8">
              <div className="rounded-xl bg-white/5 p-8 border border-white/10 hover:border-primary/30 transition-colors">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Info className="h-6 w-6 text-primary" /> How to Participate
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">1</div>
                    <div>
                      <p className="font-bold text-white">Bid with ETH</p>
                      <p className="text-sm text-white/60">Connect your wallet and place a bid in the CCA auction on Uniswap.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">2</div>
                    <div>
                      <p className="font-bold text-white">Receive wOCT</p>
                      <p className="text-sm text-white/60">Once the auction completes or your bid is accepted, you receive Wrapped OCT (wOCT) on Ethereum.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">3</div>
                    <div>
                      <p className="font-bold text-white">Bridge to Mainnet</p>
                      <p className="text-sm text-white/60">Use the official bridge to swap your wOCT for native $OCT on the Octra FHE Mainnet.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary font-bold">4</div>
                    <div>
                      <p className="font-bold text-white">Start Computing</p>
                      <p className="text-sm text-white/60">Use your native $OCT for gas fees, staking, or private AI agents.</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-4">
                <Button variant="neon" size="xl" className="w-full text-2xl h-20 shadow-[0_0_40px_#00f3ff] hover:shadow-[0_0_60px_#00f3ff] border-2 font-black uppercase tracking-tighter" asChild>
                  <a href="https://app.uniswap.org/explore/auctions/ethereum/0xb3079Ec6b82f22A1ABfDCA1A22659aB07Cdf2f0F" target="_blank" rel="noopener noreferrer">
                    Join Auction on Uniswap <ExternalLink className="ml-2 h-8 w-8" />
                  </a>
                </Button>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" size="lg" className="flex-1 border-white/20" asChild>
                    <a href="https://octrascan.io" target="_blank" rel="noopener noreferrer">
                      View on Octrascan <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="flex-1 border-white/20" asChild>
                    <a href="https://docs.octra.org" target="_blank" rel="noopener noreferrer">
                      Read Auction Docs <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-white/5 border-t border-white/10 p-6">
            <div className="flex items-start gap-3 text-xs text-white/40">
              <ShieldAlert className="h-4 w-4 flex-shrink-0" />
              <p>Disclaimer: This is a community-built hub. Always verify contract addresses and auction links on the official octra.org website before making any transactions.</p>
            </div>
          </CardFooter>
        </Card>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <Card className="border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ArrowRightLeft className="h-5 w-5 text-secondary" /> Bridge Info
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-white/70 space-y-4">
              <p>Octra uses a <strong>wOCT bridge</strong> to connect Ethereum assets with the Octra Mainnet.</p>
              <div className="rounded-lg bg-secondary/10 p-4 border border-secondary/20">
                <p className="text-secondary font-bold mb-1">LP Provision</p>
                <p className="text-xs">1% of the total supply is dedicated to Liquidity Pools on Uniswap V3.</p>
              </div>
              <Button variant="link" className="text-primary p-0 h-auto font-bold" asChild>
                <a href="https://docs.octra.org" target="_blank" rel="noopener noreferrer">
                  Bridge Instructions <ArrowRightLeft className="ml-1 h-3 w-3" />
                </a>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" /> FAQ
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-white/70 space-y-4">
              <div>
                <p className="font-bold text-white">What is $OCT?</p>
                <p className="text-xs mt-1">The native token for the Octra FHE L1 blockchain.</p>
              </div>
              <div>
                <p className="font-bold text-white">When is Mainnet?</p>
                <p className="text-xs mt-1">Mainnet is currently LIVE in its initial build phase.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
