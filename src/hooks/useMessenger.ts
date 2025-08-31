import { useState, useCallback } from 'react';
import { ethers } from 'ethers';
import { Messenger } from '../typechain-types';
import { MESSENGER_CONTRACT_ADDRESS, MESSENGER_CONTRACT_ABI } from '../config/contracts';

export const useMessenger = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (recipient: string, content: string) => {
    try {
      setLoading(true);
      setError(null);
      
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract(
        MESSENGER_CONTRACT_ADDRESS,
        MESSENGER_CONTRACT_ABI,
        signer
      ) as Messenger;

      const tx = await contract.sendMessage(recipient, content);
      await tx.wait();
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  return { sendMessage, loading, error };
};