import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const Messenger = await ethers.getContractFactory("Messenger");
  const messenger = await Messenger.deploy();
  await messenger.waitForDeployment();

  const address = await messenger.getAddress();
  console.log("Messenger deployed to:", address);

  // Speichern Sie diese Adresse - Sie brauchen sie später für Interaktionen
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
