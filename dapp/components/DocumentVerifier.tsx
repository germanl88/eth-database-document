'use client';

import { useState } from 'react';
import { useDocumentRegistry } from '../hooks/useDocumentRegistry';
import { formatHash, formatAddress, formatDate, parseError } from '../lib/utils';
import { Search, ShieldCheck, XCircle, Clock, User, FileSignature, Upload, Type } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ErrorMessage } from './ErrorMessage';
import { FileUpload } from './FileUpload';

export function DocumentVerifier() {
  const { getDocumentInfo, loading, error, setError } = useDocumentRegistry();
  const [fileHash, setFileHash] = useState<string>('');
  const [documentInfo, setDocumentInfo] = useState<any | null>(null);
  const [verified, setVerified] = useState<boolean | null>(null);
  const [searching, setSearching] = useState(false);
  const [inputMethod, setInputMethod] = useState<'hash' | 'file'>('file');
  const [uploadKey, setUploadKey] = useState(0); // Key to force FileUpload reset

  const handleSearch = async (hashToSearch?: string) => {
    const targetHash = hashToSearch || fileHash;
    if (!targetHash.trim()) return;

    try {
      setSearching(true);
      const info = await getDocumentInfo(targetHash);
      setDocumentInfo(info);
      setVerified(true);
    } catch (err) {
      setDocumentInfo(null);
      setVerified(false);
    } finally {
      setSearching(false);
    }
  };

  const handleFileUpload = (file: File, hash: string) => {
    setFileHash(hash);
    handleSearch(hash);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hash Input */}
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
        <div className="space-y-4">
          <FileUpload
            key={uploadKey} // Force reset when key changes
            onHashCalculated={handleFileUpload}
            onFileRemoved={() => {
              setFileHash('');
              setError(null);
              setVerified(null);
              setDocumentInfo(null);
            }}
            isDisabled={loading || searching}
          />
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          <label className="text-sm font-semibold text-foreground/80 ml-1">
            Enter Document Hash
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={fileHash}
              onChange={(e) => setFileHash(e.target.value)}
              placeholder="0x..."
              className="flex-1 px-5 py-3.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl text-sm font-mono placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all shadow-inner"
            />
            <button
              onClick={() => handleSearch()}
              disabled={loading || searching || !fileHash.trim()}
              className={cn(
                "px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95",
                "bg-gradient-to-r from-primary to-blue-600 text-white hover:brightness-110"
              )}
            >
              {searching || loading ? <span className="animate-spin block">⌛</span> : <Search className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {error && <ErrorMessage message={parseError(error)} />}

      {verified === true && documentInfo && (
        <div className="space-y-6 animate-slide-up">
          <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-xl font-bold text-emerald-500 mb-2">Document Verified!</h3>
            <p className="text-muted-foreground text-sm">This document is authentic and recorded on the blockchain.</p>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-4">
            {/* Signer Address */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Signer Address</p>
                  <code className="text-xs font-mono text-foreground break-all">{documentInfo.signer}</code>
                </div>
              </div>
            </div>

            {/* Timestamp */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
                  <p className="text-sm text-foreground">{formatDate(documentInfo.timestamp)}</p>
                </div>
              </div>
            </div>

            {/* Signature */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border">
              <div className="flex items-center gap-3">
                <FileSignature className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Signature</p>
                  <code className="text-xs font-mono text-foreground break-all">{documentInfo.signature}</code>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setDocumentInfo(null);
              setVerified(null);
              setFileHash('');
              setUploadKey(prev => prev + 1); // Reset FileUpload state
            }}
            className="w-full py-3 rounded-xl font-semibold bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-colors"
          >
            Verify Another Document
          </button>
        </div>
      )}

      {verified === false && (
        <div className="p-6 rounded-2xl bg-destructive/10 border border-destructive/20 text-center animate-shake">
          <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-destructive" />
          </div>
          <h3 className="text-xl font-bold text-destructive mb-2">Document Not Found</h3>
          <p className="text-muted-foreground text-sm mb-6">
            This hash does not match any document in the registry. It may have been modified or never signed.
          </p>

          <button
            onClick={() => {
              setDocumentInfo(null);
              setVerified(null);
              setFileHash('');
              setError(null);
              setUploadKey(prev => prev + 1); // Reset FileUpload state
            }}
            className="px-6 py-2 rounded-lg font-medium bg-background border border-border hover:bg-accent hover:text-accent-foreground transition-colors shadow-sm"
          >
            Try Another Hash
          </button>
        </div>
      )}
    </div>
  );
}
