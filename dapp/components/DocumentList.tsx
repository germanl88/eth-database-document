'use client';

import { useState, useEffect, useMemo } from 'react';
import { useDocumentRegistry } from '../hooks/useDocumentRegistry';
import { useWallet } from '../context/WalletContext';
import { formatHash, formatAddress, formatDate } from '../lib/utils';
import { FileClock, User, Hash, Calendar, Loader2, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DocumentList() {
  const { getAllDocumentHashes, getDocumentInfo, getDocumentCount, loading } = useDocumentRegistry();
  const { selectedWallet } = useWallet();
  const [documents, setDocuments] = useState<any[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [filter, setFilter] = useState<'all' | 'mine'>('all');

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoadingDocs(true);
        const count = await getDocumentCount();
        setTotalCount(count);

        if (count > 0) {
          const hashes = await getAllDocumentHashes();
          const docsData = await Promise.all(
            hashes.map((hash: string) => getDocumentInfo(hash))
          );
          // Sort by newest first (assuming timestamp is available)
          setDocuments(docsData.reverse());
        }
      } catch (err) {
        console.error('Error fetching documents:', err);
      } finally {
        setLoadingDocs(false);
      }
    };

    fetchDocuments();
  }, [getAllDocumentHashes, getDocumentCount, getDocumentInfo]);

  const filteredDocuments = useMemo(() => {
    if (filter === 'all') return documents;

    if (!selectedWallet) return [];

    return documents.filter(doc =>
      doc.signer.toLowerCase() === selectedWallet.address.toLowerCase()
    );
  }, [documents, filter, selectedWallet]);

  if (loadingDocs || loading) {
    return (
      <div className="flex flex-col justify-center items-center py-20 text-muted-foreground">
        <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
        <p>Syncing with blockchain...</p>
      </div>
    );
  }

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
          <FileClock className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-bold mb-2">No History Found</h3>
        <p className="text-muted-foreground max-w-sm">
          You haven't signed any documents yet. Signed documents will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center justify-between px-2 gap-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          Recent Transactions
          <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-0.5 rounded-full">
            {filteredDocuments.length}
          </span>
        </h2>

        <div className="flex p-1 bg-secondary/50 rounded-lg">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
              filter === 'all'
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All Wallets
          </button>
          <button
            onClick={() => setFilter('mine')}
            className={cn(
              "px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1.5",
              filter === 'mine'
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            My Wallet
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground bg-muted/20 rounded-xl border border-dashed border-border">
            <Filter className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No transactions found for this filter</p>
          </div>
        ) : (
          filteredDocuments.map((doc, index) => (
            <div
              key={`${doc.hash}-${index}`}
              className="glass-card group p-5 rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Hash className="w-4 h-4 text-primary" />
                    <code className="bg-background/50 px-2 py-1 rounded font-mono text-xs break-all">{doc.hash}</code>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-xs break-all">{doc.signer}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-muted-foreground md:text-right bg-background/30 p-2 rounded-lg self-start md:self-center">
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">{formatDate(doc.timestamp)}</span>
                </div>
              </div>
            </div>
          )))
        }
      </div>
    </div>
  );
}
