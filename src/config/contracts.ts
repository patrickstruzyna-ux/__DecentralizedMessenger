import { Contract, ethers } from 'ethers';

export const MESSENGER_CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512"; // Ersetzen Sie dies mit Ihrer deployed Contract-Adresse

export const MESSENGER_ABI = [
  "function sendMessage(address _recipient, string memory _encryptedContent)",
  "function getSentMessages() external view returns (tuple(address sender, address recipient, string encryptedContent, uint256 timestamp, bool isRead)[])",
  "function getReceivedMessages() external view returns (tuple(address sender, address recipient, string encryptedContent, uint256 timestamp, bool isRead)[])",
  "function markMessageAsRead(uint256 _messageIndex)",
  "event MessageSent(address indexed sender, address indexed recipient, uint256 timestamp)",
  "event MessageRead(address indexed recipient, address indexed sender, uint256 messageIndex)"
];
