export interface AnvilWallet {
  address: string;
  privateKey: string;
  name: string;
}

export interface DocumentInfo {
  hash: string;
  timestamp: number;
  signer: string;
  signature: string;
}

export interface StoreDocumentResult {
  transactionHash: string;
  blockNumber: number;
  status: number;
}

export interface WalletContextType {
  selectedWallet: AnvilWallet | null;
  isConnected: boolean;
  selectWallet: (wallet: AnvilWallet) => void;
  disconnectWallet: () => void;
  getAvailableWallets: () => AnvilWallet[];
  loading: boolean;
  error: string | null;
}
