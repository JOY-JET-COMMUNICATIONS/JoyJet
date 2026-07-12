'use client';
import { Check } from 'lucide-react';
import { toast } from 'sonner';

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for testing",
      features: ["Up to 5 orders/month", "Basic targeting", "Email support"],
      cta: "Get Started Free",
      popular: false,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "For serious creators & brands",
      features: ["Unlimited orders", "Advanced targeting", "Priority support", "Real-time analytics", "Team access (up to 3)"],
      cta: "Start 14-day Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For agencies & large teams",
      features: ["Everything in Pro", "Dedicated account manager", "Custom integrations", "Volume discounts", "SLA & compliance"],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const fundWallet = (amount: number) => {
    toast.success(`Wallet top-up of $${amount} initiated (Stripe ready)`);
    // Real Stripe integration goes here
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-semibold tracking-tight">Simple, transparent pricing</h1>
        <p className="text-xl text-slate-400 mt-4">Pay only for what you use or subscribe for unlimited growth.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((tier, index) => (
          <div key={index} className={`bg-slate-900 border rounded-3xl p-8 flex flex-col ${tier.popular ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-slate-800'}`}>
            {tier.popular && <div className="text-xs font-medium text-blue-400 mb-2">MOST POPULAR</div>}
            <div className="text-2xl font-semibold">{tier.name}</div>
            <div className="mt-4 flex items-baseline">
              <span className="text-5xl font-semibold tracking-tighter">{tier.price}</span>
              {tier.period && <span className="text-slate-400 ml-1">{tier.period}</span>}
            </div>
            <p className="text-slate-400 mt-2">{tier.description}</p>

            <ul className="mt-8 space-y-3 flex-1">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-sm">
                  <Check className="text-emerald-400" size={18} /> {feature}
                </li>
              ))}
            </ul>

            <button 
              onClick={() => tier.name === "Enterprise" ? toast.info("Sales contact form opened") : fundWallet(99)}
              className={`mt-8 w-full py-3 rounded-2xl font-medium transition ${tier.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-800 hover:bg-slate-700'}`}
            >
              {tier.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <h3 className="text-2xl font-semibold mb-4">Need more credit? Top up your wallet anytime</h3>
        <div className="flex justify-center gap-4">
          {[50, 100, 250, 500].map(amount => (
            <button key={amount} onClick={() => fundWallet(amount)} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-2xl">
              +${amount}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4">All payments processed securely via Stripe • All currencies supported</p>
      </div>
    </div>
  );
}