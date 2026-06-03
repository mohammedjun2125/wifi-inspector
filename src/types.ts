export interface WifiNetwork {
  id: string;
  ssid: string;
  bssid: string;
  signalStrength: number; // in dBm, e.g., -45 (strong) to -90 (extremely weak)
  channel: number;
  frequency: 2.4 | 5; // GHz
  security: 'WPA3' | 'WPA2' | 'WPA' | 'WEP' | 'Open';
  isCurrent: boolean;
  congestion: 'Low' | 'Medium' | 'High';
  ping: number; // in ms
  vendor: string;
  speedLimit?: number; // Mbps
}

export interface SpeedTestResult {
  id: string;
  timestamp: string;
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  ping: number; // ms
  jitter: number; // ms
  isp: string;
  server: string;
  connectionType: 'WiFi' | 'Ethernet' | 'Mobile';
}

export interface ClientNetworkInfo {
  ip: string;
  isp: string;
  country: string;
  city: string;
  org: string;
  securityRating: 'Secure' | 'Vulnerable' | 'Danger';
  dnsServer: string;
  internalIp: string;
  packetLoss: number;
}

export type ThemeMode = 'dark' | 'light';

export type Language = 'en' | 'es' | 'de' | 'ja' | 'hi';

export interface AppSettings {
  theme: ThemeMode;
  language: Language;
  notificationsEnabled: boolean;
  scanInterval: number; // seconds
  autoConnectToBest: boolean;
  isPremium: boolean;
  showAdMobMock: boolean;
}
