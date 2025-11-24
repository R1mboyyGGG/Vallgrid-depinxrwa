export interface Asset {
  id: string;
  name: string;
  type:
    | 'land'
    | 'building'
    | 'infrastructure'
    | 'energy'
    | 'warehouse'
    | 'office'
    | 'apartment'
    | 'hotel'
    | 'resort';
  status: 'verified' | 'pending' | 'rejected';
  value: string;              // Nilai tercatat (misal rupiah / USD)
  yield: string;              // Dipakai sebagai Integrity Score
  price: string;              // Estimasi anggaran / CAPEX terserap
  location: {
    address: string;
    city: string;
    province: string;
    lat: number;
    lng: number;
  };
  owner: string;
  ownership: 'Government' | 'Public' | 'BUMN' | 'Private';
  verifiedBy: number;
  description: string;
  images: string[];
  documents: string[];
  contractAddress?: string;
  txHash?: string;
  explorerUrl?: string;
  verificationDate?: string;
  listedDate: string;
  lastAuditedAt?: string;
  updatedAt?: string;
  createdAt?: string;
  notes?: string;
  health?: {
    status: 'normal' | 'warning' | 'critical';
    score: number;
    comment?: string;
  };
  riskScore?: number;
  totalInvestors?: number;    // Di UI baru diasumsikan sebagai jumlah saksi/kontributor komunitas
  minInvestment?: string;
}

