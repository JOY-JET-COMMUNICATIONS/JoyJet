'use client';

import React, { useState, useEffect } from 'react';
import { 
  Wallet, Users, Target, BarChart3, Download, Plus, RefreshCw 
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

// Types
interface Order {
  id: number;
  service: string;
  target: string;
  quantity: number;
  status: string;
  spent: number;
  date: string;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

export default function Dashboard() {
  const [walletBalance, setWalletBalance] = useState(1247.5);
  const [orders, setOrders] = useState<Order[]>([
    { id: 1, service: "Instagram Followers", target: "USA - California, Female 18-34", quantity: 2500, status: "Completed", spent: 47.5, date: "2h ago" },
    { id: 2, service: "TikTok Views", target: "Global - Major Cities", quantity: 50000, status: "In Progress", spent: 89, date: "Today" },
  ]);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'analytics' | 'team'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof Order; direction: 'asc' | 'desc' }>({ key: 'date', direction: 'desc' });

  // === PERSISTENCE ===
  useEffect(() => {
    const savedWallet = localStorage.getItem('joyjet_wallet');
    const savedOrders = localStorage.getItem('joyjet_orders');
    if (savedWallet) setWalletBalance(parseFloat(savedWallet));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem('joyjet_wallet', walletBalance.toString());
    localStorage.setItem('joyjet_orders', JSON.stringify(orders));
  }, [walletBalance, orders]);

  // === KEYBOARD SHORTCUTS ===
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        const searchInput = document.getElementById('order-search');
        searchInput?.focus();
      }
      if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        window.location.href = '/#new-order'; // Opens modal on home or trigger modal here
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filtered & Sorted Orders
  const filteredOrders = [...orders]
    .filter(order => 
      order.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.target.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = (key: keyof Order) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Real-time Simulation
  const simulateProgress = () => {
    setOrders(prev => prev.map(order => 
      order.status === "In Progress" 
        ? { ...order, status: Math.random() > 0.5 ? "Completed" : "In Progress" } 
        : order
    ));
    toast.success("Orders updated in real-time!");
  };

  // Export CSV
  const exportToCSV = () => {
    const headers = ['ID', 'Service', 'Target', 'Quantity', 'Status', 'Spent', 'Date'];
    const csvContent = [
      headers.join(','),
      ...filteredOrders.map(o => [o.id, o.service, `"${o.target}"`, o.quantity, o.status, o.spent, o.date].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `joyjet-orders-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    toast.success("Report exported successfully!");
  };

  // Fund Wallet (Simulated - Stripe ready)
  const fundWallet = (amount: number) => {
    setWalletBalance(prev => parseFloat((prev + amount).toFixed(2)));
    toast.success(`Wallet funded with $${amount}`);
    // TODO: Replace with real Stripe Checkout
  };

  // Charts Data
  const spendingData = [
    { week: 'Week 1', spent: 120 },
    { week: 'Week 2', spent: 280 },
    { week: 'Week 3', spent: 195 },
    { week: 'Week 4', spent: 410 },
  ];

  const statusData = [
    { name: 'Completed', value: orders.filter(o => o.status === 'Completed').length },
    { name: 'In Progress', value: orders.filter(o => o.status === 'In Progress').length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-slate-400">Real-time control over your growth</p>
        </div>
        <div className="flex gap-3">
          <button onClick={simulateProgress} className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700">
            <RefreshCw size={16} /> Simulate Real-time
          </button>
          <button onClick={exportToCSV} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-700">
            <Download size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* Wallet & Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2"><Wallet className="text-emerald-400" /> Wallet Balance</div>
          <div className="text-4xl font-semibold">${walletBalance.toFixed(2)}</div>
          <div className="flex gap-2 mt-4">
            <button onClick={() => fundWallet(50)} className="text-xs px-3 py-1 bg-emerald-600 rounded">+ $50</button>
            <button onClick={() => fundWallet(100)} className="text-xs px-3 py-1 bg-emerald-600 rounded">+ $100</button>
            <button onClick={() => fundWallet(250)} className="text-xs px-3 py-1 bg-emerald-600 rounded">+ $250</button>
          </div>
        </div>
        {/* Add more stat cards here */}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-slate-800">
        {(['overview', 'orders', 'analytics', 'team'] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 font-medium capitalize ${activeTab === tab ? 'border-b-2 border-blue-500 text-white' : 'text-slate-400'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* ORDERS TAB */}
      {activeTab === 'orders' && (
        <div>
          <div className="flex justify-between mb-4">
            <input id="order-search" type="text" placeholder="Search orders... (Press /)" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 w-80" />
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-800 text-left text-sm text-slate-400">
                  {['service', 'target', 'quantity', 'status', 'spent', 'date'].map(key => (
                    <th key={key} onClick={() => handleSort(key as keyof Order)} className="px-6 py-4 cursor-pointer hover:text-white">
                      {key.toUpperCase()} {sortConfig.key === key && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id} className="table-row border-b border-slate-800 last:border-0">
                    <td className="px-6 py-4 font-medium">{order.service}</td>
                    <td className="px-6 py-4 text-slate-400">{order.target}</td>
                    <td className="px-6 py-4">{order.quantity.toLocaleString()}</td>
                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs ${order.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>{order.status}</span></td>
                    <td className="px-6 py-4">${order.spent}</td>
                    <td className="px-6 py-4 text-slate-400">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ANALYTICS TAB with Recharts */}
      {activeTab === 'analytics' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Weekly Spending</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="spent" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-4">Order Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8">
                  {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Team Tab (Simulated) */}
      {activeTab === 'team' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center">
          <Users className="mx-auto mb-4 text-blue-400" size={48} />
          <h3 className="text-2xl font-semibold mb-2">Team Access</h3>
          <p className="text-slate-400 mb-6">Invite team members and manage roles (coming in next update)</p>
          <button className="px-6 py-3 bg-blue-600 rounded-xl">Invite Team Member</button>
        </div>
      )}
    </div>
  );
}