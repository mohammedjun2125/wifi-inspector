import React, { useState, useEffect } from 'react';
import { Compass, Zap, Shield, Share2, Settings as SettingsIcon, Home, Wifi, ShieldAlert, X, ChevronRight, Sparkles, Award } from 'lucide-react';
import AndroidShell from './components/AndroidShell';
import SplashScreen from './components/SplashScreen';
import HomeDashboard from './components/HomeDashboard';
import WifiScanner from './components/WifiScanner';
import NetworkAnalysis from './components/NetworkAnalysis';
import SpeedTest from './components/SpeedTest';
import QrGenerator from './components/QrGenerator';
import Settings from './components/Settings';
import { BannerAd } from './components/AdsManager';

import { WifiNetwork, SpeedTestResult, ClientNetworkInfo, AppSettings } from './types';
import { fetchClientNetworkInfo, generateMockScans } from './utils/networkUtils';

export default function App() {
  // Navigation & Splash Screen transitions
  const [isSplashDismissed, setIsSplashDismissed] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('home');
  
  // Design Preferences state
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'dark',
    language: 'en',
    notificationsEnabled: true,
    scanInterval: 10,
    autoConnectToBest: false,
    isPremium: false,
    showAdMobMock: true
  });

  // Telemetry variables
  const [clientInfo, setClientInfo] = useState<ClientNetworkInfo>({
    ip: '172.56.21.90',
    isp: 'Identifying ISP carrier...',
    country: 'United States',
    city: 'San Francisco, CA',
    org: 'Identifying ASN metadata...',
    securityRating: 'Secure',
    dnsServer: '1.1.1.1 (Cloudflare)',
    internalIp: '192.168.1.185',
    packetLoss: 0.1
  });
  const [isLoadingInfo, setIsLoadingInfo] = useState<boolean>(false);
  const [scannedNetworks, setScannedNetworks] = useState<WifiNetwork[]>([]);
  const [speedHistory, setSpeedHistory] = useState<SpeedTestResult[]>([]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [selectedNetwork, setSelectedNetwork] = useState<WifiNetwork | null>(null);
  const [advancedUnlocked, setAdvancedUnlocked] = useState<boolean>(false);
  
  // Shared QR Connection credentials state
  const [qrSsid, setQrSsid] = useState('HomeNet_5G_Elite');
  const [qrSecurity, setQrSecurity] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');

  // Synchronize layout dark/light mode switches
  const handleThemeToggle = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    setSettings((prev) => ({ ...prev, theme: nextTheme }));
  };

  const handleUpdateSettings = (updater: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...updater };
      if (next.theme !== theme) {
        setTheme(next.theme);
      }
      return next;
    });
  };

  // On mount: Fetch actual live public IP with geographic lookups and pre-seed scanner beacons
  useEffect(() => {
    refreshClientTelemetry();
    triggerBeaconsScan();
  }, [settings.isPremium]);

  const refreshClientTelemetry = async () => {
    setIsLoadingInfo(true);
    const data = await fetchClientNetworkInfo();
    setClientInfo(data);
    setIsLoadingInfo(false);
  };

  const triggerBeaconsScan = () => {
    setIsScanning(true);
    setScannedNetworks([]);
    setTimeout(() => {
      setScannedNetworks(generateMockScans(settings.isPremium));
      setIsScanning(false);
    }, 2400); // realistic diagnostic scanning pace
  };

  // Add recorded speed tests
  const handleAddSpeedTestResult = (result: SpeedTestResult) => {
    setSpeedHistory((prev) => [result, ...prev]);
  };

  // Handle premium upgrade action shortcuts
  const handleUpgradeActivation = () => {
    setActiveTab('settings');
  };

  // Isolate current connected SSID mock
  const currentNetwork = scannedNetworks.find((net) => net.isCurrent) || null;

  return (
    <AndroidShell 
      theme={theme} 
      onThemeToggle={handleThemeToggle} 
      isPremium={settings.isPremium}
    >
      {!isSplashDismissed ? (
        <SplashScreen onDismiss={() => setIsSplashDismissed(true)} />
      ) : (
        <div id="inspector-application-canvas" className={`flex-grow flex flex-col justify-between h-full relative ${
          theme === 'dark' ? 'bg-[#020617] text-slate-100' : 'bg-slate-50 text-slate-800'
        }`}>
          {/* Main Scroller Content container */}
          <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
            {activeTab === 'home' && (
              <HomeDashboard
                theme={theme}
                clientInfo={clientInfo}
                currentNetwork={currentNetwork}
                onNavigateTab={(tab) => {
                  if (tab === 'analysis') {
                    setActiveTab('analysis');
                  } else {
                    setActiveTab(tab);
                  }
                }}
                speedTestHistory={speedHistory}
                isPremium={settings.isPremium}
                onRefreshClientInfo={refreshClientTelemetry}
                isLoadingInfo={isLoadingInfo}
              />
            )}

            {activeTab === 'scanner' && (
              <WifiScanner
                theme={theme}
                networks={scannedNetworks}
                onScanProgress={triggerBeaconsScan}
                isScanning={isScanning}
                onSelectNetwork={(net) => setSelectedNetwork(net)}
              />
            )}

            {activeTab === 'analysis' && (
              <NetworkAnalysis
                theme={theme}
                networks={scannedNetworks}
                isPremium={settings.isPremium}
                onUpgradeClick={handleUpgradeActivation}
                onUnlockAdvanced={() => setAdvancedUnlocked(true)}
                advancedUnlocked={advancedUnlocked}
              />
            )}

            {activeTab === 'speedtest' && (
              <SpeedTest
                theme={theme}
                speedHistory={speedHistory}
                onAddSpeedTestResult={handleAddSpeedTestResult}
                isPremium={settings.isPremium}
                onUpgradeClick={handleUpgradeActivation}
              />
            )}

            {activeTab === 'qr' && (
              <QrGenerator
                theme={theme}
                isPremium={settings.isPremium}
                onUpgradeClick={handleUpgradeActivation}
                ssid={qrSsid}
                setSsid={setQrSsid}
                security={qrSecurity}
                setSecurity={setQrSecurity}
              />
            )}

            {activeTab === 'settings' && (
              <Settings
                theme={theme}
                onThemeToggle={handleThemeToggle}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
              />
            )}
          </div>

          {/* AdMob Integrator Block */}
          <BannerAd 
            isPremium={settings.isPremium} 
            onUpgradeClick={handleUpgradeActivation} 
          />

          {/* Persistent Android Tab Bar Navigation controls */}
          <div id="android-tab-navigation" className={`py-2 px-3 border-t shrink-0 flex items-center justify-around select-none z-30 ${
            theme === 'dark' ? 'bg-[#020617]/70 border-white/5 backdrop-blur-xl' : 'bg-white/80 border-slate-100 backdrop-blur-xl shadow-lg'
          }`}>
            {/* Nav Button 1: Home Dashboard */}
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all ${
                activeTab === 'home' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Home className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Home</span>
            </button>

            {/* Nav Button 2: WiFi Scanner */}
            <button
              onClick={() => setActiveTab('scanner')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all relative ${
                activeTab === 'scanner' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {isScanning && (
                <span className="absolute top-1 right-5 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
              )}
              <Compass className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Scanner</span>
            </button>

            {/* Nav Button 3: Channel Analyser */}
            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all ${
                activeTab === 'analysis' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Shield className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Analysis</span>
            </button>

            {/* Nav Button 4: Speedometer Test */}
            <button
              onClick={() => setActiveTab('speedtest')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all ${
                activeTab === 'speedtest' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Zap className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Speed</span>
            </button>

            {/* Nav Button 5: QR Sharing Code */}
            <button
              onClick={() => setActiveTab('qr')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all ${
                activeTab === 'qr' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Share2 className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Share QR</span>
            </button>

            {/* Nav Button 6: Settings panel */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex flex-col items-center justify-center p-1.5 rounded-2xl flex-1 cursor-pointer transition-all ${
                activeTab === 'settings' 
                  ? 'text-cyan-400 font-bold' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SettingsIcon className="w-[18px] h-[18px] mb-0.5" />
              <span className="text-[9px] tracking-tight">Settings</span>
            </button>
          </div>

          {/* Scanned Network Context Detail Sheet/Modal overlay */}
          {selectedNetwork && (
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-end justify-center p-0 z-50">
              <div 
                className={`w-full max-w-sm rounded-t-[32px] p-6 border-t ${
                  theme === 'dark' ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                } flex flex-col text-slate-100 shadow-2xl relative select-none max-h-[92%] overflow-y-auto no-scrollbar`}
              >
                {/* Indicator handle */}
                <div className="w-12 h-1 bg-slate-700/60 rounded-full mx-auto mb-4" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2 text-cyan-400 font-bold">
                    <Wifi className="w-5 h-5 text-cyan-400" />
                    <span className="text-xs uppercase tracking-widest font-mono">Access Point Details</span>
                  </div>
                  <button 
                    onClick={() => setSelectedNetwork(null)}
                    className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center space-x-4 mb-5">
                  {/* Big visual signal meter */}
                  <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex flex-col items-center justify-center border border-cyan-500/20 text-cyan-400 leading-none shrink-0">
                    <span className="text-lg font-black font-mono">{selectedNetwork.signalStrength}</span>
                    <span className="text-[8px] font-bold font-mono tracking-wider text-slate-400 uppercase mt-0.5">DBM</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-black text-white truncate leading-none mb-1.5">{selectedNetwork.ssid}</h3>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-semibold font-mono">
                      <span>{selectedNetwork.frequency} GHz Band</span>
                      <span>•</span>
                      <span>Channel {selectedNetwork.channel}</span>
                    </div>
                  </div>
                </div>

                {/* Spectral Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5 text-xs text-slate-300">
                  <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                    <span className="text-[9px] text-slate-500 font-bold tracking-wider font-mono uppercase">Hardware Manufacturer</span>
                    <p className="font-extrabold text-slate-200 mt-0.5">{selectedNetwork.vendor}</p>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                    <span className="text-[9px] text-slate-500 font-bold tracking-wider font-mono uppercase">BSSID Mac Address</span>
                    <p className="font-mono text-[10px] text-cyan-400 font-bold mt-1">{selectedNetwork.bssid}</p>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                    <span className="text-[9px] text-slate-500 font-bold tracking-wider font-mono uppercase">Safety Protocol</span>
                    <p className="font-extrabold text-emerald-400 mt-0.5">{selectedNetwork.security}</p>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl">
                    <span className="text-[9px] text-slate-500 font-bold tracking-wider font-mono uppercase">Collision index</span>
                    <p className={`font-extrabold mt-0.5 ${
                      selectedNetwork.congestion === 'High' ? 'text-rose-400' : selectedNetwork.congestion === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
                    }`}>{selectedNetwork.congestion} Congestion</p>
                  </div>
                </div>

                {/* Context prompt buttons */}
                <div className="space-y-2 mt-2">
                  <button
                    onClick={() => {
                      setQrSsid(selectedNetwork.ssid);
                      setQrSecurity(selectedNetwork.security.includes('WPA') ? 'WPA' : selectedNetwork.security === 'WEP' ? 'WEP' : 'nopass');
                      setSelectedNetwork(null);
                      setActiveTab('qr');
                    }}
                    className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-600 text-slate-950 text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1"
                  >
                    <Share2 className="w-4 h-4 text-slate-950" />
                    <span>Generate Connect QR Code</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedNetwork(null);
                      setActiveTab('analysis');
                    }}
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold rounded-xl transition-colors"
                  >
                    Perform Spectrum Interference Audit
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </AndroidShell>
  );
}
