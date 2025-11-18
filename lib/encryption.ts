import CryptoJS from 'crypto-js';

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || 'default-key-change-in-production';

export interface BankInfo {
  account_no?: string;
  ifsc?: string;
  bank_name?: string;
  upi_id?: string;
}

/**
 * Encrypts sensitive data like bank information
 */
export function encryptData(data: BankInfo | string): string {
  const jsonString = typeof data === 'string' ? data : JSON.stringify(data);
  return CryptoJS.AES.encrypt(jsonString, ENCRYPTION_KEY).toString();
}

/**
 * Decrypts sensitive data
 */
export function decryptData<T = BankInfo>(encryptedData: string): T | null {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, ENCRYPTION_KEY);
    const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decryptedString) as T;
  } catch (error) {
    console.error('Decryption failed:', error);
    return null;
  }
}

/**
 * Encrypts GST number (can add more validation)
 */
export function encryptGST(gstNo: string): string {
  return encryptData(gstNo);
}

/**
 * Decrypts GST number
 */
export function decryptGST(encryptedGst: string): string | null {
  return decryptData<string>(encryptedGst);
}
