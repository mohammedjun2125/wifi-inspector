import React, { useState } from 'react';
import { Sun, Moon, Bell, Shield, Languages, Award, ShieldAlert, Sparkles, CheckCircle, CreditCard, ChevronRight, HardDrive } from 'lucide-react';
import { AppSettings, Language } from '../types';

interface SettingsProps {
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
  settings: AppSettings;
  onUpdateSettings: (updater: Partial<AppSettings>) => void;
}

export default function Settings({ theme, onThemeToggle, settings, onUpdateSettings }: SettingsProps) {
  const [activePlan, setActivePlan] = useState<'monthly' | 'yearly'>('monthly');
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'ja', label: '日本語' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment clearing
    setTimeout(() => {
      setIsProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        onUpdateSettings({ isPremium: true });
        setCheckoutModalOpen(false);
        setSuccess(false);
      }, 1500);
    }, 1800);
  };

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="mb-6">
        <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
          Inspection Suite Preferences
        </span>
        <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
          Settings
        </h2>
      </div>

      {/* Basic Settings Blocks */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Interactivity & Aesthetics
      </h3>

      <div className={`p-4 rounded-2xl border mb-6 space-y-4.5 ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        {/* Toggle Dark Mode */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3.5 text-xs">
            {theme === 'dark' ? (
              <Moon className="w-5 h-5 text-cyan-400" />
            ) : (
              <Sun className="w-5 h-5 text-amber-500" />
            )}
            <div>
              <p className="font-extrabold text-slate-200">Device Visual Theme</p>
              <p className="text-[10px] text-slate-500 font-medium">Dark mode reduces eye strain</p>
            </div>
          </div>
          <button
            onClick={onThemeToggle}
            className={`w-11 h-6 rounded-full p-0.5 transition-all outline-none cursor-pointer flex items-center ${
              theme === 'dark' ? 'bg-cyan-500 justify-end' : 'bg-slate-300 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-md transform transition-all" />
          </button>
        </div>

        {/* Change Language Selector */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3.5 text-xs">
            <Languages className="w-5 h-5 text-purple-400" />
            <div>
              <p className="font-extrabold text-slate-200">System Language</p>
              <p className="text-[10px] text-slate-500 font-medium">Overrides telemetry translations</p>
            </div>
          </div>
          <select
            value={settings.language}
            onChange={(e) => onUpdateSettings({ language: e.target.value as Language })}
            className="bg-slate-950 border border-slate-800 text-slate-300 rounded-lg p-1.5 px-2 text-xs font-semibold focus:outline-none focus:border-cyan-400 cursor-pointer text-slate-200"
          >
            {languages.map((l: any) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>

        {/* Notification Sound Toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3.5 text-xs">
            <Bell className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="font-extrabold text-slate-200">BSSID Signals Alerts</p>
              <p className="text-[10px] text-slate-500 font-medium">Sounds notifications when poor dbm is hit</p>
            </div>
          </div>
          <button
            onClick={() => onUpdateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
            className={`w-11 h-6 rounded-full p-0.5 transition-all outline-none cursor-pointer flex items-center ${
              settings.notificationsEnabled ? 'bg-cyan-500 justify-end' : 'bg-slate-300 justify-start'
            }`}
          >
            <span className="w-5 h-5 rounded-full bg-white shadow-md transform transition-all" />
          </button>
        </div>
      </div>

      {/* Subscription Pricing block or active indicator */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        WiFi Inspector Licensing
      </h3>

      {settings.isPremium ? (
        /* Unlocked Premium state card */
        <div className="p-4 rounded-3xl bg-gradient-to-tr from-amber-400/20 via-amber-500/5 to-slate-950 border border-amber-400/40 relative overflow-hidden mb-6">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-400/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-400 text-slate-950 rounded-2xl">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-black text-white uppercase tracking-wider">Premium Access Activated</h4>
              <p className="text-[10px] text-amber-400 font-bold font-mono uppercase mt-0.5">Subscriber Tier: LIFETIME PRO</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-400 leading-snug mt-3">
            AdMob sponsor banners removed permanently, 5GHz spectrum isolation enabled, and micro-packet collision telemetry activated.
          </p>

          <button
            onClick={() => onUpdateSettings({ isPremium: false })}
            className="mt-3.5 text-[10px] text-rose-400 hover:underline block font-mono font-bold"
          >
            [DANGER: Mock downgrade license back to Free tier]
          </button>
        </div>
      ) : (
        /* Premium Upgrade purchase tier matrix */
        <div className={`p-4 rounded-3xl border mb-6 ${
          theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center space-x-1.5 text-amber-400">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold font-sans">Premium Upgrade Options</span>
            </div>
            <span className="text-[8px] bg-slate-800 text-slate-500 font-mono font-bold uppercase py-0.5 px-1 rounded">
              Secured Checkout
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4 select-none">
            {/* Plan selector 1 */}
            <div 
              onClick={() => setActivePlan('monthly')}
              className={`p-3 rounded-2xl border cursor-pointer transition-all ${
                activePlan === 'monthly' 
                  ? 'border-amber-400 bg-amber-400/10' 
                  : 'border-slate-800 bg-slate-950/20 text-slate-400'
              }`}
            >
              <span className="font-extrabold text-[10px] block font-mono uppercase tracking-widest text-slate-400">Monthly Pass</span>
              <span className="text-lg font-black text-white block mt-1">$2.49 <span className="text-xs font-normal text-slate-500">/mo</span></span>
              <p className="text-[9px] text-slate-500 mt-1 leading-tight">Access essential multi-spectral scans</p>
            </div>

            {/* Plan selector 2 */}
            <div 
              onClick={() => setActivePlan('yearly')}
              className={`p-3 rounded-2xl border cursor-pointer transition-all relative ${
                activePlan === 'yearly' 
                  ? 'border-amber-400 bg-amber-400/10' 
                  : 'border-slate-800 bg-slate-950/20 text-slate-400'
              }`}
            >
              <span className="bg-amber-400 text-slate-950 font-extrabold text-[7px] tracking-wider uppercase rounded px-1 absolute -top-2 right-2 leading-none py-1">BEST SALE</span>
              <span className="font-extrabold text-[10px] block font-mono uppercase tracking-widest text-slate-400">Full Annual VIP</span>
              <span className="text-lg font-black text-white block mt-1">$14.99 <span className="text-xs font-normal text-slate-500">/yr</span></span>
              <p className="text-[9px] text-slate-500 mt-1 leading-tight">Save 50% • Lifetime diagnostics</p>
            </div>
          </div>

          <button
            onClick={() => setCheckoutModalOpen(true)}
            className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-950 rounded-xl text-xs font-black transition-all flex items-center justify-center space-x-1.5 cursor-pointer shadow-lg shadow-amber-400/10"
          >
            <CreditCard className="w-4 h-4" />
            <span>Unlock Inspector Pro Premium</span>
          </button>
        </div>
      )}

      {/* Privacy policies segment */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Privacy & Compliance
      </h3>
      <div className={`p-4 rounded-2xl border space-y-3.5 block mb-4 ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        <div className="flex items-center justify-between text-xs cursor-pointer hover:text-white transition-colors">
          <span className="text-slate-400 flex items-center space-x-2">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>GDPR / CCPA Policy Statement</span>
          </span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </div>
        <div className="flex items-center justify-between text-xs border-t border-slate-800/10 dark:border-white/5 pt-3 cursor-pointer hover:text-white transition-colors">
          <span className="text-slate-400 flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-purple-400" />
            <span>Legal Disclaimer & Safety Bounds</span>
          </span>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* Mock payment modal overlay */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-sm rounded-[24px] bg-slate-900 border border-slate-800 p-6 flex flex-col text-slate-100">
            
            <div className="flex items-center space-x-2 text-amber-400 font-bold mb-4">
              <Award className="w-6 h-6" />
              <span className="text-sm uppercase tracking-wider font-mono">Mock Payment Clearinghouse</span>
            </div>

            {success ? (
              <div className="py-8 flex flex-col items-center text-center">
                <CheckCircle className="w-16 h-16 text-emerald-400 mb-3 animate-bounce" />
                <h4 className="text-base font-bold text-white">License Unlocked!</h4>
                <p className="text-xs text-slate-400 mt-2">Clearing signature index... Welcome onboard.</p>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                <p className="text-xs text-slate-400">
                  You are subscribing to the <strong className="text-white uppercase font-bold">{activePlan} subscription</strong> tier at <strong className="text-white">{activePlan === 'monthly' ? '$2.49/mo' : '$14.99/yr'}</strong>.
                </p>

                <div>
                  <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-700"
                  />
                </div>

                <div>
                  <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="e.g. 4000 1234 5678 9010"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block mb-1">Expiry</label>
                    <input
                      type="text"
                      required
                      placeholder="12 / 29"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-700 text-center"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold font-mono text-slate-500 uppercase block mb-1">CVV / Security</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      placeholder="***"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-700 text-center"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center space-x-2">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 font-extrabold text-xs text-white rounded-xl transition-all cursor-pointer"
                  >
                    {isProcessing ? 'Processing Transaction...' : 'Verify & Authorize'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    className="py-2 px-4 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
