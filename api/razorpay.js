import Razorpay from "razorpay";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { planId } = req.body;

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  try {
    const order = await razorpay.orders.create({
      amount: planId === "plan_basic" ? 19900 : planId === "plan_pro" ? 29900 : 39900,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    res.status(200).json({ payment_url: `https://checkout.razorpay.com/v1/checkout.js?order_id=${order.id}` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
