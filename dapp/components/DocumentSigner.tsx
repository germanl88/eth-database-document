'use client';

import { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import { useDocumentRegistry } from '../hooks/useDocumentRegistry';
import { formatHash, parseError } from '../lib/utils';
import { CheckCircle2, Clock, FileText, Hash, Shield, ExternalLink, RefreshCw, FileSignature } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ErrorMessage } from './ErrorMessage';

interface DocumentSignerProps {
  documentHash: string;
  fileName?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

export function DocumentSigner({ documentHash, fileName = 'Document', onSuccess, onCancel }: DocumentSignerProps) {
  const { selectedWallet } = useWallet();
  const { storeDocumentHash, loading, error } = useDocumentRegistry();

  const [signatureData, setSignatureData] = useState<{
    signature: string;
    timestamp: string;
    signerAddress: string;
    txHash: string;
  } | null>(null);

  const [showConfirm, setShowConfirm] = useState(false);

  const handleSign = async () => {
    if (!selectedWallet) {
      alert('Please select a wallet first');
      return;
    }

    try {
      const result = await storeDocumentHash(documentHash);

      // Calculate/Simulate signature data
      const now = new Date();
      setSignatureData({
        signature: result.signature,
        timestamp: now.toLocaleString(),
        signerAddress: selectedWallet?.address || "",
        txHash: result.transactionHash,
      });

      setShowConfirm(false);
      // Removed onSuccess?.() call here to keep the success screen visible
    } catch (err) {
      console.error('Error signing document:', err);
    }
  };

  if (signatureData) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-foreground">{fileName}</p>
              <p className="text-xs opacity-70">Document Signed</p>
            </div>
          </div>
        </div>

        {/* Success Header */}
        <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-emerald-500/5 blur-3xl group-hover:bg-emerald-500/10 transition-colors" />
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20 animate-pulse">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-emerald-500 mb-2">Document Signed!</h3>
          <p className="text-muted-foreground text-sm">Your document has been recorded on the blockchain.</p>
        </div>

        {/* Details Card */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Transaction Details</p>

          <div className="p-4 rounded-xl bg-background/50 border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-muted-foreground">Signer Address</span>
            </div>
            <code className="text-sm font-mono text-foreground break-all block pl-7">{signatureData.signerAddress}</code>
          </div>

          <div className="p-4 rounded-xl bg-background/50 border border-border">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-muted-foreground">Timestamp</span>
            </div>
            <p className="text-sm text-foreground pl-7">{signatureData.timestamp}</p>
          </div>

          <div className="p-4 rounded-xl bg-background/50 border border-border">
            <div className="flex items-center gap-3 mb-2">
              <FileSignature className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-muted-foreground">Digital Signature</span>
            </div>
            <code className="text-xs font-mono text-foreground break-all block pl-7 opacity-80">{signatureData.signature}</code>
          </div>
        </div>

        {/* Transaction Link Removed as per user request */}

        {/* Reset Button */}
        <button
          onClick={() => {
            setSignatureData(null);
            onSuccess?.();
          }}
          className="w-full btn-secondary py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Sign Another Document
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="p-4 rounded-xl bg-background/50 border border-border space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Document:</span>
          <span className="font-semibold">{fileName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Hash:</span>
          <code className="text-xs font-mono bg-muted px-2 py-1 rounded break-all border border-border">{documentHash}</code>
        </div>
      </div>

      {error && (
        <ErrorMessage
          message={parseError(error)}
          title="Transaction Error"
        />
      )}

      {!showConfirm ? (
        <button
          onClick={() => setShowConfirm(true)}
          disabled={loading || !selectedWallet}
          className={cn(
            "w-full py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-primary/25",
            loading || !selectedWallet
              ? "bg-muted text-muted-foreground cursor-not-allowed"
              : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]"
          )}
        >
          {loading ? '⏳ Processing...' : '✍️ Sign on Blockchain'}
        </button>
      ) : (
        <div className="space-y-4 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
          <h4 className="font-bold text-amber-500 flex items-center gap-2">
            <Shield className="w-5 h-5" /> Confirm Signature
          </h4>
          <p className="text-sm text-amber-100">
            You are about to cryptographically sign this document. This action is irreversible and requires a gas fee.
          </p>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowConfirm(false)}
              className="flex-1 py-3 rounded-lg font-medium hover:bg-black/10 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSign}
              disabled={loading}
              className="flex-1 py-3 rounded-lg bg-amber-500 text-black font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
            >
              {loading ? 'Confirming...' : 'Yes, Sign It'}
            </button>
          </div>
        </div>
      )}

      {/* Cancel Button - Only shown when not signed */}
      {onCancel && (
        <button
          onClick={onCancel}
          className="w-full py-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Cancel and upload another file
        </button>
      )}
    </div>
  );
}
