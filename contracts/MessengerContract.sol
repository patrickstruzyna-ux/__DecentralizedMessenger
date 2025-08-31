// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MessengerContract {
    struct Message {
        address sender;
        address recipient;
        string encryptedContent;
        uint256 timestamp;
        bool isRead;
    }

    struct UserProfile {
        string publicKey;
        string username;
        bool exists;
    }

    mapping(address => Message[]) private messages;
    mapping(address => UserProfile) private profiles;
    
    event MessageSent(address indexed from, address indexed to, uint256 timestamp);
    event MessageRead(address indexed by, uint256 messageIndex);
    event ProfileUpdated(address indexed user, string username);

    function registerProfile(string memory _publicKey, string memory _username) public {
        profiles[msg.sender] = UserProfile(_publicKey, _username, true);
        emit ProfileUpdated(msg.sender, _username);
    }

    function getPublicKey(address _user) public view returns (string memory) {
        require(profiles[_user].exists, "Profile does not exist");
        return profiles[_user].publicKey;
    }

    function sendMessage(address _recipient, string memory _encryptedContent) public {
        require(profiles[msg.sender].exists, "Sender profile not registered");
        require(profiles[_recipient].exists, "Recipient profile not registered");
        
        Message memory newMessage = Message({
            sender: msg.sender,
            recipient: _recipient,
            encryptedContent: _encryptedContent,
            timestamp: block.timestamp,
            isRead: false
        });

        messages[_recipient].push(newMessage);
        emit MessageSent(msg.sender, _recipient, block.timestamp);
    }

    function getMyMessages() public view returns (Message[] memory) {
        return messages[msg.sender];
    }

    function markMessageAsRead(uint256 _messageIndex) public {
        require(_messageIndex < messages[msg.sender].length, "Invalid message index");
        messages[msg.sender][_messageIndex].isRead = true;
        emit MessageRead(msg.sender, _messageIndex);
    }
}
