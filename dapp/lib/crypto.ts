import { ethers } from 'ethers';

/**
 * Firma un hash de documento con una wallet
 */
export async function signDocumentHash(
  wallet: ethers.Wallet,
  documentHash: string
): Promise<string> {
  try {
    // Convertir hash a bytes32 si es necesario
    let hashBytes32 = documentHash;
    if (!documentHash.startsWith('0x') || documentHash.length !== 66) {
      hashBytes32 = ethers.zeroPadValue('0x' + documentHash.replace('0x', ''), 32);
    }

    // Crear mensaje y firmar
    const messageHash = ethers.id(hashBytes32);
    const signature = await wallet.signMessage(ethers.getBytes(messageHash));
    
    return signature;
  } catch (error) {
    console.error('Error signing document:', error);
    throw new Error('Failed to sign document');
  }
}

/**
 * Recupera la dirección que firmó un mensaje
 */
export function recoverSigner(
  messageHash: string,
  signature: string
): string {
  try {
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    return recoveredAddress;
  } catch (error) {
    console.error('Error recovering signer:', error);
    throw new Error('Failed to recover signer');
  }
}

/**
 * Verifica que una firma sea válida para un hash y dirección específica
 */
export async function verifySignature(
  documentHash: string,
  signature: string,
  expectedSigner: string
): Promise<boolean> {
  try {
    let hashBytes32 = documentHash;
    if (!documentHash.startsWith('0x') || documentHash.length !== 66) {
      hashBytes32 = ethers.zeroPadValue('0x' + documentHash.replace('0x', ''), 32);
    }

    const messageHash = ethers.id(hashBytes32);
    const recoveredAddress = ethers.recoverAddress(messageHash, signature);
    
    return recoveredAddress.toLowerCase() === expectedSigner.toLowerCase();
  } catch (error) {
    console.error('Error verifying signature:', error);
    return false;
  }
}
