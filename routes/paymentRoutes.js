const express = require("express");
const {webhookHandler, createSubscription,createPlan,createOrder} = require("../controllers/paymentController")
const router = express.Router();
router.post("/create-order", createOrder);
router.post(
 "/webhook",
 express.raw({ type: "application/json" }),
 webhookHandler
);

router.post("/create-plan",createPlan);
router.post("/create-subscription",createSubscription)
module.exports = router;
