"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/octra-details", label: "Octra Details" },
  { href: "/nfts", label: "NFTs" },
  { href: "/uniswap", label: "Uniswap Auction" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary shadow-[0_0_10px_#00f3ff]" />
              <span className="text-xl font-bold tracking-tighter text-white">OCTRA HUB</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-primary font-bold"
                      : "text-white/70 hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <Button variant="neon" size="default" className="shadow-[0_0_15px_#00f3ff] hover:shadow-[0_0_25px_#00f3ff] font-bold" asChild>
              <a href="https://app.uniswap.org/explore/auctions/ethereum/0xb3079Ec6b82f22A1ABfDCA1A22659aB07Cdf2f0F" target="_blank" rel="noopener noreferrer">
                Buy OCT
              </a>
            </Button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-white/70 hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-b border-white/10">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium transition-colors",
                  pathname === link.href
                    ? "text-primary font-bold"
                    : "text-white/70 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 pb-2">
              <Button variant="neon" className="w-full" asChild>
                <a href="https://app.uniswap.org/explore/auctions/ethereum/0xb3079Ec6b82f22A1ABfDCA1A22659aB07Cdf2f0F" target="_blank" rel="noopener noreferrer">
                  Buy OCT
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
