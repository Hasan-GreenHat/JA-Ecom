export default function PricingPlans() {
  const plans = [
    { name: "Basic", price: 199, desc: "Up to 5 products", planId: "plan_basic" },
    { name: "Pro", price: 299, desc: "Up to 15 products", planId: "plan_pro" },
    { name: "Professional", price: 399, desc: "Unlimited products", planId: "plan_pro" },
  ];

  const subscribe = async (planId) => {
    const res = await fetch("/api/razorpay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });
    const data = await res.json();
    window.location.href = data.payment_url;
  };

  return (
    <section style={{ display: "flex", gap: "1rem", justifyContent: "center", padding: "2rem" }}>
      {plans.map((plan) => (
        <div key={plan.name} style={{ background: "#1a1a1a", padding: "1.5rem", borderRadius: "10px", width: "250px", textAlign: "center" }}>
          <h3>{plan.name} – ₹{plan.price}/mo</h3>
          <p>{plan.desc}</p>
          <button onClick={() => subscribe(plan.planId)} 
            style={{ marginTop: "1rem", background: "#ff9800", border: "none", padding: "0.6rem 1.2rem", borderRadius: "6px", cursor: "pointer", color: "#000" }}>
            Choose Plan
          </button>
        </div>
      ))}
    </section>
  );
}
