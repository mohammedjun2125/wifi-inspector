import React, { useState, useRef } from 'react';
import { Share2, Download, Copy, Check, QrCode, Wifi, Lock, HelpCircle } from 'lucide-react';

interface QrGeneratorProps {
  theme: 'dark' | 'light';
  isPremium: boolean;
  onUpgradeClick: () => void;
  ssid: string;
  setSsid: (val: string) => void;
  security: 'WPA' | 'WEP' | 'nopass';
  setSecurity: (val: 'WPA' | 'WEP' | 'nopass') => void;
}

export default function QrGenerator({
  theme,
  isPremium,
  onUpgradeClick,
  ssid,
  setSsid,
  security,
  setSecurity,
}: QrGeneratorProps) {
  const [password, setPassword] = useState('InspectSecurePass2026!');
  const [copied, setCopied] = useState(false);
  const [qrUrl, setQrUrl] = useState('');

  // WIFI QR code syntax: WIFI:S:MySSID;T:WPA;P:MyPassword;;
  const generateWifiQrString = () => {
    const esc = (val: string) => val.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/:/g, '\\:').replace(/,/g, '\\,');
    return `WIFI:S:${esc(ssid)};T:${security === 'nopass' ? 'nopass' : security};P:${esc(security === 'nopass' ? '' : password)};;`;
  };

  const activeQrCodePayload = generateWifiQrString();
  const currentQrServiceUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(activeQrCodePayload)}&color=00f0ff&bgcolor=090d16`;

  const copyPayload = () => {
    navigator.clipboard.writeText(activeQrCodePayload);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const triggerDownload = async () => {
    try {
      const response = await fetch(currentQrServiceUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `wifi_qr_${ssid.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      // Fallback: Open URL in new window
      window.open(currentQrServiceUrl, '_blank');
    }
  };

  return (
    <div className={`flex-1 p-5 ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* Title */}
      <div className="mb-6">
        <span className="text-[10px] tracking-wider uppercase font-extrabold text-cyan-400 font-mono">
          Device Connection Sharing
        </span>
        <h2 className="text-xl font-extrabold font-sans leading-none mt-1">
          WiFi QR Generator
        </h2>
      </div>

      {/* Input Credentials card */}
      <div className={`p-4 rounded-2xl border mb-6 space-y-4 ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        {/* Network Name Input */}
        <div>
          <label className="text-[10px] font-bold font-mono text-slate-400 uppercase block mb-1.5">
            Network SSID (Name)
          </label>
          <div className="relative flex items-center">
            <Wifi className="absolute left-3 w-4 h-4 text-slate-500" />
            <input
              type="text"
              value={ssid}
              onChange={(e) => setSsid(e.target.value)}
              placeholder="e.g. HomeNet_Plus"
              className="w-full bg-slate-950/80 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100"
            />
          </div>
        </div>

        {/* Security Select */}
        <div>
          <label className="text-[10px] font-bold font-mono text-slate-400 uppercase block mb-1.5">
            Security Protocol Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setSecurity('WPA')}
              className={`p-2 rounded-xl text-[10px] font-bold border transition-colors cursor-pointer ${
                security === 'WPA' 
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400' 
                  : 'bg-slate-950/50 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              WPA/WPA2/WPA3
            </button>
            <button
              onClick={() => setSecurity('WEP')}
              className={`p-2 rounded-xl text-[10px] font-bold border transition-colors cursor-pointer ${
                security === 'WEP' 
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400' 
                  : 'bg-slate-950/50 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              WEP Legacy
            </button>
            <button
              onClick={() => setSecurity('nopass')}
              className={`p-2 rounded-xl text-[10px] font-bold border transition-colors cursor-pointer ${
                security === 'nopass' 
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400' 
                  : 'bg-slate-950/50 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              None (Open)
            </button>
          </div>
        </div>

        {/* Password Input (Disable if security is nopass) */}
        {security !== 'nopass' && (
          <div>
            <label className="text-[10px] font-bold font-mono text-slate-400 uppercase block mb-1.5">
              Access Code (Password)
            </label>
            <div className="relative flex items-center">
              <Lock className="absolute left-3 w-4 h-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="e.g. **********"
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs font-semibold focus:outline-none focus:border-cyan-400 text-slate-100 placeholder-slate-700"
              />
            </div>
          </div>
        )}
      </div>

      {/* Generated Output QR card */}
      <div className={`p-4 rounded-3xl border flex flex-col items-center relative overflow-hidden ${
        theme === 'dark' ? 'glass-effect-dark' : 'bg-slate-50 border-slate-100 shadow-sm'
      }`}>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-4">
          Scan to Connect Immediately
        </span>

        {/* Graphic QR frame with glowing cyan borders */}
        <div className="relative p-3 bg-slate-950 rounded-2xl border border-cyan-500/10 flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.05)] w-[180px] h-[180px] mb-4">
          
          <img
            src={currentQrServiceUrl}
            alt="Wi-Fi Connection QR Code"
            className="w-full h-full rounded-lg object-contain no-scrollbar relative z-10 select-none pointer-events-none"
            onError={() => {}}
          />
          
          {/* Cybernetic side details */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-cyan-400 rounded-tl" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-cyan-400 rounded-tr" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-cyan-400 rounded-bl" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-cyan-400 rounded-br" />
        </div>

        {/* SSID labels footer */}
        <p className="text-[11px] font-semibold text-slate-300 font-mono text-center">
          Format: <strong>{ssid}</strong> ({security !== 'nopass' ? 'Secure' : 'Unsecured'})
        </p>

        {/* Actions Button Row (Download, Copy Credentials) */}
        <div className="grid grid-cols-2 gap-3.5 w-full mt-4">
          
          <button
            onClick={copyPayload}
            className="py-2.5 rounded-xl border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 hover:text-white transition-all text-xs font-bold flex items-center justify-center space-x-1 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Payload</span>
              </>
            )}
          </button>

          <button
            onClick={triggerDownload}
            className="py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-sans font-extrabold text-xs transition-all flex items-center justify-center space-x-1 shadow-lg shadow-cyan-400/10 cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-950" />
            <span>Download PNG</span>
          </button>

        </div>
      </div>

      <div className={`p-3.5 rounded-2xl border text-[10px] text-slate-500 font-medium leading-relaxed mb-4 text-center ${
        theme === 'dark' ? 'glass-effect-dark bg-slate-950/20' : 'bg-slate-100/55 border-slate-200'
      }`}>
        📖 This QR structure utilizes the universal camera specification <code>WIFI:S:;T:;P:;;</code>. Any Android or iOS hardware camera will instantly parse this to join without typing passcodes manually.
      </div>

    </div>
  );
}
