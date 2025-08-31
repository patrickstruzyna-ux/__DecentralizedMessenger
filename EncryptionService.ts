import CryptoJS from 'crypto-js';

export class EncryptionService {
  private key: string;

  constructor(key: string = '') {
    this.key = key;
  }

  encrypt(message: string): string {
    return CryptoJS.AES.encrypt(message, this.key).toString();
  }

  decrypt(encryptedMessage: string): string {
    const bytes = CryptoJS.AES.decrypt(encryptedMessage, this.key);
    return bytes.toString(CryptoJS.enc.Utf8);
  }

  setKey(newKey: string): void {
    this.key = newKey;
  }
}

export default EncryptionService;