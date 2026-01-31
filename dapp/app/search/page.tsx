'use client';

import { SearchByHash } from '../../components/SearchByHash';
import { SearchByAddress } from '../../components/SearchByAddress';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils';

export default function SearchPage() {
    const [activeTab, setActiveTab] = useState<'hash' | 'address'>('hash');

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <Search className="w-8 h-8 text-primary" />
                    Search Registry
                </h1>
                <p className="text-muted-foreground mt-2">
                    Search for documents by their SHA-256 hash or find all documents signed by a specific address.
                </p>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden">
                <div className="flex border-b border-white/10">
                    <button
                        onClick={() => setActiveTab('hash')}
                        className={cn(
                            "flex-1 py-4 text-sm font-medium transition-colors",
                            activeTab === 'hash'
                                ? "bg-primary/10 text-primary border-b-2 border-primary"
                                : "text-muted-foreground hover:bg-white/5"
                        )}
                    >
                        By Document Hash
                    </button>
                    <button
                        onClick={() => setActiveTab('address')}
                        className={cn(
                            "flex-1 py-4 text-sm font-medium transition-colors",
                            activeTab === 'address'
                                ? "bg-primary/10 text-primary border-b-2 border-primary"
                                : "text-muted-foreground hover:bg-white/5"
                        )}
                    >
                        By Wallet Address
                    </button>
                </div>

                <div className="p-6">
                    {activeTab === 'hash' ? <SearchByHash /> : <SearchByAddress />}
                </div>
            </div>
        </div>
    );
}
