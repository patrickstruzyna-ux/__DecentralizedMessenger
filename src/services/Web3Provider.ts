import '@ethersproject/shims';
import { ethers } from 'ethers';
import { MESSENGER_CONTRACT_ADDRESS, MESSENGER_ABI } from '../config/contracts';

class Web3Provider {
  private provider: ethers.BrowserProvider | null = null;
  private contract: ethers.Contract | null = null;

  async initialize() {
    if (typeof window.ethereum !== 'undefined') {
      this.provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await this.provider.getSigner();
      this.contract = new ethers.Contract(
        MESSENGER_CONTRACT_ADDRESS,
        MESSENGER_ABI,
        signer
      );
    } else {
      throw new Error('Please install MetaMask or another Web3 wallet');
    }
  }

  async getContract() {
    if (!this.contract) {
      await this.initialize();
    }
    return this.contract;
  }

  async getAccount() {
    if (!this.provider) {
      await this.initialize();
    }
    const accounts = await this.provider!.send('eth_requestAccounts', []);
    return accounts[0];
  }
}

export const web3Provider = new Web3Provider();