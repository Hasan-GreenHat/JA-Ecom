import PricingPlans from "../components/PricingPlans";

export default function Home() {
  return (
    <div style={{ background: "#111", color: "#fff", fontFamily: "Arial" }}>
      <header style={{ padding: "1rem", textAlign: "center", fontSize: "24px" }}>
        JAEcom Platform
      </header>

      <section style={{ textAlign: "center", padding: "4rem 2rem" }}>
        <h1>Start Selling Online with JAEcom</h1>
        <p>Get a free 2-day trial. Then choose your plan and launch your store instantly.</p>
        <a href="/signup">
          <button style={{ padding: "10px 20px", background: "#ff9800", border: "none", borderRadius: "8px" }}>
            Start Free Trial
          </button>
        </a>
      </section>

      <PricingPlans />

      <section style={{ textAlign: "center", padding: "2rem" }}>
        <h2>Auto-Deploy Your Store</h2>
        <button onClick={() => window.location.href = "/api/github"} 
          style={{ padding: "10px 20px", background: "#0366d6", border: "none", borderRadius: "8px", color: "#fff" }}>
          Connect with GitHub
        </button>
      </section>

      <footer style={{ textAlign: "center", padding: "1rem", background: "#000" }}>
        © 2025 JAEcom. All rights reserved.
      </footer>
    </div>
  );
}
