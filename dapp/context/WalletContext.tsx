'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ethers } from 'ethers';
import { ANVIL_WALLETS, RPC_URL } from '../lib/config';

interface AnvilWallet {
  address: string;
  privateKey: string;
  name: string;
}

interface WalletContextType {
  selectedWallet: AnvilWallet | null;
  selectedWalletInstance: ethers.Wallet | null;
  provider: ethers.JsonRpcProvider | null;
  isConnected: boolean;
  selectWallet: (wallet: AnvilWallet) => void;
  disconnectWallet: () => void;
  getAvailableWallets: () => AnvilWallet[];
  loading: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [selectedWallet, setSelectedWallet] = useState<AnvilWallet | null>(null);
  const [selectedWalletInstance, setSelectedWalletInstance] = useState<ethers.Wallet | null>(null);
  const [provider, setProvider] = useState<ethers.JsonRpcProvider | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectWallet = useCallback((wallet: AnvilWallet) => {
    try {
      setLoading(true);
      setError(null);

      // Crear provider
      const newProvider = new ethers.JsonRpcProvider(RPC_URL);

      // Crear wallet instance con la clave privada
      const walletInstance = new ethers.Wallet(wallet.privateKey, newProvider);

      setSelectedWallet(wallet);
      setSelectedWalletInstance(walletInstance);
      setProvider(newProvider);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(errorMessage);
      console.error('Error selecting wallet:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setSelectedWallet(null);
    setSelectedWalletInstance(null);
    setProvider(null);
    setError(null);
  }, []);

  const getAvailableWallets = useCallback(() => {
    return ANVIL_WALLETS;
  }, []);

  const value: WalletContextType = {
    selectedWallet,
    selectedWalletInstance,
    provider,
    isConnected: selectedWallet !== null,
    selectWallet,
    disconnectWallet,
    getAvailableWallets,
    loading,
    error,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet(): WalletContextType {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
