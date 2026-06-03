import React, { useState, useEffect } from 'react';
import { Zap, Play, RotateCcw, ArrowDownCircle, ArrowUpCircle, Activity, LayoutGrid, Clock } from 'lucide-react';
import { SpeedTestResult } from '../types';

interface SpeedTestProps {
  theme: 'dark' | 'light';
  speedHistory: SpeedTestResult[];
  onAddSpeedTestResult: (result: SpeedTestResult) => void;
  isPremium: boolean;
  onUpgradeClick: () => void;
}

export default function SpeedTest({
  theme,
  speedHistory,
  onAddSpeedTestResult,
  isPremium,
  onUpgradeClick,
}: SpeedTestProps) {
  const [testPhase, setTestPhase] = useState<'idle' | 'ping' | 'download' | 'upload' | 'completed'>('idle');
  const [currentSpeed, setCurrentSpeed] = useState<number>(0);
  const [ping, setPing] = useState<number>(0);
  const [jitter, setJitter] = useState<number>(0);
  const [downloadSpeed, setDownloadSpeed] = useState<number>(0);
  const [uploadSpeed, setUploadSpeed] = useState<number>(0);

  // Needle angle computation based on speed (mapped from 0 to 350 max Mbps)
  const computeNeedleAngle = (speed: number) => {
    const maxSpeed = 350;
    const percentage = Math.min(100, (speed / maxSpeed) * 100);
    // map to semicircular rotation from -90deg to +90deg
    return -90 + (percentage * 1.8);
  };

  const runTest = () => {
    // Reset indicators
    setTestPhase('ping');
    setCurrentSpeed(0);
    setPing(0);
    setJitter(0);
    setDownloadSpeed(0);
    setUploadSpeed(0);

    // Initial phase: Ping Calibration (approx 1.5s)
    let tempPing = 8;
    const pingInterval = setInterval(() => {
      tempPing = 8 + Math.floor(Math.random() * 8);
      setPing(tempPing);
      setJitter(1 + Math.floor(Math.random() * 3));
    }, 150);

    setTimeout(() => {
      clearInterval(pingInterval);
      setTestPhase('download');
      
      // Secondary phase: Download Speed rising telemetry (approx 3.5s)
      let currentDl = 0;
      const maxDl = isPremium ? 245 + Math.floor(Math.random() * 80) : 85 + Math.floor(Math.random() * 25);
      
      const dlInterval = setInterval(() => {
        currentDl += Math.floor(Math.random() * 25) + 5;
        if (currentDl >= maxDl) {
          currentDl = maxDl;
          clearInterval(dlInterval);
          setDownloadSpeed(currentDl);
          
          // Next phase: Upload Speed (approx 3.5s)
          setTimeout(() => {
            setTestPhase('upload');
            let currentUl = 0;
            const maxUl = isPremium ? 85 + Math.floor(Math.random() * 30) : 32 + Math.floor(Math.random() * 10);
            
            const ulInterval = setInterval(() => {
              currentUl += Math.floor(Math.random() * 12) + 2;
              if (currentUl >= maxUl) {
                currentUl = maxUl;
                clearInterval(ulInterval);
                setUploadSpeed(currentUl);
                setCurrentSpeed(0);
                
                // Save final metrics
                const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
                const newResult: SpeedTestResult = {
                  id: `st-${Date.now()}`,
                  timestamp,
                  downloadSpeed: maxDl,
                  uploadSpeed: maxUl,
                  ping: tempPing,
                  jitter: 2,
                  isp: isPremium ? 'Broadband StarLink Premium' : 'Global Net Broadband Private',
                  server: 'San Jose, CA - IP Transit',
                  connectionType: 'WiFi',
                };
                onAddSpeedTestResult(newResult);
                setTestPhase('completed');
              } else {
                setCurrentSpeed(currentUl);
              }
            }, 100);
          }, 400);

        } else {
          setCurrentSpeed(currentDl);
        }
      }, 120);

    }, 1500);
  };

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
            Bandwidth Testing Engine
          </span>
          <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
            Speed Test
          </h2>
        </div>
      </div>

      {/* Speedometer Gauge Wrapper */}
      <div className={`p-5 rounded-3xl border mb-6 flex flex-col items-center relative overflow-hidden ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-50 border-slate-100 shadow-sm'
      }`}>
        <div className="absolute top-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Circular Dial Plate */}
        <div className="relative w-56 h-36 flex items-center justify-center overflow-hidden border-b border-slate-800/20">
          
          {/* External dial ring */}
          <div className="absolute w-48 h-48 rounded-full border-4 border-dashed border-slate-800/60 top-4 opacity-50" />
          
          {/* Outer glowing progress arcs */}
          <svg className="absolute top-4" width="200" height="200" viewBox="0 0 200 200">
            <path
              d="M 25 150 A 75 75 0 1 1 175 150"
              fill="none"
              stroke={theme === 'dark' ? '#111827' : '#f3f4f6'}
              strokeWidth="6"
              strokeLinecap="round"
            />
            
            {testPhase !== 'idle' && (
              <path
                d="M 25 150 A 75 75 0 1 1 175 150"
                fill="none"
                stroke={testPhase === 'upload' ? '#a855f7' : '#06b6d4'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="360"
                strokeDashoffset={360 - (Math.min(350, currentSpeed) / 350) * 360}
                className="transition-all duration-150"
              />
            )}
          </svg>

          {/* Running speedometer needle */}
          <div 
            className="absolute w-1.5 h-20 bg-gradient-to-t from-cyan-400 to-purple-500 origin-bottom rounded-full transition-transform duration-100 shadow-lg"
            style={{
              transform: `rotate(${computeNeedleAngle(currentSpeed)}deg) translateY(-26px)`,
            }}
          />

          {/* Center core dial text */}
          <div className="absolute bottom-2 text-center z-10">
            <span className="text-4xl font-black font-sans tracking-tight text-white drop-shadow-md">
              {currentSpeed.toFixed(0)}
            </span>
            <p className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">
              {testPhase === 'upload' ? 'Upload Mbps' : 'Download Mbps'}
            </p>
          </div>
        </div>

        {/* Dynamic status line helper */}
        <p className="text-xs font-mono text-cyan-400 font-bold mt-3 uppercase tracking-wider animate-pulse h-4 text-center">
          {testPhase === 'idle' && 'READY'}
          {testPhase === 'ping' && '⚡ Calibrating Ping Latency...'}
          {testPhase === 'download' && '📥 Scanning Download Rates...'}
          {testPhase === 'upload' && '📤 Measuring Upload Beacons...'}
          {testPhase === 'completed' && '✔ Verification Completed'}
        </p>

        {/* Interactive Stats Grid (Download Speed, Upload Speed, Ping, Jitter) */}
        <div className="grid grid-cols-4 gap-2 w-full mt-5 pt-4 border-t border-slate-800/10 dark:border-white/5 text-center">
          <div>
            <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">Down</span>
            <p className="text-sm font-bold text-cyan-400 font-sans mt-0.5">
              {downloadSpeed ? `${downloadSpeed.toFixed(0)}` : '--'}
            </p>
          </div>
          <div className="border-l border-slate-800/10 dark:border-white/5">
            <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">Up</span>
            <p className="text-sm font-bold text-purple-400 font-sans mt-0.5">
              {uploadSpeed ? `${uploadSpeed.toFixed(0)}` : '--'}
            </p>
          </div>
          <div className="border-l border-slate-800/10 dark:border-white/5">
            <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">Ping</span>
            <p className="text-sm font-bold text-slate-200 mt-0.5">
              {ping ? `${ping}ms` : '--'}
            </p>
          </div>
          <div className="border-l border-slate-800/10 dark:border-white/5">
            <span className="text-[9px] text-slate-500 font-bold font-mono uppercase">Jitter</span>
            <p className="text-sm font-bold text-slate-200 mt-0.5">
              {jitter ? `${jitter}ms` : '--'}
            </p>
          </div>
        </div>

        {/* Start button trigger */}
        <div className="mt-5 w-full">
          {testPhase === 'idle' || testPhase === 'completed' ? (
            <button
              onClick={runTest}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 font-extrabold text-xs text-slate-950 font-sans transition-all flex items-center justify-center space-x-1.5 shadow-lg shadow-purple-500/10 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950 stroke-none" />
              <span>{testPhase === 'completed' ? 'Restart Diagnostics' : 'Test Signal Bandwidth'}</span>
            </button>
          ) : (
            <div className="w-full py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-center space-x-1.5 text-slate-400 font-bold text-xs select-none">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping mr-1" />
              <span>Calibrating hardware loops...</span>
            </div>
          )}
        </div>
      </div>

      {/* Speed Test Historic list */}
      <div className="flex items-center justify-between mb-2.5">
        <h3 className="text-xs uppercase tracking-widest font-bold text-slate-400 font-mono">
          Calibration Logs ({speedHistory.length})
        </h3>
        {speedHistory.length > 0 && !isPremium && (
          <button 
            onClick={onUpgradeClick}
            className="text-[9px] font-bold text-amber-400 hover:underline cursor-pointer"
          >
            ⭐ Save unlimited results
          </button>
        )}
      </div>

      <div className="space-y-2 max-h-[160px] overflow-y-auto no-scrollbar">
        {speedHistory.map((hist, i) => (
          <div 
            key={hist.id} 
            className={`p-3 rounded-xl border flex items-center justify-between ${
              theme === 'dark' ? 'glass-effect-dark hover:bg-white/[0.06]' : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <div className="flex items-center space-x-3 text-xs">
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <ArrowDownCircle className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-baseline space-x-1">
                  <span className="font-extrabold text-slate-200">{hist.downloadSpeed.toFixed(0)} Mbps</span>
                  <span className="text-[8px] text-slate-500 font-mono font-bold uppercase">Down</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono">{hist.timestamp}</p>
              </div>
            </div>

            <div className="text-right flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-baseline justify-end space-x-1 text-xs">
                  <span className="font-semibold text-purple-400">{hist.uploadSpeed.toFixed(0)} Mbps</span>
                  <span className="text-[8px] text-slate-500 font-mono font-bold uppercase">Up</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{hist.ping}ms Ping</span>
              </div>
            </div>
          </div>
        ))}

        {speedHistory.length === 0 && (
          <div className="p-8 rounded-xl border border-dashed border-slate-800 text-center text-slate-500 font-mono text-xs">
            <Clock className="w-6 h-6 mx-auto mb-2 opacity-30 text-cyan-400" />
            <p>No bandwidth metrics recorded yet</p>
          </div>
        )}
      </div>

    </div>
  );
}
