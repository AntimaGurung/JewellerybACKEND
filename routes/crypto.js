const express = require("express");
const  ethers =require("ethers");

const router = express.Router();

const provider = new ethers.JsonRpcProvider(
  "https://polygon-mainnet.g.alchemy.com/v2/_ioEunWItpnuTMyrEIqAZ"
);

router.post("/verify", async (req, res) => {
  try {
    const { txHash, orderId } = req.body;

    const tx = await provider.getTransaction(txHash);

    if (!tx) {
      return res.status(400).json({ error: "Invalid transaction" });
    }

    const receipt = await provider.getTransactionReceipt(txHash);

    if (!receipt || receipt.status !== 1) {
      return res.status(400).json({ error: "Transaction failed" });
    }

    // OPTIONAL: verify recipient
    const expectedWallet = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    if (tx.to?.toLowerCase() !== expectedWallet.toLowerCase()) {
      return res.status(400).json({ error: "Wrong recipient" });
    }

    console.log("Verified crypto order:", orderId);

    return res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Verification failed" });
  }
});

module.exports = router;