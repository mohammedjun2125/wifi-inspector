import React from 'react';
import { Wifi, Zap, Compass, RefreshCw, Smartphone, Globe, Shield, Activity, Share2, Award, ChevronRight } from 'lucide-react';
import { WifiNetwork, ClientNetworkInfo, SpeedTestResult } from '../types';
import { convertDbmToScore, getSignalLabel } from '../utils/networkUtils';

interface HomeDashboardProps {
  theme: 'dark' | 'light';
  clientInfo: ClientNetworkInfo;
  currentNetwork: WifiNetwork | null;
  onNavigateTab: (tab: string) => void;
  speedTestHistory: SpeedTestResult[];
  isPremium: boolean;
  onRefreshClientInfo: () => void;
  isLoadingInfo: boolean;
}

export default function HomeDashboard({
  theme,
  clientInfo,
  currentNetwork,
  onNavigateTab,
  speedTestHistory,
  isPremium,
  onRefreshClientInfo,
  isLoadingInfo,
}: HomeDashboardProps) {
  // Compute score out of 100 based on active connected network signal (or standard defaults)
  const score = currentNetwork ? convertDbmToScore(currentNetwork.signalStrength) : 0;
  const rating = currentNetwork ? getSignalLabel(currentNetwork.signalStrength) : { text: 'Disconnected', color: 'text-rose-500', bg: 'bg-rose-500/10' };

  // Quick Action Buttons config
  const actions = [
    { id: 'scanner', label: 'Scanner', icon: Compass, color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10' },
    { id: 'speedtest', label: 'Speed Test', icon: Zap, color: 'text-purple-400 border-purple-500/20 bg-purple-500/5 hover:bg-purple-500/10' },
    { id: 'analysis', label: 'Network Pro', icon: Shield, color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10' },
    { id: 'qr', label: 'QR Share', icon: Share2, color: 'text-amber-400 border-amber-500/20 bg-amber-500/5 hover:bg-amber-500/10' },
  ];

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Dynamic Header */}
      <div className="flex items-center justify-between mt-1 mb-6">
        <div>
          <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
            Diagnostics Engine v4.9
          </span>
          <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
            Dashboard
          </h2>
        </div>
        
        <button
          onClick={onRefreshClientInfo}
          disabled={isLoadingInfo}
          className={`p-2.5 rounded-xl border ${
            theme === 'dark' 
              ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800' 
              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          } transition-all shadow-sm flex items-center justify-center`}
        >
          <RefreshCw className={`w-4 h-4 ${isLoadingInfo ? 'animate-spin text-cyan-400' : ''}`} />
        </button>
      </div>

      {/* Connection Quality Semi-Gauge Card */}
      <div className={`p-5 rounded-3xl border mb-6 relative overflow-hidden ${
        theme === 'dark' ? 'glass-effect-dark' : 'glass-effect-light'
      }`}>
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono mb-2">
            Connection Quality Index
          </span>
          
          {/* Circular dial container */}
          <div className="relative w-44 h-28 flex items-center justify-center overflow-hidden">
            {/* Background semi-circle track */}
            <svg className="absolute top-0" width="160" height="100" viewBox="0 0 160 100">
              <path
                d="M 10 90 A 70 70 0 0 1 150 90"
                fill="none"
                stroke={theme === 'dark' ? '#1e293b' : '#e2e8f0'}
                strokeWidth="11"
                strokeLinecap="round"
              />
              {/* Colored active score level */}
              <path
                d="M 10 90 A 70 70 0 0 1 150 90"
                fill="none"
                stroke="url(#cyan-emerald-grad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="220"
                strokeDashoffset={220 - (score / 100) * 220}
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="cyan-emerald-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>

            {/* Centered Score Label Details */}
            <div className="absolute bottom-1 text-center">
              <span className="text-4xl font-extrabold tracking-tighter text-white font-sans drop-shadow-md">
                {score}
              </span>
              <span className="text-xs text-slate-400 font-bold font-mono">/100</span>
            </div>
          </div>

          <div className="mt-2 flex flex-col items-center">
            {currentNetwork ? (
              <>
                <div className={`p-1 px-3.5 rounded-full text-[11px] font-extrabold ${rating.bg} ${rating.color} border border-cyan-500/10 flex items-center space-x-1 uppercase tracking-wide`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 status-pulse" />
                  <span>{rating.text}</span>
                </div>
                <h3 className="text-sm font-bold text-center mt-2.5 truncate font-sans tracking-tight">
                  SSID: &quot;{currentNetwork.ssid}&quot;
                </h3>
              </>
            ) : (
              <span className="text-rose-500 text-xs font-bold font-mono">WiFi Interface Offline</span>
            )}
          </div>
        </div>

        {/* Dynamic Connected details strip */}
        {currentNetwork && (
          <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-slate-800/10 dark:border-white/5 text-center">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-medium">Frequency</span>
              <span className="text-xs font-bold text-slate-300 font-mono mt-0.5">
                {currentNetwork.frequency} GHz
              </span>
            </div>
            <div className="flex flex-col border-x border-slate-800/10 dark:border-white/5">
              <span className="text-[10px] text-slate-500 font-medium">Channel</span>
              <span className="text-xs font-bold text-slate-300 font-mono mt-0.5">
                Ch {currentNetwork.channel}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-medium">Signal (dBm)</span>
              <span className="text-xs font-bold text-emerald-400 font-mono mt-0.5">
                {currentNetwork.signalStrength} dBm
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Network Hardware & Telemetry Details Container */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Active Connection Telemetry
      </h3>
      <div className={`p-4 rounded-2xl border mb-6 space-y-3.5 ${
        theme === 'dark' ? 'glass-effect-dark shadow-lg shadow-cyan-500/[0.02]' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center space-x-1.5">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>Public IPv4 Address</span>
          </span>
          <span className="font-mono font-bold text-slate-200">{clientInfo.ip}</span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center space-x-1.5">
            <Smartphone className="w-3.5 h-3.5 text-purple-400" />
            <span>Gateway / Internal IP</span>
          </span>
          <span className="font-mono font-bold text-slate-200">{clientInfo.internalIp}</span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center space-x-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-400" />
            <span>Broadband Operator / ISP</span>
          </span>
          <span className="text-right font-medium max-w-[180px] truncate text-slate-200 font-sans">
            {clientInfo.isp}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center space-x-1.5">
            <Shield className="w-3.5 h-3.5 text-amber-500" />
            <span>Security Mechanism</span>
          </span>
          <span className="font-mono font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-[10px] border border-emerald-500/20">
            {currentNetwork?.security || 'WPA2-AES'}
          </span>
        </div>
      </div>

      {/* Quick Action Buttons Grid */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Recommended Operations
      </h3>
      <div className="grid grid-cols-4 gap-2.5 mb-6">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <button
              key={act.id}
              onClick={() => onNavigateTab(act.id)}
              className={`p-3 rounded-2xl border flex flex-col items-center justify-center text-center transition-all cursor-pointer ${act.color}`}
            >
              <div className="p-2 bg-slate-900/10 rounded-xl mb-1.5">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold font-sans tracking-tight">{act.label}</span>
            </button>
          );
        })}
      </div>

      {/* Speed & Logs History Feed */}
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 font-mono">
          Recent Speed Tests Log
        </h3>
        {speedTestHistory.length > 0 && (
          <button 
            onClick={() => onNavigateTab('speedtest')}
            className="text-[10px] font-bold text-cyan-400 flex items-center hover:underline cursor-pointer"
          >
            <span>History ({speedTestHistory.length})</span>
            <ChevronRight className="w-3 h-3 ml-0.5" />
          </button>
        )}
      </div>

      {speedTestHistory.length > 0 ? (
        <div className="space-y-2">
          {speedTestHistory.slice(0, 3).map((hist) => (
            <div 
              key={hist.id} 
              className={`p-3 rounded-xl border flex items-center justify-between ${
                theme === 'dark' ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-100 shadow-sm'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                  <Zap className="w-3.5 h-3.5" />
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="text-[11px] font-bold text-slate-300 font-sans">
                      {hist.downloadSpeed.toFixed(1)} Mbps
                    </span>
                    <span className="text-[9px] text-slate-500 lowercase font-mono">down</span>
                  </div>
                  <p className="text-[9px] text-slate-500 font-mono">{hist.timestamp}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[10px] text-slate-300 font-bold font-mono">{hist.ping}ms Ping</p>
                <span className="text-[8px] bg-slate-800 text-slate-400 px-1 py-0.2 rounded font-mono uppercase">
                  {hist.connectionType}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={`p-6 rounded-2xl border text-center ${
          theme === 'dark' ? 'bg-slate-900/10 border-slate-800/40 text-slate-500' : 'bg-slate-50 border-slate-100 text-slate-400'
        }`}>
          <Activity className="w-7 h-7 mx-auto mb-2 opacity-50" />
          <p className="text-xs font-semibold">No recent scan history telemetry</p>
          <button
            onClick={() => onNavigateTab('speedtest')}
            className="text-[10px] text-cyan-400 font-bold mt-1.5 hover:underline"
          >
            Run speed calibration now
          </button>
        </div>
      )}

      {/* Bottom info section */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-tr from-slate-900/30 to-purple-500/5 border border-slate-800/80 text-center relative overflow-hidden">
        <span className="bg-amber-400 text-slate-950 font-bold text-[8px] tracking-widest uppercase rounded px-1.5 py-0.5 absolute top-3 right-3 font-mono shadow">
          PRO EXCLUSIVE
        </span>
        <div className="flex items-center justify-center space-x-2 text-amber-400">
          <Award className="w-4 h-4 animate-spin-slow" />
          <span className="text-xs font-bold font-sans">Upgrade to Inspector Pro Premium</span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed max-w-xs mx-auto">
          Access multi-band spectrum curves, eliminate sponsor banners, and leverage enterprise network analysis algorithms.
        </p>
        <button
          onClick={() => onNavigateTab('settings')}
          className="mt-3 px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-bold transition-all shadow"
        >
          View Subscription Plans
        </button>
      </div>

    </div>
  );
}
