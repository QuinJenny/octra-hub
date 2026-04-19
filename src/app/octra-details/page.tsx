import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Cpu, Zap, Database, Globe, Lock, Code, Brain } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Octra Details - FHE Technology & Use Cases",
  description: "Learn about Octra's FHE technology, token utility, and use cases for private AI and secure DeFi.",
}

export default function OctraDetails() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          What is <span className="text-primary">Octra?</span>
        </h1>
        <p className="mt-4 text-xl text-white/60">
          The next generation of privacy-preserving blockchain technology.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        {/* Technology Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-primary flex items-center gap-2">
            <Cpu className="h-6 w-6" /> FHE Technology
          </h2>
          <p className="text-white/70 leading-relaxed">
            Octra utilizes Fully Homomorphic Encryption (FHE), a breakthrough in cryptography that allows for computation on encrypted data without ever needing to decrypt it. This ensures absolute privacy for every transaction and smart contract execution.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Card className="bg-white/5 border-white/10 hover:border-primary/30 transition-colors">
              <CardHeader className="p-4">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Lock className="h-4 w-4 text-primary" /> End-to-End Privacy
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-xs text-white/50">
                Data remains encrypted even during processing, preventing any leakage to validators or third parties.
              </CardContent>
            </Card>
            <Card className="bg-white/5 border-white/10 hover:border-primary/30 transition-colors">
              <CardHeader className="p-4">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Database className="h-4 w-4 text-primary" /> Encrypted State
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-xs text-white/50">
                The entire blockchain state is encrypted, enabling confidential DeFi and private asset management.
              </CardContent>
            </Card>
          </div>
          
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-2">
              <Globe className="h-5 w-5 text-primary" /> Mainnet is Live
            </h3>
            <p className="text-sm text-white/70">
              The Octra Mainnet (axFH017/2026) is officially operational. Developers can now deploy private smart contracts and build the next generation of confidential applications.
            </p>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-secondary flex items-center gap-2">
            <Brain className="h-6 w-6" /> Use Cases
          </h2>
          <ul className="space-y-6">
            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-secondary/30 transition-colors">
              <div className="mt-1 rounded-full bg-secondary/20 p-2 text-secondary">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-white">Private AI Agents</h3>
                <p className="text-sm text-white/50 leading-relaxed">Train and run AI models on sensitive data without exposing the underlying information. Perfect for medical, financial, and personal AI assistants.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-secondary/30 transition-colors">
              <div className="mt-1 rounded-full bg-secondary/20 p-2 text-secondary">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-white">Encrypted DeFi</h3>
                <p className="text-sm text-white/50 leading-relaxed">Execute swaps, provide liquidity, and manage portfolios without revealing your trade strategies, balances, or transaction history.</p>
              </div>
            </li>
            <li className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-secondary/30 transition-colors">
              <div className="mt-1 rounded-full bg-secondary/20 p-2 text-secondary">
                <Code className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-white">Secure Apps (dApps)</h3>
                <p className="text-sm text-white/50 leading-relaxed">Build applications where user data is protected by default. From private social networks to secure voting systems, Octra handles the encryption.</p>
              </div>
            </li>
          </ul>
        </section>
      </div>

      {/* Token Utility Section */}
      <section className="mt-24 rounded-2xl bg-gradient-to-b from-primary/10 to-transparent p-8 border border-primary/20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white">Token Utility ($OCT)</h2>
          <p className="mt-2 text-white/50">The lifeblood of the Octra ecosystem.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary text-xl font-bold">1</div>
            <h4 className="font-bold text-white">Network Fees</h4>
            <p className="mt-2 text-sm text-white/50">Used to pay for encrypted compute and transaction processing on the L1.</p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary text-xl font-bold">2</div>
            <h4 className="font-bold text-white">Governance</h4>
            <p className="mt-2 text-sm text-white/50">Vote on protocol upgrades, parameter changes, and ecosystem grants.</p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary text-xl font-bold">3</div>
            <h4 className="font-bold text-white">Staking</h4>
            <p className="mt-2 text-sm text-white/50">Secure the network and earn rewards by participating in the consensus mechanism.</p>
          </div>
        </div>
      </section>

      {/* External Links Section */}
      <section className="mt-24 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Official Resources</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://octra.org" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors text-white font-medium">
            Official Website
          </a>
          <a href="https://docs.octra.org" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors text-white font-medium">
            Documentation
          </a>
          <a href="https://octrascan.io" target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors text-white font-medium">
            Blockchain Explorer
          </a>
        </div>
      </section>
    </div>
  )
}
