import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-6 w-6 rounded-full bg-primary" />
              <span className="text-lg font-bold tracking-tighter text-white">OCTRA HUB</span>
            </Link>
            <p className="mt-4 text-sm text-white/50 max-w-xs">
              The official community portal for Octra FHE Layer-1. Powering the future of encrypted compute for AI, blockchain, and apps.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Official Links</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="https://octra.org" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Website
                </a>
              </li>
              <li>
                <a href="https://docs.octra.org" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="https://octrascan.io" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Explorer
                </a>
              </li>
              <li>
                <a href="https://x.com/octra" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-primary transition-colors">
                  X: @octra
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Ecosystem</h4>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/nfts" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Octra NFTs
                </Link>
              </li>
              <li>
                <Link href="/uniswap" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Uniswap Auction
                </Link>
              </li>
              <li>
                <Link href="/octra-details" className="text-sm text-white/50 hover:text-primary transition-colors">
                  Project Details
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/5 pt-8 text-center">
          <p className="text-xs text-white/40 font-medium">
            Community-built informational site • Not officially affiliated with Octra Labs
          </p>
          <p className="mt-4 text-xs text-white/30 italic">
            All external links are to official Octra resources. Always verify URLs before making any transactions.
          </p>
          <p className="mt-4 text-xs text-white/20">
            &copy; {new Date().getFullYear()} Octra Hub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
