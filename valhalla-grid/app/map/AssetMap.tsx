'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Asset } from '../libb/dummy-data';
import Link from 'next/link';
import { FaShieldAlt, FaRegHandshake, FaHistory } from 'react-icons/fa';

// ---- Leaflet icon fix ----
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
  });
}

interface AssetMapProps {
  assets: Asset[];
  selectedAsset?: string | null;
}

const STATUS_COPY: Record<Asset['status'], { label: string; description: string; color: string }> = {
  verified: {
    label: 'Data Valid',
    description: 'Sudah lolos quorum ≥ 3 node independen',
    color: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
  },
  pending: {
    label: 'Menunggu Validasi',
    description: 'Butuh konfirmasi node tambahan',
    color: 'bg-amber-500/15 text-amber-200 border-amber-400/40'
  },
  rejected: {
    label: 'Perlu Investigasi',
    description: 'Node menemukan selisih atau konflik data',
    color: 'bg-rose-500/15 text-rose-200 border-rose-400/40'
  }
};

const markerColors: Record<Asset['status'], string> = {
  verified: '#10b981',
  pending: '#f59e0b',
  rejected: '#ef4444'
};

const getMarkerIcon = (status: Asset['status'], isSelected = false) => {
  const color = markerColors[status];
  const size = isSelected ? 46 : 30;

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        border:3px solid #fff;
        background:${color};
        box-shadow:0 10px 25px rgba(0,0,0,.35);
        position:relative;
      ">
        <span style="
          position:absolute;
          inset:5px;
          border-radius:50%;
          border:2px solid rgba(255,255,255,.45);
        "></span>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
};

function MapController({ assets, selectedAsset }: { assets: Asset[]; selectedAsset: string | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedAsset) {
      const focus = assets.find((a) => a.id === selectedAsset);
      if (focus) {
        map.flyTo([focus.location.lat, focus.location.lng], 13, { duration: 1.2 });
      }
      return;
    }

    if (assets.length > 0) {
      const bounds = L.latLngBounds(assets.map((a) => [a.location.lat, a.location.lng]));
      map.fitBounds(bounds, { padding: [60, 60], maxZoom: 10 });
    }
  }, [assets, selectedAsset, map]);

  return null;
}

export default function AssetMap({ assets, selectedAsset }: AssetMapProps) {
  if (assets.length === 0) {
    return (
      <div className="h-full w-full rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400">
        Tidak ada laporan aset yang siap divisualisasikan.
      </div>
    );
  }

  return (
    <MapContainer
      center={[-2.5489, 118.0149]}
      zoom={5}
      scrollWheelZoom
      zoomControl={false}
      className="rounded-2xl h-full w-full ring-1 ring-slate-800"
    >
      <MapController assets={assets} selectedAsset={selectedAsset || null} />

      <TileLayer
        attribution='Data © <a href="https://www.openstreetmap.org">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {assets.map((asset) => {
        const statusCopy = STATUS_COPY[asset.status];
        const nodeQuorum = asset.verifiedBy ?? 0;
        const lastAudit = asset.lastAuditedAt ?? asset.updatedAt ?? asset.createdAt;
        const txHash = asset.txHash ?? asset.explorerUrl;

        return (
          <Marker
            key={asset.id}
            position={[asset.location.lat, asset.location.lng]}
            icon={getMarkerIcon(asset.status, selectedAsset === asset.id)}
          >
            <Popup className="custom-popup max-w-[360px] !bg-slate-900 !text-slate-100">
              <div className="space-y-4">
                <header>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Public Asset Record</p>
                  <h3 className="text-lg font-semibold text-white">{asset.name}</h3>
                  <p className="text-sm text-slate-400">
                    {asset.location.city}, {asset.location.province}
                  </p>
                </header>

                <div
                  className={`rounded-2xl border px-3 py-2 text-sm font-medium flex items-start gap-3 ${statusCopy.color}`}
                >
                  <FaShieldAlt className="text-base mt-1" />
                  <div>
                    <p className="text-base font-semibold">{statusCopy.label}</p>
                    <p className="text-xs opacity-80">{statusCopy.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-slate-800/70 p-3 border border-slate-700">
                    <p className="text-xs text-slate-400">Kategori Aset</p>
                    <p className="text-base font-semibold capitalize">{asset.type}</p>
                  </div>
                  <div className="rounded-xl bg-slate-800/70 p-3 border border-slate-700">
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <FaRegHandshake /> Quorum Node
                    </p>
                    <p className="text-base font-semibold">{nodeQuorum} / 5</p>
                    <p className="text-[11px] text-slate-400">Minimal 3 untuk finalisasi</p>
                  </div>
                  <div className="rounded-xl bg-slate-800/70 p-3 border border-slate-700 col-span-2">
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <FaHistory /> Jejak Audit
                    </p>
                    <p className="font-semibold">
                      {lastAudit ? new Date(lastAudit).toLocaleString('id-ID') : '–'}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {asset.ownership ? `Status: ${asset.ownership.toUpperCase()}` : 'Kepemilikan tercatat di dokumen resmi'}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <p className="font-semibold text-slate-200">Catatan Lapangan</p>
                  <p className="leading-relaxed">
                    {asset.notes ??
                      'Koordinat dan dokumentasi aset dikirim oleh node lapangan lalu dicocokkan oleh validator regional untuk mencegah mafia tanah.'}
                  </p>
                </div>

                <Link
                  href={txHash ? txHash : `/asset/${asset.id}`}
                  target={txHash ? '_blank' : undefined}
                  className="block w-full text-center rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 font-semibold py-2.5 shadow-lg shadow-indigo-900/40"
                >
                  {txHash ? 'Lihat Bukti On-chain' : 'Lihat Detail Verifikasi'}
                </Link>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}