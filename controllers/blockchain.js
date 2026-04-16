import { ethers } from "ethers";

const provider = new ethers.JsonRpcProvider(process.env.ALCHEMY_URL);

const wallet = new ethers.Wallet(
  process.env.PRIVATE_KEY,
  provider
);

const abi = [
  "function reward(address user, uint amount)"
];

const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS,
  abi,
  wallet
);

export async function rewardUser(walletAddress) {
  const tx = await contract.reward(walletAddress, 10);
  await tx.wait();

  return tx.hash;
}