'use client';
import { useState, useEffect } from 'react';
import { Settings, DollarSign, Bell, User as UserIcon, Shield, Save, Loader2 } from 'lucide-react';
import { useSession } from 'next-auth/react';

export default function SettingsPage() {
  const { data: session } = useSession();
  const [unitRate, setUnitRate] = useState(0.12);
  const [budget, setBudget] = useState(100);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSettings();
  }, []);

  async function fetchSettings() {
    try {
      const res = await fetch('/api/user/settings');
      const data = await res.json();
      if (!data.error) {
        setUnitRate(data.unitRate || 0.12);
        setBudget(data.monthlyBudget || 100);
      }
    } catch (err) {
      console.error('Failed to fetch settings:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const res = await fetch('/api/user/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ unitRate: parseFloat(unitRate), monthlyBudget: parseFloat(budget) }),
      });
      const data = await res.json();
      if (!data.error) {
        setMessage({ type: 'success', text: 'Settings saved successfully!' });
      } else {
        setMessage({ type: 'error', text: 'Failed to save settings.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'An error occurred.' });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  }

  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <Loader2 className="animate-spin text-indigo-500" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl pb-12">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-white">Settings</h2>
        <p className="text-slate-400">Configure your EnergySense preferences</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {/* Billing Settings */}
        <section className="glass-card p-8 bg-[#0a0a20]/60">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
              <DollarSign size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Billing & Calculation</h3>
          </div>
          
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Unit Rate ($ / kWh)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                  <input 
                    type="number" 
                    step="0.01"
                    className="w-full pl-8 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-indigo-500 focus:outline-none transition-all font-bold"
                    value={unitRate}
                    onChange={(e) => setUnitRate(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-500">This rate will be used for all cost predictions and history calculations.</p>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Monthly Budget Limit</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                  <input 
                    type="number"
                    className="w-full pl-8 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-indigo-500 focus:outline-none transition-all font-bold"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  />
                </div>
                <p className="text-xs text-slate-500">Get alerts when your consumption exceeds this amount.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Account Info */}
        <section className="glass-card p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
              <UserIcon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white">Account Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 opacity-75">
            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                <input 
                  type="text" 
                  disabled
                  value={session?.user?.name || ''}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 cursor-not-allowed"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                <input 
                  type="email" 
                  disabled
                  value={session?.user?.email || ''}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-400 cursor-not-allowed"
                />
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between pt-4">
          <div className="flex-1">
             {message.text && (
              <div className={`text-sm font-bold animate-in fade-in slide-in-from-left-2 ${message.type === 'success' ? 'text-green-400' : 'text-rose-400'}`}>
                {message.text}
              </div>
            )}
          </div>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-10 py-4 rounded-2xl bg-indigo-600 text-white font-bold shadow-2xl shadow-indigo-500/40 hover:bg-indigo-500 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {saving ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
