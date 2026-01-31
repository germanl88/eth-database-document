'use client';

import { useWallet } from '../context/WalletContext';
import { formatAddress } from '../lib/utils';
import { useState, useRef, useEffect } from 'react';
import { Wallet, ChevronDown, LogOut, Loader2, Check, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ethers } from 'ethers';
import { RPC_URL } from '../lib/config';

export function WalletSelector() {
  const { selectedWallet, selectWallet, disconnectWallet, getAvailableWallets, loading, error: contextError } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [balances, setBalances] = useState<Record<string, string>>({});
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch balances for all wallets
  useEffect(() => {
    const fetchBalances = async () => {
      try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const wallets = getAvailableWallets();
        const newBalances: Record<string, string> = {};

        for (const wallet of wallets) {
          try {
            const balance = await provider.getBalance(wallet.address);
            newBalances[wallet.address] = ethers.formatEther(balance);
          } catch (e) {
            console.error(`Failed to fetch balance for ${wallet.address}`, e);
            newBalances[wallet.address] = "0.0";
          }
        }
        setBalances(newBalances);
      } catch (err) {
        console.error("Provider connection failed", err);
      }
    };

    if (isOpen) {
      fetchBalances();
    }
  }, [isOpen, getAvailableWallets]);

  // Sync context error to local error for visibility
  useEffect(() => {
    if (contextError) {
      setLocalError(contextError);
    }
  }, [contextError]);

  const handleSelectWallet = (wallet: any) => {
    setLocalError(null);
    try {
      selectWallet(wallet);
      setIsOpen(false);
    } catch (err) {
      console.error("Checking wallet failed", err);
      setLocalError("Failed to select wallet");
    }
  };

  const currentBalance = selectedWallet ? balances[selectedWallet.address] : null;

  if (selectedWallet) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 pl-3 pr-4 py-2 rounded-xl bg-secondary/80 hover:bg-secondary border border-primary/20 hover:border-primary/50 transition-all group"
        >
          <div className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
            <Wallet className="w-4 h-4" />
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-xs text-muted-foreground font-medium group-hover:text-foreground transition-colors">Connected</p>
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-foreground font-mono">{formatAddress(selectedWallet.address)}</p>
              {currentBalance && <p className="text-xs text-emerald-500 font-mono">({parseFloat(currentBalance).toFixed(2)} ETH)</p>}
            </div>
          </div>
          <ChevronDown className={cn("ml-2 w-4 h-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-2 w-72 p-2 rounded-xl bg-card border border-border shadow-2xl animate-accordion-down z-[60]">
            <div className="px-3 py-2 mb-2 border-b border-border">
              <p className="text-sm font-semibold">{selectedWallet.name}</p>
              <p className="text-xs text-muted-foreground break-all">{selectedWallet.address}</p>
              {currentBalance && <p className="text-xs text-emerald-500 font-bold mt-1">Balance: {currentBalance} ETH</p>}
            </div>

            <div className="max-h-60 overflow-y-auto mb-2 space-y-1">
              <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Switch Account</p>
              {getAvailableWallets().map((wallet) => (
                selectedWallet.address !== wallet.address && (
                  <button
                    key={wallet.address}
                    onClick={() => handleSelectWallet(wallet)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-accent text-sm transition-colors flex items-center justify-between group"
                  >
                    <div className="min-w-0">
                      <p className="font-medium truncate group-hover:text-primary transition-colors">{wallet.name}</p>
                      <p className="text-xs text-muted-foreground font-mono truncate">{formatAddress(wallet.address)}</p>
                    </div>
                    {balances[wallet.address] && (
                      <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        {parseFloat(balances[wallet.address]).toFixed(1)} ETH
                      </span>
                    )}
                  </button>
                )
              ))}
            </div>

            <div className="border-t border-border pt-2">
              <button
                onClick={disconnectWallet}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors"
              >
                <LogOut className="w-4 h-4" /> Disconnect
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={loading}
        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wallet className="w-5 h-5" />}
        <span>{loading ? 'Connecting...' : 'Connect Wallet'}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 rounded-xl bg-card border border-border shadow-2xl p-2 z-[60] animate-accordion-down">
          <p className="px-4 py-2 text-sm font-semibold text-muted-foreground border-b border-border/50 mb-2">
            Select an Account
          </p>

          {localError && (
            <div className="mx-2 mb-2 p-2 bg-destructive/10 text-destructive text-xs rounded-md">
              {localError}
            </div>
          )}

          <div className="max-h-72 overflow-y-auto space-y-1">
            {getAvailableWallets().map((wallet) => (
              <button
                key={wallet.address}
                onClick={() => handleSelectWallet(wallet)}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors group"
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm">{wallet.name}</p>
                  {balances[wallet.address] ? (
                    <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      {parseFloat(balances[wallet.address]).toFixed(2)} ETH
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">...</span>
                  )}
                </div>
                <div className="flex justify-between items-center mt-0.5">
                  <p className="text-xs text-muted-foreground font-mono">{formatAddress(wallet.address)}</p>
                  <Check className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
