// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract Messenger {
    struct Message {
        address sender;
        address recipient;
        string encryptedContent;
        uint256 timestamp;
        bool isRead;
    }

    mapping(address => Message[]) private sentMessages;
    mapping(address => Message[]) private receivedMessages;

    event MessageSent(
        address indexed sender,
        address indexed recipient,
        uint256 timestamp
    );

    event MessageRead(
        address indexed recipient,
        address indexed sender,
        uint256 messageIndex
    );

    function sendMessage(address _recipient, string memory _encryptedContent) external {
        require(_recipient != address(0), "Invalid recipient address");
        require(bytes(_encryptedContent).length > 0, "Message content cannot be empty");

        Message memory newMessage = Message({
            sender: msg.sender,
            recipient: _recipient,
            encryptedContent: _encryptedContent,
            timestamp: block.timestamp,
            isRead: false
        });

        sentMessages[msg.sender].push(newMessage);
        receivedMessages[_recipient].push(newMessage);

        emit MessageSent(msg.sender, _recipient, block.timestamp);
    }

    function getSentMessages() external view returns (Message[] memory) {
        return sentMessages[msg.sender];
    }

    function getReceivedMessages() external view returns (Message[] memory) {
        return receivedMessages[msg.sender];
    }

    function markMessageAsRead(uint256 _messageIndex) external {
        require(_messageIndex < receivedMessages[msg.sender].length, "Invalid message index");
        
        Message storage message = receivedMessages[msg.sender][_messageIndex];
        require(!message.isRead, "Message already read");
        
        message.isRead = true;
        
        // Update the message status in sentMessages as well
        Message[] storage senderMessages = sentMessages[message.sender];
        for (uint256 i = 0; i < senderMessages.length; i++) {
            if (senderMessages[i].timestamp == message.timestamp && 
                senderMessages[i].recipient == msg.sender) {
                senderMessages[i].isRead = true;
                break;
            }
        }

        emit MessageRead(msg.sender, message.sender, _messageIndex);
    }
}
