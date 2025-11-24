// libb/dummy-treasury.ts

export type TreasuryAsset = {
  id: string;
  name: string;
  category: 'road' | 'bridge' | 'building' | 'water' | 'energy';
  condition: 'normal' | 'warning' | 'critical';
  healthScore: number;
  lastUpdate: string;
  sensors: {
    traffic?: number;      // kendaraan per jam
    vibration?: number;    // m/s2
    temperature?: number;  // °C
    humidity?: number;     // %
    waterLevel?: number;   // cm
    pressure?: number;     // bar
  };
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  budgetAllocated: string;     // contoh: "IDR 185B"
  budgetDisbursed: string;     // contoh: "64%"
  fundingSource: 'APBN' | 'APBD' | 'BUMN' | 'Public-Private';
  nodeQuorum: number;          // jumlah node independen yang verifikasi
  chainRef?: string;           // link hash / tx explorer
  alerts?: string[];           // catatan audit singkat
};

export const dummyTreasury: TreasuryAsset[] = [
  {
    id: 'TR001',
    name: 'Jalan Raya Sudirman – Segmen 3',
    category: 'road',
    condition: 'normal',
    healthScore: 92,
    lastUpdate: '2025-01-10 14:22',
    sensors: { traffic: 3200, temperature: 34 },
    location: { lat: -6.21462, lng: 106.84513, address: 'Jakarta Pusat' },
    budgetAllocated: 'IDR 185B',
    budgetDisbursed: '64%',
    fundingSource: 'APBN',
    nodeQuorum: 5,
    chainRef: 'https://basescan.org/tx/0x93db8c...',
    alerts: ['Retak rambut di girder G4 terpantau stabil']
  },
  {
    id: 'TR002',
    name: 'Jembatan Cikapundung',
    category: 'bridge',
    condition: 'warning',
    healthScore: 68,
    lastUpdate: '2025-01-10 14:10',
    sensors: { vibration: 4.2, humidity: 78 },
    location: { lat: -6.90389, lng: 107.61861, address: 'Bandung' },
    budgetAllocated: 'IDR 42B',
    budgetDisbursed: '48%',
    fundingSource: 'APBD',
    nodeQuorum: 3,
    chainRef: 'https://basescan.org/tx/0x5fac91...',
    alerts: ['Frekuensi getaran > threshold', 'Node Cimahi minta inspeksi manual']
  },
  {
    id: 'TR003',
    name: 'Gedung Arsip Nasional',
    category: 'building',
    condition: 'critical',
    healthScore: 41,
    lastUpdate: '2025-01-10 13:58',
    sensors: { temperature: 39, humidity: 89 },
    location: { lat: -6.17539, lng: 106.82715, address: 'Jakarta' },
    budgetAllocated: 'IDR 27B',
    budgetDisbursed: '82%',
    fundingSource: 'APBN',
    nodeQuorum: 4,
    alerts: [
      'HVAC rusak sejak 6 Jan, dokumen berisiko jamur',
      'Menunggu bukti tender perbaikan'
    ]
  },
  {
    id: 'TR004',
    name: 'PLTS Nusa Penida',
    category: 'energy',
    condition: 'normal',
    healthScore: 95,
    lastUpdate: '2025-01-10 13:40',
    sensors: { temperature: 31, pressure: 1.2 },
    location: { lat: -8.72795, lng: 115.5444, address: 'Bali' },
    budgetAllocated: 'IDR 210B',
    budgetDisbursed: '57%',
    fundingSource: 'Public-Private',
    nodeQuorum: 6,
    chainRef: 'https://basescan.org/tx/0xb7aa47...',
    alerts: ['Output harian sesuai baseline', 'Panel dibersihkan 48 jam lalu']
  },
  {
    id: 'TR005',
    name: 'Embung Wae Mata',
    category: 'water',
    condition: 'warning',
    healthScore: 62,
    lastUpdate: '2025-01-10 12:55',
    sensors: { waterLevel: 145, humidity: 83 },
    location: { lat: -8.6432, lng: 122.205, address: 'Kab. Flores Timur' },
    budgetAllocated: 'IDR 18B',
    budgetDisbursed: '39%',
    fundingSource: 'APBD',
    nodeQuorum: 3,
    alerts: ['Sedimentasi tinggi, kapasitas turun 12%']
  },
  {
    id: 'TR006',
    name: 'Data Center Pemerintah Nusantara',
    category: 'building',
    condition: 'normal',
    healthScore: 88,
    lastUpdate: '2025-01-10 12:20',
    sensors: { temperature: 23, humidity: 48 },
    location: { lat: -0.918, lng: 116.867, address: 'IKN, Kalimantan Timur' },
    budgetAllocated: 'IDR 540B',
    budgetDisbursed: '71%',
    fundingSource: 'BUMN',
    nodeQuorum: 5,
    chainRef: 'https://basescan.org/tx/0x6fe01c...',
    alerts: ['Backup generator diuji 7 Jan, status OK']
  }
];