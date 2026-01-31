'use client';

import { useTheme } from '../app/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Avoid hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-10 h-10" />; // Placeholder
    }

    return (
        <button
            onClick={toggleTheme}
            className={cn(
                "p-2.5 rounded-xl transition-all duration-200 border",
                theme === 'dark'
                    ? "bg-slate-800 text-yellow-400 border-slate-700 hover:bg-slate-700 hover:text-yellow-300"
                    : "bg-white text-slate-900 border-slate-200 hover:bg-slate-100"
            )}
            aria-label="Toggle theme"
        >
            {theme === 'dark' ? (
                <Sun className="w-5 h-5 animate-fade-in" />
            ) : (
                <Moon className="w-5 h-5 animate-fade-in" />
            )}
        </button>
    );
}
