'use client';

import { DocumentList } from '../../components/DocumentList';
import { History } from 'lucide-react';

export default function HistoryPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <History className="w-8 h-8 text-primary" />
                    Transaction History
                </h1>
                <p className="text-muted-foreground mt-2">
                    Connect to your wallet to view the signed documents
                </p>
            </div>

            <div className="glass-card p-1 rounded-2xl overflow-hidden">
                <DocumentList />
            </div>
        </div>
    );
}
