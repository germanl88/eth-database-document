'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, PenTool, ShieldCheck, History, Search } from 'lucide-react';
import { cn } from '@/lib/utils'; // We'll need to create this util or assume it exists/create it inline in imports if not. Wait, I should check utils.ts

const Sidebar = () => {
    const pathname = usePathname();

    const links = [
        { href: '/', label: 'Overview', icon: LayoutDashboard },
        { href: '/sign', label: 'Sign Document', icon: PenTool },
        { href: '/verify', label: 'Verify', icon: ShieldCheck },
        { href: '/history', label: 'History', icon: History },
        { href: '/search', label: 'Search', icon: Search },
    ];

    return (
        <aside className="hidden md:flex flex-col w-64 h-screen fixed left-0 top-0 border-r border-border bg-background/80 backdrop-blur-xl transition-all duration-300">
            <div className="p-6">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary/25">
                        D
                    </div>
                    <div>
                        <span className="font-bold text-lg text-foreground tracking-tight">DocRegistry</span>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Blockchain Verified</p>
                    </div>
                </div>

                <nav className="space-y-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
                                    isActive
                                        ? "bg-primary/10 text-primary font-semibold shadow-sm"
                                        : "text-muted-foreground hover:text-foreground hover:bg-white/10"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                                )}
                                <Icon className={cn("w-5 h-5 transition-colors", isActive ? "text-primary" : "group-hover:text-foreground")} />
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-border">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border/50 shadow-inner">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <p className="text-xs font-medium text-emerald-500">System Operational</p>
                    </div>
                    <p className="text-[10px] text-muted-foreground/70">Connected to Ethereum Local Node (Anvil)</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
