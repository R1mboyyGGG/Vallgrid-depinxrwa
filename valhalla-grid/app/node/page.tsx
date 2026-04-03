'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAccount } from 'wagmi';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useNode } from '../contexts/NodeContext';
import {
  FaServer,
  FaNetworkWired,
  FaCheckCircle,
  FaClock,
  FaPlay,
  FaStop,
  FaCoins,
  FaTrophy,
  FaChartLine,
  FaMicrochip,
  FaMemory,
  FaWifi,
  FaHandsHelping,
  FaClipboardList,
  FaShieldAlt,
  FaExclamationTriangle
} from 'react-icons/fa';

export default function NodePage() {
  const { address, isConnected } = useAccount();
  const { nodeState, startNode, stopNode, claimRewards } = useNode();

  const [currentTime, setCurrentTime] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatAddress = (addr?: string) => (addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : '');
  const formatUptime = (sec: number) => {
    const hours = Math.floor(sec / 3600);
    const minutes = Math.floor((sec % 3600) / 60);
    const seconds = sec % 60;
    return [hours, minutes, seconds].map((val) => val.toString().padStart(2, '0')).join(':');
  };
  const formatRelativeTime = (timestamp: number | null) => {
    if (!timestamp) return 'Belum ada attestation';
    const diff = Math.max(0, Math.floor((currentTime - timestamp) / 1000));
    if (diff < 60) return `${diff}s lalu`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}j lalu`;
    return `${Math.floor(diff / 86400)}h lalu`;
  };

  const attestationHistory = useMemo(() => {
    const count = Math.min(nodeState.missionsCompleted, 8);
    const baseSeconds =
      nodeState.lastAttestation ? Math.max(0, Math.floor((currentTime - nodeState.lastAttestation) / 1000)) : null;

    return Array.from({ length: count }, (_, idx) => {
      const sequence = nodeState.missionsCompleted - idx;
      const relative =
        baseSeconds === null ? 'Konfirmasi manual' : formatRelativeSeconds(baseSeconds + idx * 75);
      return { sequence, relative };
    });

    function formatRelativeSeconds(seconds: number) {
      if (seconds < 60) return `${seconds}s lalu`;
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m lalu`;
      if (seconds < 86400) return `${Math.floor(seconds / 3600)}j lalu`;
      return `${Math.floor(seconds / 86400)}h lalu`;
    }
  }, [nodeState.missionsCompleted, nodeState.lastAttestation, currentTime]);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-2">
          <p className="text-xs tracking-[0.35em] text-slate-400 uppercase">Citizen Validator</p>
          <h1 className="text-4xl font-bold">Console Warga Pengawas Aset Publik</h1>
          <p className="text-slate-400 max-w-2xl">
            Jalankan node untuk mencocokkan bukti lapangan, kunci hash ke Base, dan catat eskalasi kalau ada gejala
            mafia tanah.
          </p>
        </header>

        {!isConnected ? (
          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center shadow-2xl space-y-6">
            <div className="text-6xl">🛰️</div>
            <h2 className="text-3xl font-bold">Sambungkan dompet Base kamu</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Node warga butuh identitas on-chain untuk mencatat attestation. Setiap bukti sah menghasilkan $VALL credits
              dan bantu lindungi aset publik Indonesia.
            </p>
            <div className="flex justify-center">
              <ConnectButton />
            </div>
          </div>
        ) : (
          <>
            <section className="rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 to-slate-800 p-6 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 flex items-center justify-center shadow-lg shadow-emerald-900/40">
                    <FaServer className="text-3xl" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{nodeState.nodeName || 'Node Warga'}</h3>
                    <p className="text-sm font-mono text-slate-400">{formatAddress(address)}</p>
                  </div>
                  <div className="ml-4 flex items-center gap-2 rounded-full bg-slate-800 px-4 py-2 text-sm font-semibold">
                    <span
                      className={`h-3 w-3 rounded-full ${nodeState.isRunning ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`}
                    ></span>
                    {nodeState.isRunning ? 'ONLINE' : 'OFFLINE'}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Sinkron lokal</p>
                    <p className="text-sm font-semibold">{new Date(currentTime).toLocaleTimeString('id-ID')}</p>
                  </div>
                  <ConnectButton />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <StatCard
                  label="$VALL Credits (lifetime)"
                  value={nodeState.totalEarnings.toFixed(4)}
                  icon={<FaCoins className="text-emerald-300" />}
                  sub="Proof-of-field"
                />
                <StatCard
                  label="Validasi tercatat"
                  value={nodeState.validatedAssets}
                  icon={<FaCheckCircle className="text-sky-300" />}
                  sub="Aset publik"
                />
                <StatCard
                  label="Misi selesai"
                  value={nodeState.missionsCompleted}
                  icon={<FaHandsHelping className="text-indigo-300" />}
                  sub="Laporan node"
                />
                <StatCard
                  label="Uptime"
                  value={formatUptime(nodeState.uptime)}
                  icon={<FaClock className="text-amber-300" />}
                  sub="HH:MM:SS"
                />
                <StatCard
                  label="Reputasi"
                  value={nodeState.reputation.toFixed(0)}
                  icon={<FaTrophy className="text-purple-300" />}
                  sub="Skor civic"
                />
                <StatCard
                  label="Rank jaringan"
                  value={`#${nodeState.rank ?? '-'}`}
                  icon={<FaChartLine className="text-pink-300" />}
                  sub="Global"
                />
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <section className="lg:col-span-2 space-y-6">
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                      <FaPlay className="text-emerald-400" /> Kontrol Node
                    </h3>
                    <span className="text-xs text-slate-500">
                      {nodeState.isRunning ? 'Sedang menulis attestation...' : 'Node istirahat'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 md:flex-row">
                    {!nodeState.isRunning ? (
                      <button
                        onClick={startNode}
                        className="flex-1 rounded-2xl bg-gradient-to-r from-emerald-600 to-sky-600 py-4 text-lg font-semibold shadow-lg shadow-emerald-900/40 transition hover:scale-[1.01] flex items-center justify-center gap-2"
                      >
                        <FaPlay /> Mulai Validasi
                      </button>
                    ) : (
                      <button
                        onClick={stopNode}
                        className="flex-1 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 py-4 text-lg font-semibold shadow-lg shadow-rose-900/40 transition hover:scale-[1.01] flex items-center justify-center gap-2"
                      >
                        <FaStop /> Hentikan Node
                      </button>
                    )}

                    <button
                      onClick={claimRewards}
                      disabled={nodeState.sessionEarnings === 0}
                      className={`flex-1 rounded-2xl py-4 text-lg font-semibold flex items-center justify-center gap-2 transition ${
                        nodeState.sessionEarnings > 0
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-950 shadow-lg shadow-amber-900/40 hover:scale-[1.01]'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                      }`}
                    >
                      <FaCoins /> Klaim $VALL
                    </button>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-400">Session credits</p>
                        <p className="text-4xl font-semibold text-emerald-300">
                          {nodeState.sessionEarnings.toFixed(4)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Last attestation</p>
                        <p className="text-sm font-semibold">{formatRelativeTime(nodeState.lastAttestation)}</p>
                      </div>
                    </div>
                  </div>

                  {nodeState.isRunning && (
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-slate-400">Perf snapshot</h4>
                      <MetricBar label="CPU" icon={<FaMicrochip className="text-sky-400" />} value={nodeState.performance.cpu} />
                      <MetricBar label="Memori" icon={<FaMemory className="text-purple-300" />} value={nodeState.performance.memory} />
                      <MetricBar label="Network" icon={<FaWifi className="text-emerald-300" />} value={nodeState.performance.network} />
                    </div>
                  )}
                </div>

                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <FaClipboardList className="text-sky-400" /> Feed Attestation
                  </h3>
                  {attestationHistory.length > 0 ? (
                    <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                      {attestationHistory.map((entry) => (
                        <div
                          key={entry.sequence}
                          className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 hover:border-emerald-500/40 transition"
                        >
                          <div>
                            <p className="text-sm font-semibold">Attestation #{entry.sequence}</p>
                            <p className="text-xs text-slate-500">
                              Bukti lapangan disinkronkan via {nodeState.currentAssignment || 'misi lapangan'}
                            </p>
                          </div>
                          <div className="text-right text-xs text-emerald-300 font-semibold">{entry.relative}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 text-slate-500">
                      <FaHandsHelping className="mx-auto mb-3 text-4xl opacity-60" />
                      Belum ada attestation. Jalankan node untuk mulai mencatat bukti.
                    </div>
                  )}
                </div>
              </section>

              <aside className="space-y-6">
                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-amber-300">
                    <FaClipboardList /> Misi Aktif
                  </h3>
                  <p className="text-slate-200 text-sm">
                    {nodeState.currentAssignment ?? 'Node masih menunggu brief pertama.'}
                  </p>
                  <div className="rounded-2xl border border-slate-800 bg-slate-800/50 p-4 text-sm space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Eskalasi tercatat</span>
                      <span className="font-semibold text-rose-300 flex items-center gap-1">
                        <FaExclamationTriangle /> {nodeState.escalations}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Latest evidence</span>
                      <span className="font-semibold">{formatRelativeTime(nodeState.lastAttestation)}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl space-y-3">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <FaNetworkWired className="text-sky-400" /> Statistik Jaringan
                  </h3>
                  <StatRow label="Node aktif" value="1,842" />
                  <StatRow label="Validator total" value="6,209" />
                  <StatRow label="Aset publik diverifikasi" value="14,870" />
                  <StatRow
                    label="Kesehatan jaringan"
                    value={
                      <span className="text-emerald-300 font-semibold flex items-center gap-1">
                        <FaShieldAlt /> Excellent
                      </span>
                    }
                  />
                </div>

                <div className="rounded-3xl border border-indigo-500/30 bg-indigo-500/10 p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-indigo-200">Komitmen Protokol</h3>
                  <ul className="text-sm space-y-2 text-indigo-100">
                    <li>✅ Wallet Base aktif &amp; KTP digital</li>
                    <li>✅ Minimum uptime 90% / bulan</li>
                    <li>✅ Laporkan eskalasi 2 jam setelah temuan</li>
                  </ul>
                </div>

                <div className="rounded-3xl border border-amber-500/40 bg-gradient-to-r from-amber-900/30 to-orange-900/30 p-6 space-y-3">
                  <h3 className="text-lg font-semibold text-amber-200">Skema Reward</h3>
                  <p className="text-sm text-amber-100">
                    $VALL credits dihitung dari kombinasi reputasi, uptime, dan jumlah attestation yang valid.
                  </p>
                  <div className="rounded-2xl bg-black/40 p-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">Tarif saat ini</p>
                    <p className="text-3xl font-bold text-amber-300">0.045 $VALL</p>
                    <p className="text-xs text-slate-500">per attestation final</p>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ------- small helpers ------- */

function StatCard({
  label,
  value,
  icon,
  sub
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-3 shadow-inner shadow-black/40">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-400">
        {icon}
        {label}
      </div>
      <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
      {sub && <p className="text-[11px] text-slate-500">{sub}</p>}
    </div>
  );
}

function MetricBar({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm text-slate-300">
        <span className="flex items-center gap-2">
          {icon}
          {label}
        </span>
        <span className="font-semibold">{value.toFixed(1)}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800">
        <div
          className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 transition-all duration-500"
          style={{ width: `${Math.min(100, value)}%` }}
        ></div>
      </div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-800/60 py-2 text-sm">
      <span className="text-slate-400">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}