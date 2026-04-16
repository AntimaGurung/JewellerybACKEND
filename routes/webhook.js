const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// your blockchain function
const { rewardUser } = require("../blockchain/rewardUser");

// IMPORTANT: raw body needed for Stripe webhook
router.post(
  "/stripe-webhook",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error("Webhook error:", err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // ✅ Payment successful event
    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object;

      const walletAddress = paymentIntent.metadata.walletAddress;

      if (walletAddress) {
        try {
          const txHash = await rewardUser(walletAddress);

          console.log("Blockchain tx success:", txHash);
        } catch (err) {
          console.error("Blockchain error:", err.message);
        }
      }
    }

    res.json({ received: true });
  }
);

module.exports = router;