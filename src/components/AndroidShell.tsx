import React, { useState, useEffect } from 'react';
import { Wifi, Battery, Volume2, Signal, ShieldCheck, Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../types';

interface AndroidShellProps {
  children: React.ReactNode;
  theme: ThemeMode;
  onThemeToggle: () => void;
  isPremium: boolean;
}

export default function AndroidShell({ children, theme, onThemeToggle, isPremium }: AndroidShellProps) {
  const [time, setTime] = useState<string>('');
  const [batteryLevel, setBatteryLevel] = useState<number>(87);
  const [isCharging, setIsCharging] = useState<boolean>(false);

  useEffect(() => {
    // Update real time
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);

    // Read real battery if possible
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        setBatteryLevel(Math.round(battery.level * 100));
        setIsCharging(battery.charging);

        battery.addEventListener('levelchange', () => {
          setBatteryLevel(Math.round(battery.level * 100));
        });
        battery.addEventListener('chargingchange', () => {
          setIsCharging(battery.charging);
        });
      }).catch(() => {});
    }

    return () => clearInterval(interval);
  }, []);

  return (
    <div id="app-viewport-wrapper" className="min-h-screen bg-[#01040f] flex flex-col items-center justify-center p-0 md:p-6 transition-colors duration-500 overflow-x-hidden relative">
      {/* Decorative background light leaks */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative desktop information card alongside the phone on wider monitors */}
      <div className="hidden lg:flex flex-col max-w-xs fixed left-8 xl:left-20 top-24 space-y-6 text-slate-300 pointer-events-auto">
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="flex items-center space-x-2 text-cyan-400 font-bold tracking-wide">
            <ShieldCheck className="w-6 h-6 animate-pulse" />
            <span className="text-sm font-mono uppercase">WiFi INSPECTOR PRO</span>
          </div>
          <h2 className="text-xl font-bold text-white mt-3">Interactive Android Suite</h2>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Running in professional live-diagnostics mode. Experience native responsive gestures, scanning algorithms, speed tests and diagnostic simulations in real time.
          </p>

          <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Security Suite:</span>
              <span className="text-emerald-400 font-medium">Ready</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Network Telemetry:</span>
              <span className="text-emerald-400 font-medium">Synced</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Status:</span>
              <span className="text-cyan-400 font-mono">ADMIN_MODE_ON</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 text-xs text-slate-400 backdrop-blur-sm">
          <span className="font-semibold text-slate-300 block mb-1">💡 Interactive Simulation Tips</span>
          Try running the <strong className="text-cyan-400">Speed Test</strong> to view diagnostic pacing, or click <strong className="text-cyan-400">WiFi Scanner</strong> for complete real-time signal calculations across overlapping local channels.
        </div>
      </div>

      {/* Actual Device Shell */}
      <div 
        id="android-device-shell"
        className={`relative w-full max-w-md md:h-[840px] md:aspect-[9/19.5] md:rounded-[44px] md:shadow-[0_0_80px_rgba(0,0,0,0.85)] md:ring-12 md:ring-slate-900 bg-[#020617] flex flex-col overflow-hidden transition-all duration-300 border-0 md:border-2 md:border-slate-850`}
      >
        {/* Device hardware components - Speaker, Notch (only on desktop mock layout) */}
        <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-8 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center">
          {/* Glass lens */}
          <div className="w-3.5 h-3.5 bg-slate-950 rounded-full border border-slate-800 flex items-center justify-center mr-6">
            <div className="w-1 h-1 bg-blue-900 rounded-full animate-pulse" />
          </div>
          {/* Speaker grill */}
          <div className="w-14 h-1 bg-slate-800 rounded-full" />
        </div>

        {/* Dynamic Status Bar */}
        <div 
          id="android-status-bar"
          className={`flex items-center justify-between px-6 pt-3 pb-2 select-none z-40 text-xs font-semibold tracking-wide ${
            theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-950'
          } border-b ${theme === 'dark' ? 'border-white/5' : 'border-slate-150'}`}
        >
          {/* Carrier Name / Time */}
          <div className="flex items-center space-x-1.5 font-sans">
            <span className="text-[11px] font-bold text-cyan-400 font-mono tracking-wider">NET_PRO</span>
            {isPremium && (
              <span className="bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-bold text-[9px] px-1 rounded-sm uppercase tracking-tighter">
                PRO
              </span>
            )}
          </div>

          {/* Centered Notch spacer on mobile, let the clock sit nicely */}
          <div className="hidden md:block w-12" />

          {/* Icons & Battery */}
          <div className="flex items-center space-x-2">
            <span>{time || "12:00 PM"}</span>
            <div className="flex items-center space-x-1">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5 text-cyan-400" />
              <div className="flex items-center space-x-0.5">
                <Battery className={`w-4 h-4 ${isCharging ? 'text-amber-400' : ''}`} />
                <span className="text-[10px]">{batteryLevel}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main interactive viewport container */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative w-full">
          {children}
        </div>

        {/* Android bottom system navigation bar */}
        <div 
          id="android-nav-bar"
          className={`flex items-center justify-center py-2 relative z-40 ${
            theme === 'dark' ? 'bg-[#020617]/95' : 'bg-slate-50/90'
          } border-t ${theme === 'dark' ? 'border-white/5' : 'border-slate-200/50'}`}
        >
          <div className="w-32 h-[5px] rounded-full bg-slate-500/60" />
        </div>
      </div>
    </div>
  );
}
