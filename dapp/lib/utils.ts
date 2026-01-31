import { ethers } from 'ethers';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Calcula el hash SHA-256 de un archivo
 */
export async function calculateFileHash(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return '0x' + hashHex;
}

/**
 * Convierte un string de hash a formato bytes32
 */
export function hashToBytes32(hash: string): string {
  if (!hash.startsWith('0x')) {
    hash = '0x' + hash;
  }
  return ethers.zeroPadValue(hash, 32);
}

/**
 * Formatea una dirección Ethereum
 */
export function formatAddress(address: string): string {
  return address.substring(0, 6) + '...' + address.substring(address.length - 4);
}

/**
 * Formatea un hash para mostrar
 */
export function formatHash(hash: string): string {
  if (hash.length > 20) {
    return hash.substring(0, 10) + '...' + hash.substring(hash.length - 8);
  }
  return hash;
}

/**
 * Convierte un timestamp a formato legible
 */
export function formatDate(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString();
}

/**
 * Parsea errores de compatibilidad con Ethereum/Ethers y devuelve un mensaje amigable
 */
export function parseError(error: any): string {
  if (!error) return 'An unknown error occurred';

  // Si es un string simple
  if (typeof error === 'string') return error;

  // Preferimos el mensaje completo para debugging, como pidió el usuario
  const msg = error.reason || error.message || String(error);

  return msg;
}
