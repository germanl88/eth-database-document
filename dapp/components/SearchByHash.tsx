'use client';

import { useState } from 'react';
import { useDocumentRegistry } from '../hooks/useDocumentRegistry';
import { formatAddress, formatHash, formatDate, parseError } from '../lib/utils';
import { Search, Hash, Clock, FileSignature, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ErrorMessage } from './ErrorMessage';
import { Upload, Type } from 'lucide-react';
import { FileUpload } from './FileUpload';

export function SearchByHash() {
  const [hash, setHash] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');
  const [inputMethod, setInputMethod] = useState<'hash' | 'file'>('file');
  const [uploadKey, setUploadKey] = useState(0);
  const { getDocumentInfo } = useDocumentRegistry();

  const handleSearch = async (hashToSearch?: string) => {
    const targetHash = hashToSearch || hash;

    if (!targetHash.trim()) {
      setError('Please enter a hash');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const hashInput = targetHash.startsWith('0x') ? targetHash : '0x' + targetHash;
      const info = await getDocumentInfo(hashInput);

      if (info && info.hash !== '0x0000000000000000000000000000000000000000000000000000000000000000') {
        setResult(info);
      } else {
        setError('Document not found in the registry');
        setResult(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search document');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (file: File, calculatedHash: string) => {
    setHash(calculatedHash);
    handleSearch(calculatedHash);
  };

  const handleClear = () => {
    setHash('');
    setResult(null);
    setError('');
    setUploadKey(prev => prev + 1);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Input Method Toggle */}
      <div className="flex p-1 bg-secondary/30 rounded-xl mb-6">
        <button
          onClick={() => setInputMethod('file')}
          className={cn(
            "flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all",
            inputMethod === 'file'
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Upload className="w-4 h-4" /> Upload File
        </button>
        <button
          onClick={() => setInputMethod('hash')}
          className={cn(
            "flex-1 py-2.5 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all",
            inputMethod === 'hash'
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Type className="w-4 h-4" /> Manual Hash
        </button>
      </div>

      {inputMethod === 'file' ? (
        <FileUpload key={uploadKey} onHashCalculated={handleFileUpload} isDisabled={loading} />
      ) : (
        <div className="space-y-4 animate-fade-in">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Document Hash (SHA-256)
            </label>
            <input
              type="text"
              value={hash}
              onChange={(e) => setHash(e.target.value)}
              placeholder="0x1234567890..."
              className="w-full px-4 py-3 border border-input rounded-xl bg-background/50 font-mono text-sm focus:ring-2 focus:ring-ring focus:border-input transition-all"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Enter the SHA-256 hash of the document you want to verify
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleSearch()}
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
                  <Search className="w-4 h-4" /> Search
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
      )}

      {error && (
        <ErrorMessage
          message={parseError(error)}
          title="Search Error"
          retryAction={() => handleSearch()}
          retryLabel="Retry Search"
          secondaryAction={handleClear}
          secondaryLabel="Search Another"
        />
      )}

      {result && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 className="w-5 h-5" /> Document Found in Registry
            </div>
            <button
              onClick={handleClear}
              className="px-3 py-1.5 text-xs font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 rounded-lg transition-colors border border-emerald-500/20"
            >
              Search Another
            </button>
          </div>

          <div className="glass-card p-6 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 rounded-xl bg-background/50 border border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-1 flex items-center gap-1"><Hash className="w-3 h-3" /> DOCUMENT HASH</p>
              <p className="font-mono text-xs break-all text-foreground">{result.hash}</p>
            </div>

            <div className="p-3 rounded-xl bg-background/50 border border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-1 flex items-center gap-1"><FileSignature className="w-3 h-3" /> SIGNER ADDRESS</p>
              <p className="font-mono text-xs break-all text-foreground">{result.signer}</p>
            </div>

            <div className="p-3 rounded-xl bg-background/50 border border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-1 flex items-center gap-1"><Clock className="w-3 h-3" /> SIGNED AT</p>
              <p className="text-sm text-foreground">
                {result.timestamp ? formatDate(Number(result.timestamp)) : 'N/A'}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-background/50 border border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-1">SIGNATURE</p>
              <p className="font-mono text-[10px] break-all text-foreground opacity-70">{result.signature}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
