'use client';

import Link from 'next/link';
import { PenTool, ShieldCheck, Search, History, ArrowRight } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export default function Home() {
  const { isConnected } = useWallet();

  const features = [
    {
      title: 'Sign Document',
      description: 'Upload and sign documents securely on the blockchain.',
      icon: PenTool,
      href: '/sign',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20'
    },
    {
      title: 'Verify Document',
      description: 'Check the authenticity of any signed document.',
      icon: ShieldCheck,
      href: '/verify',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Search',
      description: 'Look up documents by hash or wallet address.',
      icon: Search,
      href: '/search',
      color: 'text-violet-500',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20'
    },
    {
      title: 'History',
      description: 'View your past signing activities and transactions.',
      icon: History,
      href: '/history',
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20'
    }
  ];

  return (
    <div className="space-y-8">
      {/* HERRO SECTION */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/90 to-primary p-8 md:p-12 text-primary-foreground shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-md border border-white/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            Live on Ethereum Local Network
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Secure Document Verification
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-lg">
            The most secure way to sign, store, and verify document integrity using blockchain technology.
          </p>

          {!isConnected && (
            <div className="pt-4">
              <p className="text-sm font-medium bg-black/20 inline-block px-4 py-2 rounded-lg backdrop-blur-sm">
                👈 Connect your wallet to get started
              </p>
            </div>
          )}
        </div>

        {/* Decorative background elements */}
        <div className="absolute right-0 top-0 -mt-20 -mr-20 h-[400px] w-[400px] rounded-full bg-white/10 blur-3xl"></div>
        <div className="absolute bottom-0 right-20 h-[200px] w-[200px] rounded-full bg-blue-500/20 blur-2xl"></div>
      </div>

      {/* DASHBOARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              href={feature.href}
              className="group relative overflow-hidden rounded-2xl glass-card p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl ${feature.bg} ${feature.color} border ${feature.border}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="p-2 rounded-full bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  );
}
