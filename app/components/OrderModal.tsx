'use client';
import { useState } from 'react';
import { X } from 'lucide-react';
import { toast } from 'sonner';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaceOrder: (orderData: any) => void;
}

const countries = ["United States", "Canada", "United Kingdom", "Nigeria", "India", "Brazil", "Germany", "Australia", "South Africa", "Japan", /* add 140+ more as needed */];

export default function OrderModal({ isOpen, onClose, onPlaceOrder }: OrderModalProps) {
  const [form, setForm] = useState({
    service: "Instagram Followers",
    country: "United States",
    city: "",
    gender: "Any",
    ageMin: 18,
    ageMax: 35,
    interests: [] as string[],
    quantity: 1000,
    commentsBrief: "",
  });

  const services = [
    "Instagram Followers", "Instagram Reels Plays", "TikTok Views", 
    "YouTube Subscribers", "X (Twitter) Retweets", "LinkedIn Connections",
    "Custom Comments", "Facebook Likes"
  ];

  const interestOptions = ["Fitness", "Tech", "Fashion", "Travel", "Food", "Finance", "Gaming"];

  if (!isOpen) return null;

  const handleSubmit = () => {
    onPlaceOrder(form);
    toast.success("Order placed successfully! Real humans are starting now.");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4">
      <div className="bg-slate-900 rounded-3xl max-w-2xl w-full p-8 border border-slate-700">
        <div className="flex justify-between mb-6">
          <h3 className="text-2xl font-semibold">Place New Order</h3>
          <button onClick={onClose}><X /></button>
        </div>

        {/* Form fields with advanced targeting */}
        <div className="space-y-5">
          <div>
            <label className="text-sm text-slate-400">Service</label>
            <select value={form.service} onChange={(e) => setForm({...form, service: e.target.value})} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3">
              {services.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label>Target Country</label>
              <select value={form.country} onChange={(e) => setForm({...form, country: e.target.value})} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3">
                {countries.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label>City / Region</label>
              <input value={form.city} onChange={(e) => setForm({...form, city: e.target.value})} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3" placeholder="e.g. Los Angeles" />
            </div>
          </div>

          {/* Age Range */}
          <div>
            <label>Age Range: {form.ageMin} - {form.ageMax}</label>
            <div className="flex gap-4 items-center">
              <input type="range" min="13" max="65" value={form.ageMin} onChange={(e) => setForm({...form, ageMin: parseInt(e.target.value)})} className="flex-1" />
              <input type="range" min="13" max="65" value={form.ageMax} onChange={(e) => setForm({...form, ageMax: parseInt(e.target.value)})} className="flex-1" />
            </div>
          </div>

          {/* Interests Multi-select */}
          <div>
            <label>Interests (select multiple)</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {interestOptions.map(interest => (
                <button key={interest} onClick={() => {
                  const newInterests = form.interests.includes(interest) 
                    ? form.interests.filter(i => i !== interest) 
                    : [...form.interests, interest];
                  setForm({...form, interests: newInterests});
                }} className={`px-4 py-1 rounded-full text-sm ${form.interests.includes(interest) ? 'bg-blue-600' : 'bg-slate-800'}`}>
                  {interest}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label>Quantity</label>
            <input type="number" value={form.quantity} onChange={(e) => setForm({...form, quantity: parseInt(e.target.value)})} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3" />
          </div>

          <div>
            <label>Special Instructions / Comment Brief</label>
            <textarea value={form.commentsBrief} onChange={(e) => setForm({...form, commentsBrief: e.target.value})} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 h-24" placeholder="Friendly tone, use local slang..." />
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3.5 border border-slate-700 rounded-2xl">Cancel</button>
          <button onClick={handleSubmit} className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 rounded-2xl font-medium">Place Order</button>
        </div>
      </div>
    </div>
  );
}