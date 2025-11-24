'use client';

import { useMemo, useState } from 'react';
import {
  FaShieldAlt,
  FaChartPie,
  FaNetworkWired,
  FaExclamationTriangle,
  FaClipboardList,
  FaHistory,
  FaLink,
  FaWater,
  FaBolt
} from 'react-icons/fa';
import TreasuryMap from '../components/TreasuryMap';
import { dummyTreasury } from '../libb/dummy-treasury';

type TabKey = 'map' | 'ledger';

const formatIDR = (value: number) =>
  `IDR ${(value / 1_000_000_000).toFixed(1)}T`.replace('.0', '');

const parseBudget = (raw: string) => {
  const numeric = parseFloat(raw.replace(/[^\d.]/g, ''));
  return isNaN(numeric) ? 0 : numeric;
};

const parsePercent = (raw: string) => {
  const numeric = parseFloat(raw.replace('%', ''));
  return isNaN(numeric) ? 0 : numeric;
};

const conditionLabel: Record<string, string> = {
  normal: 'Stabil',
  warning: 'Pantau',
  critical: 'Butuh Aksi'
};

export default function TreasuryPage() {
  const [activeTab, setActiveTab] = useState<TabKey>('map');
  const [selected, setSelected] = useState<string | null>(null);

  const stats = useMemo(() => {
    const totals = dummyTreasury.reduce(
      (acc, asset) => {
        acc.allocated += parseBudget(asset.budgetAllocated);
        acc.disbursed += parsePercent(asset.budgetDisbursed);
        acc.nodeVotes += asset.nodeQuorum;
        acc.alerts += asset.condition !== 'normal' ? 1 : 0;
        return acc;
      },
      { allocated: 0, disbursed: 0, nodeVotes: 0, alerts: 0 }
    );

    return {
      protectedBudget: formatIDR(totals.allocated),
      avgDisbursement: `${(totals.disbursed / dummyTreasury.length).toFixed(1)}%`,
      avgNodeQuorum: `${(totals.nodeVotes / dummyTreasury.length).toFixed(1)} node`,
      flaggedAssets: totals.alerts
    };
  }, []);

  const conditionCounts = useMemo(() => {
    return dummyTreasury.reduce(
      (acc, asset) => {
        acc[asset.condition] = (acc[asset.condition] || 0) + 1;
        return acc;
      },
      { normal: 0, warning: 0, critical: 0 } as Record<'normal' | 'warning' | 'critical', number>
    );
  }, []);

  const ledgerFeed = [
    {
      id: 'LG-2401',
      program: 'Flyover Jakarta–Cikampek',
      action: 'Release',
      amount: 'IDR 12.4B',
      authority: 'Dirjen Bina Marga',
      hash: '0x93db...7710',
      timestamp: '12 menit lalu'
    },
    {
      id: 'LG-2402',
      program: 'PLTS Nusa Penida',
      action: 'Escrow',
      amount: 'IDR 8.1B',
      authority: 'PT LEN',
      hash: '0xb7aa...9e3d',
      timestamp: '28 menit lalu'
    },
    {
      id: 'LG-2403',
      program: 'Gedung Arsip Nasional',
      action: 'Freeze',
      amount: 'IDR 2.9B',
      authority: 'BPKP',
      hash: '0x5fac...bb20',
      timestamp: '45 menit lalu'
    },
    {
      id: 'LG-2404',
      program: 'Embung Wae Mata',
      action: 'Dispatch',
      amount: 'IDR 380M',
      authority: 'Pemprov NTT',
      hash: '0x2af4...991a',
      timestamp: '1 jam lalu'
    }
  ];

  const selectedAsset = selected ? dummyTreasury.find((asset) => asset.id === selected) : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Public Asset Watch</p>
          <h1 className="text-4xl font-bold">Dashboard Transparansi Treasury</h1>
          <p className="text-slate-400 max-w-3xl">
            Pantau pergerakan anggaran, sensor lapangan, dan bukti on-chain untuk aset publik rawan mafia tanah.
          </p>
        </header>

        {/* KPI cards */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon={<FaShieldAlt />} label="Anggaran terlindungi" value={stats.protectedBudget} sub="Total program diawasi" />
          <StatCard icon={<FaChartPie />} label="Rata-rata pencairan" value={stats.avgDisbursement} sub="Disbursed vs alokasi" />
          <StatCard icon={<FaNetworkWired />} label="Quorum node" value={stats.avgNodeQuorum} sub="Validator independen" />
          <StatCard icon={<FaExclamationTriangle />} label="Aset butuh aksi" value={stats.flaggedAssets} sub="Status warning/critical" />
        </section>

        {/* Tabs */}
        <div className="flex gap-3">
          <TabButton active={activeTab === 'map'} onClick={() => setActiveTab('map')}>
            Peta & Status
          </TabButton>
          <TabButton active={activeTab === 'ledger'} onClick={() => setActiveTab('ledger')}>
            Ledger Audit
          </TabButton>
        </div>

        {activeTab === 'map' ? (
          <div className="space-y-6">
            <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 h-[520px] rounded-3xl border border-slate-800 overflow-hidden">
                <TreasuryMap assets={dummyTreasury} selected={selected} />
              </div>

              <aside className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
                <div>
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <FaClipboardList className="text-sky-400" /> Ringkasan Kondisi
                  </h3>
                  <div className="mt-4 space-y-3">
                    {(['normal', 'warning', 'critical'] as const).map((key) => (
                      <ConditionRow key={key} label={conditionLabel[key]} value={conditionCounts[key]} condition={key} />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
                  <h4 className="text-sm uppercase tracking-wide text-slate-400">Catatan Node</h4>
                  <ul className="text-sm text-slate-200 space-y-2">
                    <li>• 92 foto udara diverifikasi minggu ini</li>
                    <li>• 11 laporan sensor otomatis eskalasi ke BPKP</li>
                    <li>• 4 wilayah meminta akses publik ke hash kontrak</li>
                  </ul>
                </div>
              </aside>
            </section>

            {/* Asset table */}
            <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h3 className="text-xl font-semibold">Daftar Program Pengawasan</h3>
                <p className="text-sm text-slate-500">
                  Klik baris untuk fokus ke peta • Total {dummyTreasury.length} aset
                </p>
              </div>

              <div className="overflow-auto rounded-2xl border border-slate-800">
                <table className="min-w-full divide-y divide-slate-800 text-sm">
                  <thead className="bg-slate-900/70 text-slate-400 uppercase text-xs">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Program</th>
                      <th className="px-4 py-3 text-left font-semibold">Kategori</th>
                      <th className="px-4 py-3 text-left font-semibold">Alokasi</th>
                      <th className="px-4 py-3 text-left font-semibold">Disbursed</th>
                      <th className="px-4 py-3 text-left font-semibold">Node</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Bukti</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {dummyTreasury.map((asset) => (
                      <tr
                        key={asset.id}
                        onClick={() => setSelected((prev) => (prev === asset.id ? null : asset.id))}
                        className={`cursor-pointer transition hover:bg-slate-800/60 ${
                          selected === asset.id ? 'bg-slate-800/80' : ''
                        }`}
                      >
                        <td className="px-4 py-3">
                          <p className="font-semibold">{asset.name}</p>
                          <p className="text-xs text-slate-500">{asset.location.address}</p>
                        </td>
                        <td className="px-4 py-3 capitalize">
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-3 py-1 text-xs">
                            {asset.category === 'water' ? <FaWater /> : asset.category === 'energy' ? <FaBolt /> : '🏛️'} {asset.category}
                          </span>
                        </td>
                        <td className="px-4 py-3">{asset.budgetAllocated}</td>
                        <td className="px-4 py-3">{asset.budgetDisbursed}</td>
                        <td className="px-4 py-3">{asset.nodeQuorum} node</td>
                        <td className="px-4 py-3">
                          <StatusBadge condition={asset.condition} />
                        </td>
                        <td className="px-4 py-3">
                          {asset.chainRef ? (
                            <a
                              href={asset.chainRef}
                              target="_blank"
                              className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 text-xs"
                              rel="noreferrer"
                            >
                              <FaLink />
                              Basescan
                            </a>
                          ) : (
                            <span className="text-xs text-slate-500">Belum on-chain</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {selectedAsset && (
                <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                  <h4 className="text-lg font-semibold mb-3">Detail Singkat: {selectedAsset.name}</h4>
                  <div className="grid gap-4 md:grid-cols-2 text-sm text-slate-200">
                    <div>
                      <p className="text-slate-400 text-xs uppercase">Sensor terakhir</p>
                      <ul className="mt-1 space-y-1">
                        {selectedAsset.sensors.traffic && <li>• Traffic {selectedAsset.sensors.traffic} kendaraan/jam</li>}
                        {selectedAsset.sensors.vibration && <li>• Getaran {selectedAsset.sensors.vibration} m/s²</li>}
                        {selectedAsset.sensors.temperature && <li>• Suhu {selectedAsset.sensors.temperature} °C</li>}
                        {selectedAsset.sensors.humidity && <li>• Kelembapan {selectedAsset.sensors.humidity}%</li>}
                        {selectedAsset.sensors.waterLevel && <li>• Tinggi air {selectedAsset.sensors.waterLevel} cm</li>}
                        {selectedAsset.sensors.pressure && <li>• Tekanan {selectedAsset.sensors.pressure} bar</li>}
                      </ul>
                    </div>
                    <div>
                      <p className="text-slate-400 text-xs uppercase">Catatan audit</p>
                      <ul className="mt-1 space-y-1">
                        {(selectedAsset.alerts ?? ['Tidak ada catatan tambahan']).map((alert, idx) => (
                          <li key={idx}>• {alert}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : (
          <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <FaHistory className="text-sky-400" /> Ledger Audit Publik
            </h3>
            <p className="text-sm text-slate-500">
              Riwayat tindakan anggaran (release, freeze, escrow) yang hash-nya sudah dikunci ke Base / Arweave.
            </p>

            <div className="space-y-3">
              {ledgerFeed.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{entry.id}</p>
                    <h4 className="text-lg font-semibold">{entry.program}</h4>
                    <p className="text-sm text-slate-400">{entry.action} • {entry.amount}</p>
                  </div>
                  <div className="text-sm text-slate-300">
                    <p>{entry.authority}</p>
                    <p className="text-xs text-slate-500">{entry.timestamp}</p>
                  </div>
                  <a
                    href={`https://basescan.org/tx/${entry.hash.replace('0x', '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sky-300 text-sm hover:text-sky-200"
                  >
                    <FaLink /> {entry.hash}
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

/* ---------- Sub components ---------- */

function StatCard({
  icon,
  label,
  value,
  sub
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-inner shadow-black/30">
      <div className="flex items-center gap-2 text-slate-400 text-xs uppercase tracking-wide">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
    </div>
  );
}

function TabButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition ${
        active ? 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-lg shadow-sky-900/40' : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

function ConditionRow({
  label,
  value,
  condition
}: {
  label: string;
  value: number;
  condition: 'normal' | 'warning' | 'critical';
}) {
  const colors = {
    normal: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20',
    warning: 'text-amber-300 bg-amber-500/10 border-amber-500/20',
    critical: 'text-rose-300 bg-rose-500/10 border-rose-500/20'
  }[condition];

  return (
    <div className={`flex items-center justify-between rounded-2xl border px-4 py-2 ${colors}`}>
      <span>{label}</span>
      <span className="text-lg font-semibold">{value}</span>
    </div>
  );
}

function StatusBadge({ condition }: { condition: 'normal' | 'warning' | 'critical' }) {
  const config = {
    normal: { text: 'Stabil', classes: 'bg-emerald-500/15 text-emerald-300' },
    warning: { text: 'Pantau', classes: 'bg-amber-500/15 text-amber-300' },
    critical: { text: 'Butuh Aksi', classes: 'bg-rose-500/15 text-rose-300' }
  }[condition];

  return (
    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classes}`}>{config.text}</span>
  );
}