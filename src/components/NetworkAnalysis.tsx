import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, ChevronRight, Zap, HelpCircle, Activity, Award, Play, AlertTriangle } from 'lucide-react';
import { WifiNetwork, AppSettings } from '../types';
import { RewardedAdModal } from './AdsManager';

interface NetworkAnalysisProps {
  theme: 'dark' | 'light';
  networks: WifiNetwork[];
  isPremium: boolean;
  onUpgradeClick: () => void;
  onUnlockAdvanced: () => void;
  advancedUnlocked: boolean;
}

export default function NetworkAnalysis({
  theme,
  networks,
  isPremium,
  onUpgradeClick,
  onUnlockAdvanced,
  advancedUnlocked
}: NetworkAnalysisProps) {
  const [activeTab, setActiveTab] = useState<'2.4' | '5'>('2.4');
  const [isAdOpen, setIsAdOpen] = useState(false);

  // Recommendations calculated on scans
  const currentNetwork = networks.find((n) => n.isCurrent) || networks[0];

  // Group networks by channel to count congestion
  const channelCounts: { [key: number]: number } = {};
  networks.forEach((n) => {
    channelCounts[n.channel] = (channelCounts[n.channel] || 0) + 1;
  });

  // Decide best recommendations
  const recommendedChannels24 = [1, 6, 11].filter(
    (ch) => (channelCounts[ch] || 0) === Math.min(channelCounts[1] || 0, channelCounts[6] || 0, channelCounts[11] || 0)
  );
  const best24 = recommendedChannels24[0] || 1;

  const currentCh24CongestionStatus = (channelCounts[currentNetwork?.channel] || 0) > 3 ? 'High' : 'Moderate';

  // Quality checks audits
  const securityCheck = (currentNetwork?.security === 'WPA3' || currentNetwork?.security === 'WPA2') 
    ? { passed: true, text: 'WPA2/WPA3 Active', desc: 'Secure encryption standards active.' }
    : { passed: false, text: 'Weak Encryption', desc: 'Slower, archaic security standards detected.' };

  const overlapsCount = (channelCounts[currentNetwork?.channel] || 0) - 1;
  const overlapCheck = overlapsCount <= 1
    ? { passed: true, text: 'Low Channel Interference', desc: `Only ${overlapsCount} neighboring networks detected on Ch ${currentNetwork?.channel}.` }
    : { passed: false, text: 'High Channel Overlap', desc: `${overlapsCount} neighboring access points sharing Ch ${currentNetwork?.channel}.` };

  const frequencyCheck = currentNetwork?.frequency === 5
    ? { passed: true, text: '5 GHz Band Activated', desc: 'Wider spectrum channels available (up to 80MHz).' }
    : { passed: false, text: '2.4 GHz Band active', desc: 'Subject to Bluetooth and microwave congestion.' };

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="mb-5">
        <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
          Spectrum Congestion Report
        </span>
        <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
          Network Analysis
        </h2>
      </div>

      {/* Multi-Band Selectors */}
      <div className={`flex p-1 rounded-xl mb-4 border ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-200 border-slate-300'
      }`}>
        <button
          onClick={() => setActiveTab('2.4')}
          className={`flex-1 text-[11px] font-bold py-2 px-3 rounded-lg cursor-pointer transition-all ${
            activeTab === '2.4' 
              ? 'bg-cyan-500 text-slate-950 shadow' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          2.4 GHz Spectrum Grid (Channels 1-11)
        </button>
        <button
          onClick={() => setActiveTab('5')}
          className={`flex-1 text-[11px] font-bold py-2 px-3 rounded-lg cursor-pointer transition-all ${
            activeTab === '5' 
              ? 'bg-cyan-500 text-slate-950 shadow' 
              : 'text-slate-400 hover:text-white'
          }`}
        >
          5 GHz High-Band (Channels 36-161)
        </button>
      </div>

      {/* Spectrum Overlap Curves Chart (Gorgeous SVG custom design) */}
      <div className={`p-4 rounded-2xl mb-5 relative border ${
        theme === 'dark' ? 'glass-effect-dark bg-slate-950/40' : 'bg-slate-50 border-slate-200 shadow-sm'
      }`}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 font-mono flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mr-1.5" />
            Overlapping Channel Beacons
          </span>
          <span className="text-[9px] font-mono font-bold bg-slate-900 text-slate-500 px-2 py-0.5 rounded border border-white/5">
            Sweep: Active
          </span>
        </div>

        <div className="w-full h-32 relative flex items-end justify-center pt-2 select-none border-b border-slate-800">
          
          {/* Neon background grids */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-5">
            <div className="h-[1px] w-full bg-cyan-400" />
            <div className="h-[1px] w-full bg-cyan-400" />
            <div className="h-[1px] w-full bg-cyan-400" />
          </div>

          {activeTab === '2.4' ? (
            /* 2.4 GHz Channel Overlap SVG Diagram */
            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 120">
              {/* Curve on Channel 1 */}
              <path d="M 10 110 Q 50 15, 90 110" fill="rgba(139, 92, 246, 0.04)" stroke="#8b5cf6" strokeWidth="1.5" opacity="0.65" />
              <text x="50" y="80" fill="#a78bfa" fontSize="8" textAnchor="middle" opacity="0.5">Ch 1</text>

              {/* Curve on Channel 6 (Current Overlap is High) */}
              <path d="M 90 110 Q 140 10, 190 110" fill="rgba(6, 182, 212, 0.08)" stroke="#06b6d4" strokeWidth="2.5" />
              <path d="M 105 110 Q 140 25, 175 110" fill="rgba(6, 182, 212, 0.05)" stroke="#06b6d4" strokeWidth="1.2" opacity="0.4" />
              <text x="140" y="60" fill="#00f0ff" fontSize="9" fontWeight="bold" textAnchor="middle">Ch 6 (Your SSID)</text>

              {/* Curve on Channel 11 */}
              <path d="M 190 110 Q 235 40, 280 110" fill="rgba(16, 185, 129, 0.04)" stroke="#10b981" strokeWidth="1.5" opacity="0.8" />
              <text x="235" y="80" fill="#34d399" fontSize="8" textAnchor="middle">Ch 11</text>
            </svg>
          ) : (
            /* 5 GHz Channel Diagram with pristine isolated peaks */
            <svg className="w-full h-full overflow-visible" viewBox="0 0 300 120">
              {/* Curve on Ch 36 */}
              <path d="M 10 110 Q 25 30, 40 110" fill="none" stroke="#a78bfa" strokeWidth="1.5" opacity="0.5"/>
              <text x="25" y="90" fill="#a78bfa" fontSize="7" textAnchor="middle">Ch 36</text>

              {/* Curve on Ch 44 (Current) */}
              <path d="M 60 110 Q 80 15, 100 110" fill="rgba(16, 185, 129, 0.05)" stroke="#10b981" strokeWidth="2" />
              <text x="80" y="70" fill="#10b981" fontSize="8" fontWeight="bold" textAnchor="middle">Ch 44</text>

              {/* Curve on Ch 149 */}
              <path d="M 160 110 Q 185 30, 210 110" fill="none" stroke="#06b6d4" strokeWidth="1.5" opacity="0.5"/>
              <text x="185" y="90" fill="#06b6d4" fontSize="7" textAnchor="middle">Ch 149</text>

              {/* Curve on Ch 161 */}
              <path d="M 230 110 Q 250 40, 270 110" fill="none" stroke="#a78bfa" strokeWidth="1.5" opacity="0.5"/>
              <text x="250" y="90" fill="#a78bfa" fontSize="7" textAnchor="middle">Ch 161</text>
            </svg>
          )}
        </div>

        {/* X-axis Channel numbers description layout */}
        <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-2 font-bold px-4">
          {activeTab === '2.4' ? (
            <>
              <span>Channel 1</span>
              <span>Channel 6 (Busy)</span>
              <span>Channel 11</span>
            </>
          ) : (
            <>
              <span>Ch 36 - 48</span>
              <span>Ch 52 - 144</span>
              <span>Ch 149 - 165</span>
            </>
          )}
        </div>
      </div>

      {/* Network Audit Checklist Container */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono">
        Active Network Security Audit
      </h3>

      <div className="space-y-2 mb-6">
        {/* Test Row 1 */}
        <div className={`p-3.5 rounded-2xl border flex items-start space-x-3 ${
          theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
        }`}>
          <div className="p-1 mt-0.5">
            {securityCheck.passed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-rose-500 animate-pulse" />
            )}
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-200">{securityCheck.text}</h4>
            <p className="text-[10px] text-slate-500 mt-0.5 font-medium leading-snug">{securityCheck.desc}</p>
          </div>
        </div>

        {/* Test Row 2 */}
        <div className={`p-3.5 rounded-2xl border flex items-start space-x-3 ${
          theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
        }`}>
          <div className="p-1 mt-0.5">
            {overlapCheck.passed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-500 animate-pulse" />
            )}
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-200">{overlapCheck.text}</h4>
            <p className="text-[10px] text-slate-500 mt-0.5 font-medium leading-snug">{overlapCheck.desc}</p>
          </div>
        </div>

        {/* Test Row 3 */}
        <div className={`p-3.5 rounded-2xl border flex items-start space-x-3 ${
          theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
        }`}>
          <div className="p-1 mt-0.5">
            {frequencyCheck.passed ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-purple-400" />
            )}
          </div>
          <div>
            <h4 className="text-xs font-extrabold text-slate-200">{frequencyCheck.text}</h4>
            <p className="text-[10px] text-slate-500 mt-0.5 font-medium leading-snug">{frequencyCheck.desc}</p>
          </div>
        </div>
      </div>

      {/* Advanced performance optimization recommendations - Rewarded video gate! */}
      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2.5 font-mono flex items-center">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5" />
        Advanced Channel Optimization Recommendations
      </h3>

      {isPremium || advancedUnlocked ? (
        /* Unlocked Mode content */
        <div className="p-4 rounded-2xl bg-gradient-to-tr from-emerald-500/10 via-cyan-500/5 to-transparent border border-emerald-500/30">
          <div className="flex items-center space-x-1.5 mb-2">
            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400" />
            <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Uncongested Path Isolated
            </span>
          </div>
          
          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            Channels analysis indicates Ch 6 has extremely high collision levels. For optimal spectral safety:
          </p>

          <ul className="mt-3 space-y-2 text-[11px] font-medium text-slate-400 pl-1 list-none">
            <li className="flex items-baseline space-x-2">
              <span className="text-emerald-400">❖</span>
              <span>Manually toggle router config to <strong className="text-white">Channel {best24}</strong> for 2.4 GHz. This will isolate overlapping beacons.</span>
            </li>
            <li className="flex items-baseline space-x-2">
              <span className="text-sky-400">❖</span>
              <span>Enable dual-band client handshaking to prefer the <strong className="text-white">5 GHz band (Ch 44)</strong> when within 25 feet.</span>
            </li>
            <li className="flex items-baseline space-x-2">
              <span className="text-purple-400">❖</span>
              <span>Activate <strong className="text-white">AES encryption mechanisms</strong> to minimize pre-shared key (PSK) exchange timing overheads.</span>
            </li>
          </ul>
        </div>
      ) : (
        /* Gated Mode - prompting Rewarded Interstitial Video Ad */
        <div className={`p-5 rounded-2xl border text-center relative overflow-hidden flex flex-col items-center ${
          theme === 'dark' ? 'glass-effect-dark bg-[#020617]/50' : 'bg-slate-50 border-slate-200 shadow'
        }`}>
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs z-10 flex flex-col items-center justify-center p-4">
            <Award className="w-8 h-8 text-purple-400 animate-pulse mb-1.5" />
            <h4 className="text-sm font-bold text-white">Unlock Expert Recommendations</h4>
            <p className="text-[10px] text-slate-400 mt-1 max-w-xs leading-normal">
              Authorize a brief 5-second simulated video sponsor to decrypt high-accuracy suggestions for this network.
            </p>
            
            <div className="mt-3.5 flex items-center space-x-2">
              <button
                onClick={() => setIsAdOpen(true)}
                className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold font-sans flex items-center space-x-1.5 transition-all shadow-md cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Simulate Rewarded Ad</span>
              </button>
              <button
                onClick={onUpgradeClick}
                className="px-3.5 py-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-[11px] font-bold tracking-tight border border-slate-700 transition-colors"
              >
                Upgrade to PRO
              </button>
            </div>
          </div>

          {/* Dummy blurred recommendations background */}
          <div className="w-full opacity-15 filter blur-xs text-left">
            <h4 className="text-xs font-bold text-white">Suggested Channel</h4>
            <p className="text-[11px] text-slate-400">Switch to Channel 1 permanently to increase upload throughput by 34%.</p>
          </div>
        </div>
      )}

      {/* Interstitial Ad logic */}
      <RewardedAdModal 
        isOpen={isAdOpen}
        onClose={() => setIsAdOpen(false)}
        onAdCompleted={onUnlockAdvanced}
      />
    </div>
  );
}
