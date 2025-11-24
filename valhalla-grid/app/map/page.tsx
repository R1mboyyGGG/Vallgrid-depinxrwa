'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { dummyAssets } from '../libb/dummy-data';
import type { Asset } from '../libb/dummy-data';
import {
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaFilter,
  FaSearch,
  FaMapMarkedAlt,
  FaTh,
  FaLandmark,
  FaBuilding,
  FaWarehouse,
  FaBolt,
  FaRoute,
  FaShieldAlt,
  FaHistory,
  FaRegHandshake,
  FaTimes
} from 'react-icons/fa';

const AssetMap = dynamic(() => import('./AssetMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-slate-900/80 animate-pulse rounded-xl flex items-center justify-center border border-slate-800">
      <div className="text-center">
        <div className="text-5xl mb-3 animate-bounce">🛰️</div>
        <span className="text-slate-400 text-lg">Menarik data node...</span>
      </div>
    </div>
  )
});

type StatusFilter = Asset['status'] | 'all' | 'attention';
type SortKey = 'latest' | 'value-high' | 'value-low' | 'risk-high';

const getNumericValue = (raw?: string) => {
  if (!raw) return 0;
  const parsed = parseFloat(raw.replace(/[^\d.]/g, ''));
  return isNaN(parsed) ? 0 : parsed;
};

const getAuditTimestamp = (asset: Asset) => {
  const ts =
    asset.verificationDate ||
    (asset as any).lastAuditedAt ||
    (asset as any).updatedAt ||
    asset.listedDate;
  return ts ? new Date(ts).getTime() : 0;
};

const getRiskScore = (asset: Asset) => {
  if ((asset as any).riskScore) return Number((asset as any).riskScore);
  if (asset.status === 'rejected') return 95;
  if (asset.status === 'pending') return 70;
  return 20;
};

const STATUS_LABEL: Record<StatusFilter, string> = {
  all: 'Semua',
  verified: 'Terverifikasi',
  pending: 'Menunggu',
  rejected: 'Investigasi',
  attention: 'Butuh Aksi'
};

const TYPE_OPTIONS = [
  { key: 'all', label: 'Semua Tipe' },
  { key: 'infrastructure', label: 'Infrastruktur' },
  { key: 'building', label: 'Bangunan' },
  { key: 'land', label: 'Lahan' },
  { key: 'warehouse', label: 'Gudang' },
  { key: 'energy', label: 'Energi' }
] as const;

const getTypeIcon = (type: Asset['type']) => {
  switch (type) {
    case 'infrastructure':
    case 'land':
      return <FaRoute className="text-emerald-400" />;
    case 'warehouse':
      return <FaWarehouse className="text-slate-300" />;
    case 'energy':
      return <FaBolt className="text-yellow-400" />;
    case 'office':
    case 'building':
      return <FaBuilding className="text-indigo-300" />;
    default:
      return <FaLandmark className="text-slate-200" />;
  }
};

