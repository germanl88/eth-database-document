'use client';

import { useState } from 'react';
import { useDocumentRegistry } from '../hooks/useDocumentRegistry';
import { formatAddress, formatHash, formatDate, parseError } from '../lib/utils';
import { Search, AlertCircle, FileText, Calendar, Hash } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ErrorMessage } from './ErrorMessage';

export function SearchByAddress() {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [error, setError] = useState('');
  const { getAllDocumentHashes, getDocumentInfo } = useDocumentRegistry();

  const handleSearch = async () => {
    if (!address.trim()) {
      setError('Please enter an address');
      return;
    }

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const addressInput = address.startsWith('0x') ? address : '0x' + address;

      if (!addressInput.match(/^0x[a-fA-F0-9]{40}$/)) {
        throw new Error('Invalid Ethereum address format');
      }

      const hashes = await getAllDocumentHashes();

      if (!hashes || hashes.length === 0) {
        setError('No documents found in the registry');
        return;
      }

      const documentsForAddress: any[] = [];

      for (const hash of hashes) {
        try {
          const info = await getDocumentInfo(hash);
          if (info && info.signer.toLowerCase() === addressInput.toLowerCase()) {
            documentsForAddress.push(info);
          }
        } catch (err) {
          continue;
        }
      }

      if (documentsForAddress.length === 0) {
        setError(`No documents found signed by this address`);
      } else {
        setResults(documentsForAddress);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search documents');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setAddress('');
    setResults([]);
    setError('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Ethereum Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="0x1234..."
            className="w-full px-4 py-3 border border-input rounded-xl bg-background/50 font-mono text-sm focus:ring-2 focus:ring-ring focus:border-input transition-all"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSearch}
            disabled={loading}
            className="flex-1 btn-primary py-3 rounded-xl font-semibold flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50"
          >
            {loading ? (
              <>
                <span className="animate-spin text-lg">⏳</span>
                Searching...
              </>
            ) : (
              <>
                <Search className="w-4 h-4" /> Search History
              </>
            )}
          </button>
          <button
            onClick={handleClear}
            className="px-6 py-3 rounded-xl font-semibold bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {error && (
        <ErrorMessage
          message={parseError(error)}
          title="Search Error"
          retryAction={handleSearch}
          retryLabel="Retry Search"
        />
      )}

      {results.length > 0 && (
        <div className="space-y-4 animate-slide-up">
          <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center gap-3">
            <FileText className="w-5 h-5" />
            <div>
              <p className="font-semibold">
                Found {results.length} document{results.length !== 1 ? 's' : ''}
              </p>
              <p className="text-xs opacity-80 font-mono break-all">{address}</p>
            </div>
          </div>

          {results.map((result, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl hover:border-primary/50 transition-all group"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="p-3 rounded-xl bg-background/50 border border-border">
                  <p className="text-xs font-semibold text-muted-foreground mb-1 flex items-center gap-1"><Hash className="w-3 h-3" /> DOCUMENT HASH</p>
                  <p className="font-mono text-sm break-all text-foreground">{result.hash}</p>
                </div>

                <div className="p-3 rounded-xl bg-background/50 border border-border">
                  <p className="text-xs font-semibold text-muted-foreground mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> SIGNED AT</p>
                  <p className="text-sm text-foreground">
                    {result.timestamp ? formatDate(Number(result.timestamp)) : 'N/A'}
                  </p>
                </div>

                <div className="md:col-span-2 p-3 rounded-xl bg-background/50 border border-border">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">SIGNATURE</p>
                  <p className="font-mono text-xs break-all text-foreground opacity-70">{result.signature}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
