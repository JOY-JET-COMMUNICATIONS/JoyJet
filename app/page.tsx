'use client';

import React, { useState } from 'react';
import { 
  ArrowRight, Target, Users, Zap, Shield, Globe, Award, 
  Play, Check 
} from 'lucide-react';
import OrderModal from './components/OrderModal';
import { toast } from 'sonner';

export default function JoyJetHome() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  // Keyboard shortcut: Press "n" to open new order
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'n' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsOrderModalOpen(true);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePlaceOrder = (orderData: any) => {
    console.log('Order placed:', orderData);
    toast.success(`Order for ${orderData.service} placed successfully!`, {
      description: `Targeting: ${orderData.country} • Real humans starting now`,
      action: {
        label: "View Dashboard",
        onClick: () => window.location.href = '/dashboard',
      },
    });
    // In real app: Save to backend or trigger dashboard update via global state / API
  };

  const openOrderWithService = (service: string) => {
    setSelectedService(service);
    setIsOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* HERO SECTION */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 mb-6">
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-sm text-emerald-400 font-medium">Powered by 850,000+ real people worldwide</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-semibold tracking-tighter leading-[1.05] mb-6">
          JoyJet.<br />The Social Media<br />Growth Machine.
        </h1>
        
        <p className="max-w-2xl mx-auto text-2xl text-slate-400 mb-8">
          Authentic engagement from real humans — not bots.<br />
          Precise targeting across the USA and 150+ countries.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
          <button 
            onClick={() => setIsOrderModalOpen(true)}
            className="group px-8 py-4 bg-white text-slate-950 rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-slate-100 transition text-lg"
          >
            Start Growing Now 
            <ArrowRight className="group-hover:translate-x-1 transition" />
          </button>
          
          <button 
            onClick={() => window.location.href = '/dashboard'}
            className="px-8 py-4 border border-slate-700 hover:bg-slate-900 rounded-2xl font-medium flex items-center justify-center gap-3 text-lg transition"
          >
            View Live Dashboard
          </button>
        </div>

        <p className="text-sm text-slate-500">
          Free to join • Instant orders • All currencies supported • Press <span className="font-mono bg-slate-900 px-1.5 py-0.5 rounded">N</span> to place order
        </p>
      </section>

      {/* TRUST / STATS BAR */}
      <div className="border-y border-slate-800 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-semibold">850K+</div>
            <div className="text-sm text-slate-400">Real People</div>
          </div>
          <div>
            <div className="text-3xl font-semibold">12</div>
            <div className="text-sm text-slate-400">Platforms Supported</div>
          </div>
          <div>
            <div className="text-3xl font-semibold">150+</div>
            <div className="text-sm text-slate-400">Countries</div>
          </div>
          <div>
            <div className="text-3xl font-semibold">98.7%</div>
            <div className="text-sm text-slate-400">Average Retention</div>
          </div>
        </div>
      </div>

      {/* WHAT MAKES US DIFFERENT */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="text-blue-400 font-medium tracking-[3px] text-sm mb-3">WHY JOYJET WINS</div>
          <h2 className="text-5xl font-semibold tracking-tight">Real humans.<br />Real results. Real safety.</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 card">
            <Shield className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Zero Platform Risk</h3>
            <p className="text-slate-400">Real accounts with real history. No bot patterns detected. Your profiles stay clean and grow sustainably long-term.</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 card">
            <Target className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-2xl font-semibold mb-3">Hyper-Precise Global Targeting</h3>
            <p className="text-slate-400">Target by country, state, city, gender, age range, and interests — anywhere in the world with real local people.</p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="mb-8">
          <div className="text-blue-400 font-medium tracking-[3px] text-sm mb-2">CAPABILITIES</div>
          <h2 className="text-4xl font-semibold tracking-tight">Built for serious, sustainable growth</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: <Globe />, title: "Global + USA Targeting", desc: "USA states & cities + 150+ countries. Precise demographic and interest-based control." },
            { icon: <Users />, title: "Human-Written Comments", desc: "Real people write contextual, natural comments in any language, tone, or local slang." },
            { icon: <Zap />, title: "Orders Start in Minutes", desc: "50+ services across 12 platforms. Instant activation by verified real users worldwide." },
            { icon: <Shield />, title: "Maximum Safety & Retention", desc: "Genuine engagement that platforms reward. No risk of penalties or shadowbans." },
            { icon: <Award />, title: "Creator Ecosystem", desc: "Real users earn while powering your growth — a sustainable, ethical loop." },
            { icon: <Play />, title: "Real-Time Dashboard", desc: "Track every single action live. Full transparency, analytics, and control." },
          ].map((item, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-3xl p-7 card hover:border-slate-700">
              <div className="text-blue-400 mb-4">{item.icon}</div>
              <h4 className="font-semibold text-xl mb-2">{item.title}</h4>
              <p className="text-slate-400 text-[15px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-800">
        <div className="text-center mb-12">
          <div className="text-blue-400 font-medium tracking-[3px] text-sm mb-2">3 SIMPLE STEPS</div>
          <h2 className="text-5xl font-semibold tracking-tight">How JoyJet works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: "01", title: "Choose & Configure", desc: "Select a service and set precise targeting: country, city, gender, age range, and interests." },
            { num: "02", title: "Place Your Order", desc: "Review pricing in your preferred currency. Fund wallet if needed and submit instantly." },
            { num: "03", title: "Watch It Grow", desc: "Track every action in real time on your dashboard. Genuine engagement starts within minutes." },
          ].map((step, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 rounded-3xl p-8 card">
              <div className="text-6xl font-bold text-slate-800 mb-4">{step.num}</div>
              <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
              <p className="text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL COVERAGE + SERVICE QUICK SELECT */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-slate-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-blue-400 text-sm tracking-[3px] mb-2">WORLDWIDE REACH</div>
            <h2 className="text-4xl font-semibold tracking-tight">Every major platform.<br />Every country.</h2>
          </div>
          <button 
            onClick={() => setIsOrderModalOpen(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-2xl font-medium flex items-center gap-2 w-fit"
          >
            Browse All Services <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[
            "Instagram Followers", "Instagram Reels Plays", "TikTok Views", 
            "YouTube Subscribers", "X (Twitter) Retweets", "LinkedIn Connections",
            "Custom Comments", "Facebook Likes", "YouTube Watch Time"
          ].map((service, index) => (
            <div 
              key={index} 
              onClick={() => openOrderWithService(service)}
              className="bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-2xl p-5 text-sm cursor-pointer transition group"
            >
              <div className="font-medium mb-1 group-hover:text-blue-400 transition">{service}</div>
              <div className="text-emerald-400 text-xs">From $0.0018</div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-slate-800 py-20">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-5xl font-semibold tracking-tight mb-4">Ready to grow authentically?</h2>
          <p className="text-xl text-slate-400 mb-8">Join thousands of creators and brands using real human-powered engagement.</p>
          
          <button 
            onClick={() => setIsOrderModalOpen(true)}
            className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-semibold text-lg transition inline-flex items-center gap-3"
          >
            Place Your First Order <ArrowRight />
          </button>
          <p className="mt-4 text-sm text-slate-500">No credit card required to start • Cancel anytime</p>
        </div>
      </section>

      {/* ORDER MODAL */}
      <OrderModal 
        isOpen={isOrderModalOpen} 
        onClose={() => {
          setIsOrderModalOpen(false);
          setSelectedService('');
        }} 
        onPlaceOrder={handlePlaceOrder} 
      />
    </div>
  );
}