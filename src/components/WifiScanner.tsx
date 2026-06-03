import React, { useState, useEffect } from 'react';
import { Compass, Wifi, Radio, Shield, HelpCircle, RefreshCw, Layers, Sparkles, Filter } from 'lucide-react';
import { WifiNetwork } from '../types';
import { getSignalLabel } from '../utils/networkUtils';

interface WifiScannerProps {
  theme: 'dark' | 'light';
  networks: WifiNetwork[];
  onScanProgress: () => void;
  isScanning: boolean;
  onSelectNetwork: (net: WifiNetwork) => void;
}

export default function WifiScanner({
  theme,
  networks,
  onScanProgress,
  isScanning,
  onSelectNetwork,
}: WifiScannerProps) {
  const [activeBand, setActiveBand] = useState<'all' | '2.4' | '5'>('all');
  const [securityFilter, setSecurityFilter] = useState<'all' | 'secure' | 'open'>('all');

  // Trigger auto scanner loop on Mount
  useEffect(() => {
    if (networks.length === 0) {
      onScanProgress();
    }
  }, []);

  // Filter networks based on toggles
  const filteredNetworks = networks.filter((net) => {
    const matchesBand = 
      activeBand === 'all' || 
      (activeBand === '2.4' && net.frequency === 2.4) || 
      (activeBand === '5' && net.frequency === 5);

    const matchesSecurity = 
      securityFilter === 'all' ||
      (securityFilter === 'secure' && net.security !== 'Open') ||
      (securityFilter === 'open' && net.security === 'Open');

    return matchesBand && matchesSecurity;
  });

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Tab Title */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
            Active Spectrum Scan
          </span>
          <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
            WiFi Scanner
          </h2>
        </div>
        
        <button
          onClick={onScanProgress}
          disabled={isScanning}
          className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-cyan-500 hover:bg-cyan-600 border border-cyan-400/20 text-slate-950 transition-all flex items-center space-x-1 shadow-md cursor-pointer disabled:opacity-55"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'Scanning...' : 'Scan Now'}</span>
        </button>
      </div>

      {/* Modern Rotating Radar Sweep Simulator */}
      <div className={`p-4 rounded-3xl border mb-6 flex flex-col items-center relative overflow-hidden ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-50 border-slate-100 shadow-sm'
      }`}>
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] bg-[size:16px_16px] opacity-10" />

        {/* Dynamic Radar Container */}
        <div className="relative w-48 h-48 rounded-full border border-slate-800/80 flex items-center justify-center overflow-hidden my-2 shadow-[inset_0_0_20px_rgba(0,240,255,0.05)] bg-slate-950">
          
          {/* Radial concentric grids */}
          <div className="absolute w-[80%] h-[80%] rounded-full border border-cyan-500/10" />
          <div className="absolute w-[55%] h-[55%] rounded-full border border-purple-500/10" />
          <div className="absolute w-[30%] h-[30%] rounded-full border border-cyan-500/10" />
          
          {/* Quadrant crosshair lines */}
          <div className="absolute w-full h-[1px] bg-cyan-500/10" />
          <div className="absolute h-full w-[1px] bg-cyan-500/10" />

          {/* Radar Sweep Line (Active rotation only when scanning) */}
          <div 
            className={`absolute top-0 left-0 w-full h-full origin-center ${
              isScanning ? 'animate-[spin_4s_linear_infinite]' : 'opacity-30 rotate-45'
            }`}
            style={{
              background: 'conic-gradient(from 0deg, rgba(6, 182, 212, 0.25) 0deg, rgba(6, 182, 212, 0) 90deg, transparent 360deg)'
            }}
          />

          {/* Render target blips reflecting the actual scanned networks */}
          {networks.slice(0, 6).map((net, i) => {
            // Distribute networks around center coordinates using index angles
            const angle = (i * 360) / 6 + (isScanning ? 5 : 0);
            const radius = 25 + (Math.abs(net.signalStrength + 40) * 1.5); // weak signal means outer edge
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <div
                key={net.id}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
                className={`absolute w-2 h-2 rounded-full cursor-pointer transition-all duration-700 ${
                  net.isCurrent 
                    ? 'bg-emerald-400 shadow-[0_0_8px_#10b981] animate-pulse w-3 h-3' 
                    : net.frequency === 5 
                      ? 'bg-cyan-400 shadow-[0_0_6px_#06b6d4]' 
                      : 'bg-purple-400 shadow-[0_0_6px_#8b5cf6]'
                }`}
                title={`${net.ssid} (${net.signalStrength} dBm)`}
                onClick={() => onSelectNetwork(net)}
              />
            );
          })}

          {/* Centered device core */}
          <div className="absolute w-5 h-5 rounded-full bg-slate-900 border-2 border-cyan-400 flex items-center justify-center shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          </div>
        </div>

        <p className="text-[10px] text-slate-400 font-mono mt-1 text-center font-semibold">
          {isScanning 
            ? 'Scanning multi-channel beacons...' 
            : `Scan finalized • Detected ${networks.length} access points`}
        </p>
      </div>

      {/* Advanced Filter Tabs */}
      <div className="flex flex-col space-y-2 mb-4">
        {/* Band filter */}
        <div className={`flex items-center space-x-1 p-1 rounded-xl border ${
          theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-200 border-slate-300'
        }`}>
          <button
            onClick={() => setActiveBand('all')}
            className={`flex-1 text-[10px] font-bold py-1 px-2 rounded-lg cursor-pointer transition-all ${
              activeBand === 'all' 
                ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Bands ({networks.length})
          </button>
          <button
            onClick={() => setActiveBand('2.4')}
            className={`flex-1 text-[10px] font-bold py-1 px-2 rounded-lg cursor-pointer transition-all ${
              activeBand === '2.4' 
                ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            2.4 GHz ({networks.filter((n) => n.frequency === 2.4).length})
          </button>
          <button
            onClick={() => setActiveBand('5')}
            className={`flex-1 text-[10px] font-bold py-1 px-2 rounded-lg cursor-pointer transition-all ${
              activeBand === '5' 
                ? 'bg-cyan-500 text-slate-950 shadow-sm' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            5 GHz ({networks.filter((n) => n.frequency === 5).length})
          </button>
        </div>

        {/* Security Filter options */}
        <div className="flex items-center justify-between text-[11px] px-1 text-slate-400">
          <div className="flex items-center space-x-1">
            <Filter className="w-3 h-3 text-slate-500" />
            <span className="font-semibold font-mono uppercase text-[9px] tracking-wider text-slate-500">Security Gate</span>
          </div>
          <div className="flex items-center space-x-3 font-mono">
            <button 
              onClick={() => setSecurityFilter('all')}
              className={`hover:text-slate-200 cursor-pointer ${securityFilter === 'all' ? 'text-cyan-400 font-bold underline underline-offset-2' : ''}`}
            >
              All
            </button>
            <button 
              onClick={() => setSecurityFilter('secure')}
              className={`hover:text-slate-200 cursor-pointer ${securityFilter === 'secure' ? 'text-cyan-400 font-bold underline underline-offset-2' : ''}`}
            >
              Secure Only
            </button>
            <button 
              onClick={() => setSecurityFilter('open')}
              className={`hover:text-slate-200 cursor-pointer ${securityFilter === 'open' ? 'text-cyan-400 font-bold underline underline-offset-2' : ''}`}
            >
              Open/Unsecured
            </button>
          </div>
        </div>
      </div>

      {/* Target Networks Scanned Feed */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Scanned Access Points ({filteredNetworks.length})
      </h3>

      <div className="space-y-2.5 max-h-[300px] overflow-y-auto no-scrollbar pr-0.5">
        {filteredNetworks.map((net) => {
          const sig = getSignalLabel(net.signalStrength);
          
          return (
            <div
              key={net.id}
              onClick={() => onSelectNetwork(net)}
              className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                net.isCurrent 
                  ? 'border-emerald-500/40 bg-emerald-500/5 hover:bg-emerald-500/10' 
                  : theme === 'dark' 
                    ? 'glass-effect-dark hover:bg-white/[0.08] hover:border-white/25' 
                    : 'bg-white border-slate-150 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <div className="flex items-center space-x-3.5 min-w-0">
                {/* Simulated Signal Icon with responsive color bars */}
                <div className={`p-2.5 rounded-xl flex items-center justify-center relative ${
                  net.isCurrent 
                    ? 'bg-emerald-500/10 text-emerald-400' 
                    : net.frequency === 5 
                      ? 'bg-cyan-500/10 text-cyan-400' 
                      : 'bg-purple-500/10 text-purple-400'
                }`}>
                  <Wifi className="w-5 h-5" />
                  <span className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-slate-950 border border-white/5 text-[7px] font-extrabold font-mono text-slate-400 leading-none">
                    {net.frequency === 5 ? '5G' : '2.4G'}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center space-x-1.5">
                    <p className="font-extrabold text-xs truncate max-w-[140px] text-slate-100 dark:text-slate-100 text-slate-900 leading-none">
                      {net.ssid}
                    </p>
                    {net.isCurrent && (
                      <span className="text-[8px] bg-emerald-500/20 text-emerald-300 font-extrabold px-1 rounded uppercase tracking-tighter">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  
                  {/* Access details */}
                  <div className="flex items-center space-x-2 mt-1 text-[10px] text-slate-500 font-mono">
                    <span>Ch {net.channel}</span>
                    <span>•</span>
                    <span className="truncate max-w-[110px]">{net.vendor}</span>
                    <span>•</span>
                    <span>{net.security}</span>
                  </div>
                </div>
              </div>

              {/* Signals strength dbi rating */}
              <div className="text-right flex flex-col items-end shrink-0">
                <span className={`text-xs font-mono font-bold ${
                  net.signalStrength >= -55 
                    ? 'text-emerald-400' 
                    : net.signalStrength >= -70 
                      ? 'text-cyan-400' 
                      : net.signalStrength >= -85 
                        ? 'text-amber-400' 
                        : 'text-rose-400'
                }`}>
                  {net.signalStrength} dBm
                </span>
                <span className="text-[9px] text-slate-400 font-bold font-sans mt-0.5 truncate max-w-[90px]">
                  {sig.text}
                </span>
              </div>
            </div>
          );
        })}

        {filteredNetworks.length === 0 && (
          <div className="p-10 rounded-2xl border border-slate-800 text-center text-slate-500 font-sans">
            <Radio className="w-8 h-8 mx-auto mb-2 opacity-40 animate-pulse text-purple-400" />
            <p className="text-xs font-semibold">No signals correspond to filters</p>
            <button 
              onClick={() => { setActiveBand('all'); setSecurityFilter('all'); }}
              className="text-[10px] text-cyan-400 font-bold mt-1 hover:underline cursor-pointer"
            >
              Reset active filters
            </button>
          </div>
        )}
      </div>

      {/* Pro upgrade shortcut */}
      <p className="text-[10px] text-slate-500 mt-4 leading-normal text-center bg-slate-950/20 py-2 px-3 rounded-lg border border-slate-800/40">
        📌 <strong>Spectral Precision Mode:</strong> Signal calculations are computed via multi-beacons RSSI matching to isolate client multipath noise.
      </p>

    </div>
  );
}
