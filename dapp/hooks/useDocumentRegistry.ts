'use client';

import { useCallback, useState } from 'react';
import { ethers } from 'ethers';
import { useWallet } from '../context/WalletContext';
import { DOCUMENT_REGISTRY_ADDRESS, DOCUMENT_REGISTRY_ABI } from '../lib/config';

export function useDocumentRegistry() {
  const { selectedWalletInstance, provider } = useWallet();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getContract = useCallback(() => {
    if (!provider) {
      throw new Error('Provider not connected');
    }
    return new ethers.Contract(
      DOCUMENT_REGISTRY_ADDRESS,
      DOCUMENT_REGISTRY_ABI,
      provider
    );
  }, [provider]);

  const getContractWithSigner = useCallback(() => {
    if (!selectedWalletInstance) {
      throw new Error('Wallet not connected');
    }
    return new ethers.Contract(
      DOCUMENT_REGISTRY_ADDRESS,
      DOCUMENT_REGISTRY_ABI,
      selectedWalletInstance
    );
  }, [selectedWalletInstance]);

  const storeDocumentHash = useCallback(
    async (documentHash: string) => {
      try {
        setLoading(true);
        setError(null);

        if (!selectedWalletInstance) {
          throw new Error('Wallet not connected');
        }

        // Convertir hash a bytes32
        let hashBytes32 = documentHash;
        if (!documentHash.startsWith('0x')) {
          hashBytes32 = '0x' + documentHash;
        }

        const contract = getContractWithSigner();

        // Crear firma simulada
        const messageHash = ethers.id(documentHash);
        const signature = await selectedWalletInstance.signMessage(ethers.getBytes(messageHash));

        // Llamar a storeDocumentHash
        const tx = await (contract as any).storeDocumentHash(
          hashBytes32,
          Math.floor(Date.now() / 1000),
          signature,
          selectedWalletInstance.address,
          {}
        );

        const receipt = await tx.wait();
        return {
          transactionHash: receipt?.hash || tx.hash,
          blockNumber: receipt?.blockNumber,
          signature,
        };
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error storing document';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [selectedWalletInstance, getContractWithSigner]
  );

  const getDocumentInfo = useCallback(
    async (documentHash: string) => {
      try {
        setLoading(true);
        setError(null);

        let hashBytes32 = documentHash;
        if (!documentHash.startsWith('0x')) {
          hashBytes32 = '0x' + documentHash;
        }

        const contract = getContract();
        const info = await (contract as any).getDocumentInfo(hashBytes32);

        return {
          hash: info.hash,
          timestamp: Number(info.timestamp),
          signer: info.signer,
          signature: info.signature,
        };
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Document not found';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getContract]
  );

  const verifyDocument = useCallback(
    async (documentHash: string, signer: string, signature: string) => {
      try {
        setLoading(true);
        setError(null);

        let hashBytes32 = documentHash;
        if (!documentHash.startsWith('0x')) {
          hashBytes32 = '0x' + documentHash;
        }

        const contract = getContract();
        const isValid = await (contract as any).verifyDocument(hashBytes32, signer, signature);

        return isValid;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Error verifying document';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [getContract]
  );

  const getAllDocumentHashes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const contract = getContract();
      const hashes = await (contract as any).getAllDocumentHashes();

      return Array.isArray(hashes) ? hashes : [];
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error fetching documents';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getContract]);

  const getDocumentCount = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const contract = getContract();
      const count = await (contract as any).getDocumentCount();

      return Number(count);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error fetching count';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getContract]);

  return {
    storeDocumentHash,
    getDocumentInfo,
    verifyDocument,
    getAllDocumentHashes,
    getDocumentCount,
    loading,
    error,
    setError, // Expose setter to allow components to clear errors
  };
}
