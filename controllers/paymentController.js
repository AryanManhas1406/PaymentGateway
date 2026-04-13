const Razorpay = require("razorpay");
const crypto = require("crypto");
const Payment = require("../models/paymentModel");

const razorpay = new Razorpay({

 key_id: process.env.RAZORPAY_KEY_ID,

 key_secret: process.env.RAZORPAY_KEY_SECRET

});

exports.createOrder = async (req,res)=>{

 try{

   const options = {

     amount : 50000,
     currency : "INR",
     receipt : "receipt_1"

   };

//    console.log(process.env.RAZORPAY_KEY_ID);
//    console.log(process.env.RAZORPAY_KEY_SECRET);

   const order = await razorpay.orders.create(options);

   return res.json(order);

 }

 catch(err){

   console.log(err);

   return res.status(500).json({

     message: err.message

   });

 }

}
 exports.createPlan = async (req,res) => {

 try{

   const plan = await razorpay.plans.create({

     period : "monthly",

     interval : 1,

     item : {

       name : "Monthly Subscription",

       amount : 50000,   // 50000 paise = ₹500
      

       currency : "INR",

       description : "Test Subscription Plan"

     }

   });

   res.json(plan);

 }

 catch(err){

   res.status(500).json({

     message : err.message

   });

 }

};

exports.webhookHandler = async (req, res) => {

 try {

   const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

   const signature = req.headers["x-razorpay-signature"];

   const expectedSignature = crypto
     .createHmac("sha256", secret)
     .update(req.body)   
     .digest("hex");

   if (expectedSignature !== signature) {

     console.log(" signature mismatch");

     return res.status(400).json({

       message: "Invalid signature"

     });

   }

   const payload = JSON.parse(req.body.toString());

   const event = payload.event;

   console.log("Webhook event:", event);


   if (event === "payment.authorized" ||
     event === "payment.captured" ||
     event === "subscription.charged"
   ) {

     const entity = payload.payload.payment.entity;

     await Payment.create({

       orderId: entity.order_id || "subscription",

       paymentId: entity.id,

       amount: entity.amount / 100,

       status:
         event === "subscription.charged"
           ? "subscription success"
           : "success"

     });

     console.log(" saved in mongodb");

   }


   if (event === "payment.failed") {

     const entity = payload.payload.payment.entity;

     await Payment.create({

       orderId: entity.order_id,

       paymentId: entity.id,

       amount: entity.amount / 100,

       status: "failed"

     });

   }

   res.json({ status: "ok" });

 }

 catch (err) {

   console.log(err);

   res.status(500).json({

     message: err.message

   });

 }

};

exports.createSubscription = async(req,res) =>{
  try{
   const subscription = await razorpay.subscriptions.create({
    plan_id : req.body.planId,
    customer_notify : 1,
    total_count : 12
   });
   res.json(subscription)
  }
  catch(err){
    res.status(500).json({
      message : err.message
    });
  }
}