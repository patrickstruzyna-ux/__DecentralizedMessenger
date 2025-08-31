import { ethers } from "hardhat";

async function main() {
  // Hole die Test-Accounts
  const [sender, recipient] = await ethers.getSigners();
  
  // Hole die Contract-Factory und deploye den Contract
  const Messenger = await ethers.getContractFactory("Messenger");
  const messenger = await Messenger.deploy();
  await messenger.waitForDeployment();
  
  console.log("Messenger deployed to:", await messenger.getAddress());
  console.log("Sender address:", sender.address);
  console.log("Recipient address:", recipient.address);

  // Sende eine Test-Nachricht
  const message = "Hello, this is a test message!";
  const tx = await messenger.connect(sender).sendMessage(recipient.address, message);
  await tx.wait();
  console.log("Message sent!");

  // Hole die empfangenen Nachrichten des Recipients
  const receivedMessages = await messenger.connect(recipient).getReceivedMessages();
  console.log("Received messages:", receivedMessages);

  // Markiere die Nachricht als gelesen
  const markAsReadTx = await messenger.connect(recipient).markMessageAsRead(0);
  await markAsReadTx.wait();
  console.log("Message marked as read!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });