'use client';

import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { useAccount } from 'wagmi';

const STORAGE_PREFIX = 'civic-node-state';
const TICK_INTERVAL_MS = 1500;
const BASE_REWARD = 0.0018;
const REWARD_JITTER = 0.0012;
const VALIDATION_PROBABILITY = 0.07;
const ESCALATION_PROBABILITY = 0.12;

const ASSIGNMENT_POOL = [
  'Konfirmasi foto udara terbaru',
  'Cocokkan hash BAST vs dokumen fisik',
  'Verifikasi koordinat GPS di chain',
  'Cross-check laporan sensor kelembapan',
  'Audit bukti pembayaran termin kontraktor',
  'Validasi tanda tangan pejabat wilayah',
  'Scan perubahan sertipikat di ATR/BPN'
];

type PerformanceSnapshot = {
  cpu: number;
  memory: number;
  network: number;
};

interface NodeState {
  isRunning: boolean;
  nodeName: string;
  startTime: number | null;
  totalEarnings: number;
  sessionEarnings: number;
  validatedAssets: number;
  uptime: number;
  reputation: number;
  rank: number;
  missionsCompleted: number;
  escalations: number;
  lastAttestation: number | null;
  currentAssignment: string | null;
  performance: PerformanceSnapshot;
}

interface NodeContextType {
  nodeState: NodeState;
  startNode: () => void;
  stopNode: () => void;
  claimRewards: () => void;
}

const INITIAL_STATE: NodeState = {
  isRunning: false,
  nodeName: '',
  startTime: null,
  totalEarnings: 0,
  sessionEarnings: 0,
  validatedAssets: 0,
  uptime: 0,
  reputation: 100,
  rank: 1,
  missionsCompleted: 0,
  escalations: 0,
  lastAttestation: null,
  currentAssignment: null,
  performance: { cpu: 0, memory: 0, network: 0 }
};

const NodeContext = createContext<NodeContextType | undefined>(undefined);

const pickAssignment = () => ASSIGNMENT_POOL[Math.floor(Math.random() * ASSIGNMENT_POOL.length)];
const formatWalletId = (address: string) => `Node-${address.slice(2, 8).toUpperCase()}`;

const generatePerformance = (): PerformanceSnapshot => ({
  cpu: 40 + Math.random() * 25,
  memory: 45 + Math.random() * 25,
  network: 55 + Math.random() * 30
});

const computeReputation = (state: NodeState, uptimeSec: number) => {
  const uptimeBonus = Math.min(uptimeSec / 900, 60); // max +60 setelah ~15 menit aktif
  const validationBonus = state.validatedAssets * 0.8;
  const escalationPenalty = state.escalations * 3;
  return Math.max(60, Math.min(200, 90 + uptimeBonus + validationBonus - escalationPenalty));
};

export function NodeProvider({ children }: { children: ReactNode }) {
  const { address, isConnected } = useAccount();
  const walletKey = useMemo(() => (address ? `${STORAGE_PREFIX}_${address}` : null), [address]);

  const [nodeState, setNodeState] = useState<NodeState>(INITIAL_STATE);

  // Hydrate state ketika wallet connect
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (walletKey && isConnected && address) {
      const saved = localStorage.getItem(walletKey);
      if (saved) {
        try {
          const parsed: NodeState = JSON.parse(saved);
          setNodeState({
            ...parsed,
            isRunning: false,
            sessionEarnings: 0,
            currentAssignment: null,
            nodeName: parsed.nodeName || formatWalletId(address)
          });
          return;
        } catch (err) {
          console.error('Failed to parse node state:', err);
        }
      }
      setNodeState((prev) => ({
        ...INITIAL_STATE,
        nodeName: formatWalletId(address),
        reputation: prev.reputation || 100
      }));
    } else {
      setNodeState(INITIAL_STATE);
    }
  }, [walletKey, isConnected, address]);

  // Persist setiap perubahan
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (walletKey && isConnected) {
      try {
        localStorage.setItem(walletKey, JSON.stringify(nodeState));
      } catch (err) {
        console.error('Failed to persist node state:', err);
      }
    }
  }, [nodeState, walletKey, isConnected]);

  // Loop validasi
  useEffect(() => {
    if (!nodeState.isRunning || !isConnected) return;

    const interval = setInterval(() => {
      setNodeState((prev) => {
        const now = Date.now();
        const uptimeSec = prev.startTime ? Math.floor((now - prev.startTime) / 1000) : prev.uptime;
        const didValidate = Math.random() < VALIDATION_PROBABILITY;
        const didEscalate = didValidate && Math.random() < ESCALATION_PROBABILITY;

        const newAssignment = didValidate ? pickAssignment() : prev.currentAssignment ?? pickAssignment();
        const rewards = BASE_REWARD + Math.random() * REWARD_JITTER;
        const reputation = computeReputation(prev, uptimeSec);
        const rank = Math.max(1, Math.round(reputation / 25));

        return {
          ...prev,
          sessionEarnings: prev.sessionEarnings + rewards,
          totalEarnings: prev.totalEarnings + rewards,
          validatedAssets: didValidate ? prev.validatedAssets + 1 : prev.validatedAssets,
          missionsCompleted: didValidate ? prev.missionsCompleted + 1 : prev.missionsCompleted,
          escalations: didEscalate ? prev.escalations + 1 : prev.escalations,
          uptime: uptimeSec,
          reputation,
          rank,
          lastAttestation: didValidate ? now : prev.lastAttestation,
          currentAssignment: newAssignment,
          performance: generatePerformance()
        };
      });
    }, TICK_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [nodeState.isRunning, isConnected]);

  const startNode = () => {
    if (!isConnected) {
      alert('⚠️ Sambungkan wallet dulu sebelum menjalankan node.');
      return;
    }
    setNodeState((prev) =>
      prev.isRunning
        ? prev
        : {
            ...prev,
            isRunning: true,
            startTime: Date.now(),
            sessionEarnings: 0,
            currentAssignment: prev.currentAssignment ?? pickAssignment()
          }
    );
  };

  const stopNode = () => {
    setNodeState((prev) => ({
      ...prev,
      isRunning: false,
      performance: { cpu: 0, memory: 0, network: 0 }
    }));
  };

  const claimRewards = () => {
    if (!isConnected) {
      alert('⚠️ Sambungkan wallet dulu sebelum klaim bukti kerja.');
      return;
    }
    if (nodeState.sessionEarnings <= 0) {
      alert('Belum ada tugas yang menghasilkan bukti baru.');
      return;
    }

    alert(
      `✅ Bukti kerja ${nodeState.sessionEarnings.toFixed(4)} CIV kredits dikirim ke ${address}. Terima kasih sudah bantu jaga aset publik!`
    );

    setNodeState((prev) => ({
      ...prev,
      sessionEarnings: 0
    }));
  };

  return (
    <NodeContext.Provider value={{ nodeState, startNode, stopNode, claimRewards }}>
      {children}
    </NodeContext.Provider>
  );
}

export function useNode() {
  const context = useContext(NodeContext);
  if (!context) {
    throw new Error('useNode must be used within NodeProvider');
  }
  return context;
}