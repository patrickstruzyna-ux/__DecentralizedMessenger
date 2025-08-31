import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import { Colors } from 'react-native/Libraries/NewAppScreen';
import { web3Provider } from './src/services/Web3Provider';
import { messengerService, Message } from './src/services/MessengerService';

function App(): JSX.Element {
  const [account, setAccount] = useState<string | null>(null);
  const [recipient, setRecipient] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    loadMessages();
  }, [account]);

  const connectWallet = async () => {
    try {
      const address = await web3Provider.getAccount();
      setAccount(address);
    } catch (error) {
      Alert.alert('Error', 'Failed to connect wallet');
    }
  };

  const loadMessages = async () => {
    if (!account) return;
    try {
      const received = await messengerService.getReceivedMessages();
      const sent = await messengerService.getSentMessages();
      setMessages([...received, ...sent].sort((a, b) => b.timestamp - a.timestamp));
    } catch (error) {
      Alert.alert('Error', 'Failed to load messages');
    }
  };

  const sendMessage = async () => {
    if (!recipient || !newMessage) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      await messengerService.sendMessage(recipient, newMessage);
      setNewMessage('');
      setRecipient('');
      loadMessages();
      Alert.alert('Success', 'Message sent successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to send message');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Dezentraler Messenger</Text>
        {!account ? (
          <TouchableOpacity style={styles.connectButton} onPress={connectWallet}>
            <Text style={styles.buttonText}>Connect Wallet</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.accountText}>
            Connected: {account.substring(0, 6)}...{account.substring(38)}
          </Text>
        )}
      </View>

      {account && (
        <>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Recipient Address"
              value={recipient}
              onChangeText={setRecipient}
            />
            <TextInput
              style={styles.input}
              placeholder="Message"
              value={newMessage}
              onChangeText={setNewMessage}
              multiline
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={styles.buttonText}>Send Message</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.messagesList}>
            {messages.map((msg, index) => (
              <View key={index} style={styles.messageItem}>
                <Text style={styles.messageContent}>{msg.content}</Text>
                <Text style={styles.messageDetails}>
                  {msg.sender === account ? 'To: ' : 'From: '}
                  {msg.sender === account ? msg.recipient : msg.sender}
                </Text>
                <Text style={styles.messageTime}>
                  {new Date(msg.timestamp * 1000).toLocaleString()}
                </Text>
              </View>
            ))}
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.lighter,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  connectButton: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  accountText: {
    fontSize: 16,
    color: Colors.dark,
  },
  inputContainer: {
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  sendButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
  },
  messagesList: {
    flex: 1,
    padding: 16,
  },
  messageItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  messageContent: {
    fontSize: 16,
    marginBottom: 8,
  },
  messageDetails: {
    fontSize: 14,
    color: Colors.dark,
  },
  messageTime: {
    fontSize: 12,
    color: Colors.dark,
    marginTop: 4,
  },
});

export default App;