export default function AssetMapPage() {
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<StatusFilter>('all');
  const [filterType, setFilterType] = useState<(typeof TYPE_OPTIONS)[number]['key']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');
  const [sortBy, setSortBy] = useState<SortKey>('latest');

  const filteredAssets = dummyAssets
    .filter((asset) => {
      const matchStatus =
        filterStatus === 'all'
          ? true
          : filterStatus === 'attention'
          ? asset.status !== 'verified'
          : asset.status === filterStatus;
      const matchType = filterType === 'all' ? true : asset.type === filterType;
      const matchSearch =
        searchQuery === '' ||
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.location.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.location.address.toLowerCase().includes(searchQuery.toLowerCase());
      return matchStatus && matchType && matchSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'value-high':
          return getNumericValue(b.value) - getNumericValue(a.value);
        case 'value-low':
          return getNumericValue(a.value) - getNumericValue(b.value);
        case 'risk-high':
          return getRiskScore(b) - getRiskScore(a);
        case 'latest':
        default:
          return getAuditTimestamp(b) - getAuditTimestamp(a);
      }
    });

  const stats = {
    total: dummyAssets.length,
    quorum: dummyAssets.filter((a) => (a.verifiedBy || 0) >= 3).length,
    pending: dummyAssets.filter((a) => a.status === 'pending').length,
    flagged: dummyAssets.filter((a) => a.status === 'rejected').length,
    verifiedValue: dummyAssets.reduce((sum, a) => sum + getNumericValue(a.value), 0),
    nodeVotes: dummyAssets.reduce((sum, a) => sum + (a.verifiedBy || 0), 0)
  };

  const handleSelectAsset = useCallback((assetId: string) => {
    setSelectedAsset(assetId);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedAsset(null);
  }, []);

  const selectedAssetData = selectedAsset ? dummyAssets.find((a) => a.id === selectedAsset) : null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-3">
          <p className="text-xs tracking-[0.3em] text-slate-400 uppercase">DePIN • RWA • Anti Mafia Tanah</p>
          <h1 className="text-4xl font-bold">Peta Pengawasan Aset Publik</h1>
          <p className="text-slate-400 max-w-2xl">
            Data lapangan dikirim node komunitas, diverifikasi silang, lalu diikat ke Base/TON untuk mencegah manipulasi
            nilai aset dan aliran anggaran.
          </p>
        </header>

        <section className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <MetricCard label="Total Aset" value={stats.total} icon={<FaMapMarkedAlt className="text-sky-400" />} />
          <MetricCard
            label="Quorum Tercapai"
            value={stats.quorum}
            sub="Node ≥ 3"
            variant="success"
            icon={<FaRegHandshake />}
          />
          <MetricCard
            label="Menunggu"
            value={stats.pending}
            sub="Butuh verifikasi"
            variant="warning"
            icon={<FaClock />}
          />
          <MetricCard
            label="Flagged"
            value={stats.flagged}
            sub="Perlu audit"
            variant="danger"
            icon={<FaTimesCircle />}
          />
          <MetricCard
            label="Nilai Terverifikasi"
            value={`\$${(stats.verifiedValue / 1_000_000).toFixed(1)}M`}
            sub="Tersimpan on-chain"
            icon={<FaShieldAlt className="text-indigo-300" />}
          />
          <MetricCard
            label="Total Voting Node"
            value={stats.nodeVotes}
            sub="24h terakhir"
            icon={<FaHistory className="text-fuchsia-300" />}
          />
        </section>

        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl/50">
          <div className="flex items-center gap-3 text-lg font-semibold">
            <FaFilter className="text-sky-400" /> Kontrol Data
          </div>

          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Cari nama aset, kota, atau ruas jalan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-sky-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FilterGroup
              label="Status Validasi"
              options={['all', 'verified', 'pending', 'attention', 'rejected'] as const}
              active={filterStatus}
              onSelect={(val) => setFilterStatus(val)}
            />

            <FilterGroup
              label="Tipe Aset"
              options={TYPE_OPTIONS.map((opt) => opt.key)}
              getLabel={(key) => TYPE_OPTIONS.find((opt) => opt.key === key)?.label ?? key}
              active={filterType}
              onSelect={(val) => setFilterType(val as any)}
            />

            <div>
              <p className="text-sm text-slate-400 mb-2 font-semibold">Urutkan</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="w-full px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 focus:ring-2 focus:ring-sky-500"
              >
                <option value="latest">Audit Terbaru</option>
                <option value="risk-high">Risiko Tertinggi</option>
                <option value="value-high">Nilai Terbesar</option>
                <option value="value-low">Nilai Terkecil</option>
              </select>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-between">
          <p className="text-slate-400">
            Menampilkan <span className="text-white font-semibold">{filteredAssets.length}</span> aset hasil laporan node.
          </p>
          <div className="flex gap-2 bg-slate-900 border border-slate-800 rounded-xl p-1">
            <ToggleButton active={viewMode === 'map'} onClick={() => setViewMode('map')}>
              <FaMapMarkedAlt /> Map View
            </ToggleButton>
            <ToggleButton active={viewMode === 'grid'} onClick={() => setViewMode('grid')}>
              <FaTh /> Grid View
            </ToggleButton>
          </div>
        </section>

        {viewMode === 'map' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[720px] rounded-3xl overflow-hidden border border-slate-800">
              <AssetMap assets={filteredAssets} selectedAsset={selectedAsset} />
            </div>

            <aside className="h-[720px] bg-slate-900 border border-slate-800 rounded-3xl overflow-y-auto">
              <div className="sticky top-0 px-5 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
                <h3 className="flex items-center gap-2 font-semibold text-lg">
                  <FaMapMarkedAlt className="text-sky-400" /> Daftar Aset
                </h3>
              </div>

              <div className="p-4 space-y-3">
                {filteredAssets.length === 0 && (
                  <div className="text-center py-20 text-slate-400">Tidak ada data sesuai filter.</div>
                )}

                {filteredAssets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => handleSelectAsset(asset.id)}
                    className={clsx(
                      'w-full rounded-2xl border text-left p-4 transition-all',
                      selectedAsset === asset.id
                        ? 'border-sky-500 bg-sky-500/10 shadow-lg shadow-sky-900/40'
                        : 'border-slate-800 bg-slate-900 hover:border-slate-600'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{getTypeIcon(asset.type)}</span>
                        <div>
                          <p className="font-semibold">{asset.name}</p>
                          <p className="text-xs text-slate-400">
                            {asset.location.city}, {asset.location.province}
                          </p>
                        </div>
                      </div>
                      <StatusChip status={asset.status} />
                    </div>

                    <div className="mt-3 text-xs space-y-2 text-slate-400">
                      <div className="flex justify-between">
                        <span>Nilai tercatat</span>
                        <span className="font-semibold text-slate-100">{asset.value}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quorum</span>
                        <span className="font-semibold text-emerald-300">{asset.verifiedBy ?? 0} node</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Audit terakhir</span>
                        <span>{asset.verificationDate ? new Date(asset.verificationDate).toLocaleDateString('id-ID') : '–'}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </aside>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAssets.length === 0 && (
              <div className="col-span-full text-center py-20 text-slate-400">
                Tidak ada data sesuai filter.
              </div>
            )}

            {filteredAssets.map((asset) => (
              <article
                key={asset.id}
                onClick={() => handleSelectAsset(asset.id)}
                className={clsx(
                  'rounded-3xl border bg-slate-900 hover:border-sky-500 transition-all cursor-pointer',
                  selectedAsset === asset.id && 'border-sky-500 shadow-lg shadow-sky-900/50'
                )}
              >
                <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border-b border-slate-800 text-7xl">
                  {getTypeIcon(asset.type)}
                </div>
                <div className="p-5 space-y-4">
                  <header className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-lg">{asset.name}</h3>
                      <p className="text-xs text-slate-400">{asset.location.city}, {asset.location.province}</p>
                    </div>
                    <StatusChip status={asset.status} />
                  </header>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <SummaryBox label="Nilai Tercatat" value={asset.value} />
                    <SummaryBox label="Quorum Node" value={`${asset.verifiedBy ?? 0}/5`} />
                    <SummaryBox label="Integrity Score" value={asset.yield || '—'} />
                    <SummaryBox
                      label="Audit Terakhir"
                      value={
                        asset.verificationDate
                          ? new Date(asset.verificationDate).toLocaleDateString('id-ID')
                          : '–'
                      }
                    />
                  </div>

                  <p className="text-xs text-slate-400">
                    Data hasil laporan node: {asset.ownership?.toUpperCase() ?? 'Publik'}. Tekan kartu buat buka detail verifikasi.
                  </p>

                  <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 font-semibold shadow-lg shadow-indigo-900/40">
                    Lihat Jejak Audit
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {selectedAssetData && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 p-6 bg-gradient-to-r from-sky-600 to-indigo-600 flex items-center justify-between text-white">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Asset Verification Report</p>
                  <h2 className="text-2xl font-bold">{selectedAssetData.name}</h2>
                  <p className="text-sm text-white/80">
                    {selectedAssetData.location.address}, {selectedAssetData.location.city}
                  </p>
                </div>
                <button
                  onClick={handleCloseModal}
                  className="text-2xl hover:text-rose-200 transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex flex-wrap gap-3">
                  <StatusChip status={selectedAssetData.status} large />
                  <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
                    {getTypeIcon(selectedAssetData.type)}
                    <span className="capitalize font-semibold">{selectedAssetData.type}</span>
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-300 flex items-center gap-2">
                    <FaRegHandshake /> Quorum {selectedAssetData.verifiedBy ?? 0} node
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailCard
                    title="Ringkasan Nilai"
                    items={[
                      { label: 'Nilai Tercatat', value: selectedAssetData.value },
                      { label: 'Estimasi Anggaran', value: selectedAssetData.price },
                      { label: 'Integrity Score', value: selectedAssetData.yield }
                    ]}
                  />
                  <DetailCard
                    title="Jejak Audit"
                    items={[
                      {
                        label: 'Terdaftar',
                        value: new Date(selectedAssetData.listedDate).toLocaleDateString('id-ID')
                      },
                      {
                        label: 'Diverifikasi',
                        value: selectedAssetData.verificationDate
                          ? new Date(selectedAssetData.verificationDate).toLocaleDateString('id-ID')
                          : 'Belum final'
                      },
                      {
                        label: 'Pemilik Tercatat',
                        value: selectedAssetData.ownership ?? 'Publik'
                      }
                    ]}
                  />
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                    <FaShieldAlt /> Narasi Pengawasan
                  </h3>
                  <p className="text-sm text-slate-300">
                    {selectedAssetData.description ??
                      'Data lapangan dikumpulkan node masyarakat, dibandingkan dengan catatan resmi, dan otomatis mengunci hash ke smart contract Base L2 agar tidak bisa dimanipulasi mafia tanah.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {(selectedAssetData.documents || []).map((doc, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-xl border border-sky-500/40 text-sky-300 bg-sky-500/5 text-sm"
                    >
                      📄 {doc}
                    </span>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 font-semibold shadow-lg shadow-indigo-900/40">
                    Buka Bukti On-chain
                  </button>
                  <button className="w-full py-3 rounded-2xl bg-slate-900 border border-slate-700 font-semibold hover:border-slate-500">
                    Unduh Laporan Node
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Reusable sub-components ---------- */

function MetricCard({
  label,
  value,
  sub,
  icon,
  variant
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon?: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger';
}) {
  const variants = {
    success: 'border-emerald-500/30 bg-emerald-500/10',
    warning: 'border-amber-500/30 bg-amber-500/10',
    danger: 'border-rose-500/30 bg-rose-500/10'
  };

  return (
    <div
      className={clsx(
        'rounded-2xl p-4 border bg-slate-900 shadow-inner shadow-black/30',
        variant ? variants[variant] : 'border-slate-800'
      )}
    >
      <div className="flex items-center gap-2 text-sm text-slate-400 mb-1">{icon}{label}</div>
      <p className="text-2xl font-semibold text-white">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  active,
  onSelect,
  getLabel
}: {
  label: string;
  options: readonly T[];
  active: T;
  onSelect: (value: T) => void;
  getLabel?: (value: T) => string;
}) {
  return (
    <div>
      <p className="text-sm text-slate-400 mb-2 font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelect(opt)}
            className={clsx(
              'px-4 py-2 rounded-xl text-sm capitalize border transition-all',
              active === opt
                ? 'bg-sky-600 text-white border-transparent shadow-lg shadow-sky-900/50'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-slate-500'
            )}
          >
            {getLabel ? getLabel(opt) : STATUS_LABEL[opt as StatusFilter] ?? opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ToggleButton({
  active,
  onClick,
  children
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'px-5 py-2 rounded-xl font-semibold flex items-center gap-2 transition-all',
        active ? 'bg-sky-600 text-white shadow-lg shadow-sky-900/40' : 'text-slate-400 hover:text-white'
      )}
    >
      {children}
    </button>
  );
}

function StatusChip({ status, large = false }: { status: Asset['status']; large?: boolean }) {
  const map = {
    verified: { text: 'Valid', classes: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
    pending: { text: 'Menunggu', classes: 'bg-amber-500/15 text-amber-200 border-amber-500/30' },
    rejected: { text: 'Investigasi', classes: 'bg-rose-500/15 text-rose-200 border-rose-500/30' }
  }[status];

  if (!map) return null;

  return (
    <span
      className={clsx(
        'border px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1',
        large && 'text-sm px-4 py-2',
        map.classes
      )}
    >
      {status === 'verified' && <FaCheckCircle />}
      {status === 'pending' && <FaClock />}
      {status === 'rejected' && <FaTimesCircle />}
      {map.text}
    </span>
  );
}

function SummaryBox({ label, value }: { label: string; value?: string | number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-base font-semibold text-white mt-1">{value ?? '–'}</p>
    </div>
  );
}

function DetailCard({
  title,
  items
}: {
  title: string;
  items: { label: string; value: string | number }[];
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 space-y-3">
      <h4 className="font-semibold text-lg">{title}</h4>
      <div className="space-y-2 text-sm">
        {items.map((item) => (
          <div key={item.label} className="flex justify-between">
            <span className="text-slate-400">{item.label}</span>
            <span className="font-semibold text-white">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}