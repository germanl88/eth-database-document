'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, PenTool, ShieldCheck, History, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { WalletSelector } from './WalletSelector';
import { ThemeToggle } from './ThemeToggle';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const links = [
        { href: '/', label: 'Overview', icon: LayoutDashboard },
        { href: '/sign', label: 'Sign Document', icon: PenTool },
        { href: '/verify', label: 'Verify', icon: ShieldCheck },
        { href: '/history', label: 'History', icon: History },
        { href: '/search', label: 'Search', icon: Search },
    ];

    return (
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-50 transition-all">
            <div className="flex items-center justify-between px-6 md:px-8 h-full">
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 rounded-lg hover:bg-secondary/80 text-foreground transition-colors"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                    <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
                        DocRegistry
                    </span>
                </div>

                <div className="ml-auto flex items-center gap-4">
                    <ThemeToggle />
                    <WalletSelector />
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border p-4 shadow-2xl animate-slide-in-top">
                    <nav className="flex flex-col gap-2">
                        {links.map((link) => {
                            const Icon = link.icon;
                            const isActive = pathname === link.href;

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                        isActive
                                            ? "bg-primary/10 text-primary font-semibold"
                                            : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                                    )}
                                >
                                    <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