export const dummyAssets: Asset[] = [
  {
    id: 'asset-jkc-flyover',
    name: 'Flyover Jakarta–Cikampek Segmen 2',
    type: 'infrastructure',
    status: 'verified',
    value: '\$12,500,000',
    yield: '92 (Integrity)',
    price: 'IDR 185B',
    location: {
      address: 'KM 31 Tol Jakarta-Cikampek',
      city: 'Karawang',
      province: 'Jawa Barat',
      lat: -6.325,
      lng: 107.296
    },
    owner: '0x9f1A8c....c4D3',
    ownership: 'Government',
    verifiedBy: 5,
    description:
      'Segmen flyover elevated toll yang krusial untuk distribusi logistik. Quorum node memastikan klaim perawatan sesuai fakta lapangan.',
    images: ['🛣️'],
    documents: ['bast_perawatan.pdf', 'laporan_konsultan_struktur.pdf'],
    contractAddress: '0xF1a2...00af',
    txHash: 'https://basescan.org/tx/0x93db8cf0e9c6f1a2b5a8d33fa113fbb0ae1f2231b0c41406f1c9c4a27a1f7710',
    verificationDate: '2024-11-19',
    listedDate: '2024-11-05',
    lastAuditedAt: '2024-11-19T04:30:00Z',
    notes: 'Retakan halus ditemukan pada girder G4, telah dijadwalkan injeksi epoxy.',
    health: { status: 'warning', score: 74, comment: 'Pengukuran defleksi meningkat 2mm.' },
    riskScore: 41,
    totalInvestors: 18
  },
  {
    id: 'asset-rs-papua',
    name: 'Rumah Sakit Modular Jayapura',
    type: 'building',
    status: 'verified',
    value: '\$6,800,000',
    yield: '95 (Integrity)',
    price: 'IDR 104B',
    location: {
      address: 'Jl. Koti, Abepura',
      city: 'Jayapura',
      province: 'Papua',
      lat: -2.5763,
      lng: 140.686
    },
    owner: '0x5b33cA....a990',
    ownership: 'Government',
    verifiedBy: 7,
    description:
      'Fasilitas kesehatan modular 120 tempat tidur. Node setempat memverifikasi ketersediaan peralatan sebelum pembayaran termin.',
    images: ['🏥'],
    documents: ['serah_terima_fisik.pdf', 'laporan_disinfeksi.pdf'],
    contractAddress: '0xA55c...19d1',
    txHash: 'https://basescan.org/tx/0xb7aab64bb6a12d934a2caa0c9e14fb6d9f36f33d6d1a78a8401fa477d12f9e3d',
    verificationDate: '2024-11-17',
    listedDate: '2024-11-02',
    lastAuditedAt: '2024-11-17T08:12:00Z',
    notes: 'Peralatan ICU lengkap, mismatch inventaris nol.',
    health: { status: 'normal', score: 88 },
    riskScore: 18,
    totalInvestors: 24
  },
  {
    id: 'asset-plts-kupang',
    name: 'PLTS Terdistribusi Kupang 50MW',
    type: 'energy',
    status: 'pending',
    value: '\$8,900,000',
    yield: '87 (Integrity)',
    price: 'IDR 135B',
    location: {
      address: 'Desa Oeltua, Kabupaten Kupang',
      city: 'Kupang',
      province: 'Nusa Tenggara Timur',
      lat: -10.1718,
      lng: 123.6075
    },
    owner: '0x83c991....2b4E',
    ownership: 'BUMN',
    verifiedBy: 4,
    description:
      'Pembangkit listrik tenaga surya 50MW untuk memasok jaringan timur. Node sedang menunggu foto drone terbaru dan pembacaan inverter.',
    images: ['☀️'],
    documents: ['ppa_agreement.pdf', 'amiz_survey.pdf'],
    listedDate: '2024-11-20',
    lastAuditedAt: '2024-11-21T01:00:00Z',
    notes: 'Node Bali belum mengunggah laporan termal modul.',
    health: { status: 'warning', score: 63, comment: 'Debu tinggi, output turun 6%.' },
    riskScore: 58,
    totalInvestors: 12
  },
  {
    id: 'asset-terminal-mamminasata',
    name: 'Terminal BRT Mamminasata',
    type: 'infrastructure',
    status: 'verified',
    value: '\$4,200,000',
    yield: '89 (Integrity)',
    price: 'IDR 62B',
    location: {
      address: 'Jl. Perintis Kemerdekaan',
      city: 'Makassar',
      province: 'Sulawesi Selatan',
      lat: -5.126,
      lng: 119.493
    },
    owner: '0x7A4d11....f93c',
    ownership: 'Government',
    verifiedBy: 6,
    description:
      'Terminal utama untuk koridor BRT Mamminasata. Sensor penumpang dan CCTV node komunitas memastikan kapasitas sesuai klaim operator.',
    images: ['🚌'],
    documents: ['sertifikasi_kelaikan.pdf', 'laporan_kapasitas_penumpang.pdf'],
    contractAddress: '0x6b40...77d2',
    txHash: 'https://basescan.org/tx/0x5a0e84f634dba9a2fa1830996515f48740aa7dc4fdf6e76cb0d85354f4867ad1',
    verificationDate: '2024-11-18',
    listedDate: '2024-11-01',
    lastAuditedAt: '2024-11-18T06:45:00Z',
    notes: 'Tidak ditemukan deviasi volume tiket.',
    health: { status: 'normal', score: 81 },
    riskScore: 27,
    totalInvestors: 19
  },
  {
    id: 'asset-rusun-nusantara',
    name: 'Rusun ASN Nusantara',
    type: 'building',
    status: 'pending',
    value: '\$1,950,000',
    yield: '78 (Integrity)',
    price: 'IDR 30B',
    location: {
      address: 'Kawasan IKN Nusantara',
      city: 'Penajam Paser Utara',
      province: 'Kalimantan Timur',
      lat: -0.918,
      lng: 116.867
    },
    owner: '0x55e991....d0FF',
    ownership: 'Government',
    verifiedBy: 3,
    description:
      'Rusun untuk ASN tahap awal IKN. Tim node menunggu akses dokumen as-built sebelum mencatat di chain.',
    images: ['🏗️'],
    documents: ['progress_report_week46.pdf'],
    listedDate: '2024-11-22',
    lastAuditedAt: '2024-11-22T09:10:00Z',
    notes: 'Quorum belum tercapai, butuh node Balikpapan.',
    health: { status: 'warning', score: 60, comment: 'Kelembapan tinggi, cat blister.' },
    riskScore: 65,
    totalInvestors: 7
  },
  {
    id: 'asset-irigasi-karanganyar',
    name: 'Saluran Irigasi Karanganyar',
    type: 'infrastructure',
    status: 'verified',
    value: '\$980,000',
    yield: '90 (Integrity)',
    price: 'IDR 15B',
    location: {
      address: 'Sub DAS Colo Timur',
      city: 'Karanganyar',
      province: 'Jawa Tengah',
      lat: -7.623,
      lng: 111.003
    },
    owner: '0x43c811....a77B',
    ownership: 'Government',
    verifiedBy: 4,
    description:
      'Normalisasi saluran irigasi 17 km untuk sawah. Sensor kelembapan dan debit dipasang oleh node petani.',
    images: ['🌾'],
    documents: ['laporan_debit.pdf', 'bast_rehab.pdf'],
    contractAddress: '0x2A1d...b3c5',
    verificationDate: '2024-11-13',
    listedDate: '2024-10-29',
    lastAuditedAt: '2024-11-13T02:20:00Z',
    notes: 'Debit stabil, deviasi <2%.',
    health: { status: 'normal', score: 86 },
    riskScore: 24,
    totalInvestors: 9
  },
  {
    id: 'asset-gudang-logistik-cimahi',
    name: 'Gudang Logistik BUMN Cimahi',
    type: 'warehouse',
    status: 'rejected',
    value: '\$1,350,000',
    yield: '55 (Integrity)',
    price: 'IDR 21B',
    location: {
      address: 'Jl. Raya Baros',
      city: 'Cimahi',
      province: 'Jawa Barat',
      lat: -6.8724,
      lng: 107.5424
    },
    owner: '0x3c8F91....1b9d',
    ownership: 'BUMN',
    verifiedBy: 2,
    description:
      'Gudang distribusi bantuan pangan. Validasi ditolak karena bukti sertipikat dan foto drone tidak sinkron.',
    images: ['🏭'],
    documents: ['sertipikat_scan.pdf'],
    listedDate: '2024-11-08',
    lastAuditedAt: '2024-11-09T11:00:00Z',
    notes: 'Koordinat GPS berbeda 120m dari dokumen. Di-flag untuk audit BPKP.',
    health: { status: 'critical', score: 32, comment: 'Potensi tumpang tindih lahan.' },
    riskScore: 92,
    totalInvestors: 3
  },
  {
    id: 'asset-hotel-malioboro',
    name: 'Revitalisasi Heritage Malioboro',
    type: 'hotel',
    status: 'verified',
    value: '\$3,150,000',
    yield: '88 (Integrity)',
    price: 'IDR 48B',
    location: {
      address: 'Jl. Malioboro No. 88',
      city: 'Yogyakarta',
      province: 'DI Yogyakarta',
      lat: -7.7928,
      lng: 110.3695
    },
    owner: '0x6a4B35....7E2c',
    ownership: 'BUMN',
    verifiedBy: 6,
    description:
      'Revitalisasi bangunan heritage untuk wisata edukasi. Komunitas heritage ikut menjadi node validator.',
    images: ['🏨'],
    documents: ['izin_cagar_budaya.pdf', 'rencana_restorasi.pdf'],
    contractAddress: '0x2468...1357',
    verificationDate: '2024-11-16',
    listedDate: '2024-11-03',
    lastAuditedAt: '2024-11-16T05:50:00Z',
    notes: 'Material sesuai spesifikasi kayu jati.',
    health: { status: 'normal', score: 84 },
    riskScore: 33,
    totalInvestors: 16
  },
  {
    id: 'asset-pasar-ambon',
    name: 'Pasar Rakyat Ambon Digital',
    type: 'building',
    status: 'pending',
    value: '\$2,150,000',
    yield: '73 (Integrity)',
    price: 'IDR 33B',
    location: {
      address: 'Jl. Tulukabessy',
      city: 'Ambon',
      province: 'Maluku',
      lat: -3.695,
      lng: 128.181
    },
    owner: '0x4C5d99....00a1',
    ownership: 'Government',
    verifiedBy: 3,
    description:
      'Revitalisasi pasar tradisional dengan POS digital. Node komunitas sedang menunggu bukti instalasi IoT timbang.',
    images: ['🛒'],
    documents: ['blueprint_iot.pdf'],
    listedDate: '2024-11-21',
    lastAuditedAt: '2024-11-21T13:00:00Z',
    notes: 'Butuh bukti pemasangan timbangan digital dari vendor.',
    health: { status: 'warning', score: 58 },
    riskScore: 54,
    totalInvestors: 6
  },
  {
    id: 'asset-lahan-bsd',
    name: 'Ruang Terbuka Hijau BSD Blok 7',
    type: 'land',
    status: 'verified',
    value: '\$520,000',
    yield: '80 (Integrity)',
    price: 'IDR 8B',
    location: {
      address: 'Green Office Park',
      city: 'Tangerang Selatan',
      province: 'Banten',
      lat: -6.3019,
      lng: 106.6519
    },
    owner: '0x4H8f75....5H7i',
    ownership: 'Public',
    verifiedBy: 4,
    description:
      'Lahan RTH yang sering diklaim pihak swasta. Hash sertipikat dan foto satelit dikunci agar tidak dialihfungsikan.',
    images: ['🌳'],
    documents: ['sertipikat_rth.pdf', 'foto_udara_oktober.png'],
    contractAddress: '0x9c41...bb90',
    verificationDate: '2024-11-15',
    listedDate: '2024-11-04',
    lastAuditedAt: '2024-11-15T03:40:00Z',
    notes: 'Tidak ada aktivitas bangunan liar.',
    health: { status: 'normal', score: 82 },
    riskScore: 22,
    totalInvestors: 11
  }
];