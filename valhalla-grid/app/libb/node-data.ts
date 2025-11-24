export interface NodeValidator {
  id: string;
  address: string;
  nodeName: string;
  status: 'active' | 'inactive' | 'suspended';
  uptime: number; // in seconds
  reputation: number;
  totalEarnings: number;
  validatedAssets: number;
  joinedDate: string;
  lastActive: string;
  stake: number; // VALL tokens staked
  performance: {
    cpu: number;
    memory: number;
    network: number;
    latency: number;
  };
  location: string;
  version: string;
}

export interface ValidationTask {
  id: string;
  assetId: number;
  assetName: string;
  assetType: 'real-estate' | 'land' | 'infrastructure' | 'commercial';
  submittedBy: string;
  submittedAt: string;
  deadline: string;
  requiredValidators: number;
  currentValidators: number;
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  reward: number; // PA tokens
  documents: string[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export interface ValidationHistory {
  id: string;
  taskId: string;
  assetName: string;
  validatedAt: string;
  decision: 'approved' | 'rejected';
  reason?: string;
  reward: number;
  validatorAddress: string;
  confidence: number; // 0-100
}

export interface NetworkStats {
  totalNodes: number;
  activeNodes: number;
  totalValidations: number;
  totalStaked: number;
  averageUptime: number;
  networkHealth: 'excellent' | 'good' | 'fair' | 'poor';
  avgResponseTime: number; // in ms
  successRate: number; // percentage
}

// Mock Data: Top Validators
export const topValidators: NodeValidator[] = [
  {
    id: '1',
    address: '0x1234567890abcdef1234567890abcdef12345678',
    nodeName: 'Node-Alpha-Prime',
    status: 'active',
    uptime: 2592000, // 30 days in seconds
    reputation: 198,
    totalEarnings: 1245.67,
    validatedAssets: 234,
    joinedDate: '2024-01-15',
    lastActive: new Date().toISOString(),
    stake: 50000,
    performance: {
      cpu: 45.2,
      memory: 62.8,
      network: 78.5,
      latency: 12
    },
    location: 'Singapore',
    version: 'v2.1.0'
  },
  {
    id: '2',
    address: '0xabcdef1234567890abcdef1234567890abcdef12',
    nodeName: 'Node-Beta-Secure',
    status: 'active',
    uptime: 2419200, // 28 days
    reputation: 185,
    totalEarnings: 1089.34,
    validatedAssets: 198,
    joinedDate: '2024-01-20',
    lastActive: new Date().toISOString(),
    stake: 45000,
    performance: {
      cpu: 38.6,
      memory: 58.3,
      network: 82.1,
      latency: 15
    },
    location: 'Tokyo',
    version: 'v2.1.0'
  },
  {
    id: '3',
    address: '0x9876543210fedcba9876543210fedcba98765432',
    nodeName: 'Node-Gamma-Fast',
    status: 'active',
    uptime: 2246400, // 26 days
    reputation: 172,
    totalEarnings: 923.45,
    validatedAssets: 167,
    joinedDate: '2024-02-01',
    lastActive: new Date().toISOString(),
    stake: 40000,
    performance: {
      cpu: 52.1,
      memory: 65.7,
      network: 75.3,
      latency: 18
    },
    location: 'London',
    version: 'v2.0.9'
  },
  {
    id: '4',
    address: '0x4567890abcdef1234567890abcdef1234567890a',
    nodeName: 'Node-Delta-Trust',
    status: 'active',
    uptime: 2073600, // 24 days
    reputation: 164,
    totalEarnings: 845.12,
    validatedAssets: 145,
    joinedDate: '2024-02-05',
    lastActive: new Date().toISOString(),
    stake: 38000,
    performance: {
      cpu: 41.8,
      memory: 59.2,
      network: 79.6,
      latency: 14
    },
    location: 'New York',
    version: 'v2.1.0'
  },
  {
    id: '5',
    address: '0xfedcba9876543210fedcba9876543210fedcba98',
    nodeName: 'Node-Epsilon-Shield',
    status: 'active',
    uptime: 1900800, // 22 days
    reputation: 156,
    totalEarnings: 767.89,
    validatedAssets: 123,
    joinedDate: '2024-02-10',
    lastActive: new Date().toISOString(),
    stake: 35000,
    performance: {
      cpu: 48.3,
      memory: 61.4,
      network: 76.8,
      latency: 16
    },
    location: 'Frankfurt',
    version: 'v2.0.9'
  }
];

// Mock Data: Pending Validation Tasks
export const validationTasks: ValidationTask[] = [
  {
    id: 'task-001',
    assetId: 1,
    assetName: 'Luxury Villa Seminyak',
    assetType: 'real-estate',
    submittedBy: '0xowner123...abc',
    submittedAt: '2024-03-15T10:30:00Z',
    deadline: '2024-03-17T10:30:00Z',
    requiredValidators: 5,
    currentValidators: 3,
    status: 'in-progress',
    reward: 0.5,
    documents: ['certificate.pdf', 'anti-mafia.pdf', 'imb.pdf', 'pbb.pdf'],
    priority: 'high'
  },
  {
    id: 'task-002',
    assetId: 4,
    assetName: 'Solar Farm Nusa Penida',
    assetType: 'infrastructure',
    submittedBy: '0xowner456...def',
    submittedAt: '2024-03-15T14:20:00Z',
    deadline: '2024-03-18T14:20:00Z',
    requiredValidators: 7,
    currentValidators: 2,
    status: 'in-progress',
    reward: 0.75,
    documents: ['proposal.pdf', 'feasibility.pdf', 'env-permit.pdf'],
    priority: 'urgent'
  },
  {
    id: 'task-003',
    assetId: 10,
    assetName: 'Rice Field Ubud',
    assetType: 'land',
    submittedBy: '0xowner789...ghi',
    submittedAt: '2024-03-16T08:15:00Z',
    deadline: '2024-03-19T08:15:00Z',
    requiredValidators: 5,
    currentValidators: 0,
    status: 'pending',
    reward: 0.4,
    documents: ['shm.pdf', 'proposal.pdf'],
    priority: 'medium'
  },
  {
    id: 'task-004',
    assetId: 11,
    assetName: 'Shopping Mall Jakarta',
    assetType: 'commercial',
    submittedBy: '0xowner012...jkl',
    submittedAt: '2024-03-16T11:45:00Z',
    deadline: '2024-03-20T11:45:00Z',
    requiredValidators: 10,
    currentValidators: 4,
    status: 'in-progress',
    reward: 1.2,
    documents: ['certificate.pdf', 'anti-mafia.pdf', 'business-permit.pdf', 'architectural-plan.pdf'],
    priority: 'high'
  },
  {
    id: 'task-005',
    assetName: 'Coffee Plantation Sumatra',
    assetId: 12,
    assetType: 'land',
    submittedBy: '0xowner345...mno',
    submittedAt: '2024-03-16T15:30:00Z',
    deadline: '2024-03-21T15:30:00Z',
    requiredValidators: 5,
    currentValidators: 1,
    status: 'pending',
    reward: 0.45,
    documents: ['shm.pdf', 'anti-mafia.pdf', 'organic-cert.pdf'],
    priority: 'low'
  }
];

// Mock Data: Validation History
export const validationHistory: ValidationHistory[] = [
  {
    id: 'hist-001',
    taskId: 'task-098',
    assetName: 'Apartment Complex Bandung',
    validatedAt: '2024-03-15T09:12:00Z',
    decision: 'approved',
    reward: 0.5,
    validatorAddress: '0x1234...5678',
    confidence: 95
  },
  {
    id: 'hist-002',
    taskId: 'task-097',
    assetName: 'Warehouse Surabaya',
    validatedAt: '2024-03-15T07:45:00Z',
    decision: 'approved',
    reward: 0.5,
    validatorAddress: '0x1234...5678',
    confidence: 92
  },
  {
    id: 'hist-003',
    taskId: 'task-096',
    assetName: 'Land Plot Bali',
    validatedAt: '2024-03-14T16:30:00Z',
    decision: 'rejected',
    reason: 'Missing anti-mafia tanah certificate',
    reward: 0,
    validatorAddress: '0x1234...5678',
    confidence: 88
  },
  {
    id: 'hist-004',
    taskId: 'task-095',
    assetName: 'Office Tower Medan',
    validatedAt: '2024-03-14T14:20:00Z',
    decision: 'approved',
    reward: 0.6,
    validatorAddress: '0x1234...5678',
    confidence: 97
  },
  {
    id: 'hist-005',
    taskId: 'task-094',
    assetName: 'Resort Lombok',
    validatedAt: '2024-03-14T11:15:00Z',
    decision: 'approved',
    reward: 0.7,
    validatorAddress: '0x1234...5678',
    confidence: 94
  }
];

// Network Statistics
export const networkStats: NetworkStats = {
  totalNodes: 5678,
  activeNodes: 1234,
  totalValidations: 12345,
  totalStaked: 125000000, // PA tokens
  averageUptime: 94.5, // percentage
  networkHealth: 'excellent',
  avgResponseTime: 145, // ms
  successRate: 96.8 // percentage
};

// Utility Functions
export function getValidatorByAddress(address: string): NodeValidator | undefined {
  return topValidators.find(v => v.address.toLowerCase() === address.toLowerCase());
}

export function getPendingTasks(): ValidationTask[] {
  return validationTasks.filter(task => task.status === 'pending');
}

export function getInProgressTasks(): ValidationTask[] {
  return validationTasks.filter(task => task.status === 'in-progress');
}

export function getTasksByPriority(priority: ValidationTask['priority']): ValidationTask[] {
  return validationTasks.filter(task => task.priority === priority);
}

export function getRecentValidations(limit: number = 10): ValidationHistory[] {
  return validationHistory
    .sort((a, b) => new Date(b.validatedAt).getTime() - new Date(a.validatedAt).getTime())
    .slice(0, limit);
}

export function calculateEarnings(validations: number, avgReward: number = 0.5): number {
  return validations * avgReward;
}

export function getNodeRank(address: string): number {
  const sortedValidators = [...topValidators].sort((a, b) => b.reputation - a.reputation);
  const index = sortedValidators.findIndex(v => v.address.toLowerCase() === address.toLowerCase());
  return index !== -1 ? index + 1 : 0;
}

export function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function getUptimePercentage(uptime: number, totalTime: number = 2592000): number {
  return Math.min((uptime / totalTime) * 100, 100);
}

export function getHealthStatus(reputation: number): 'excellent' | 'good' | 'fair' | 'poor' {
  if (reputation >= 180) return 'excellent';
  if (reputation >= 150) return 'good';
  if (reputation >= 100) return 'fair';
  return 'poor';
}

export function calculateAPY(earnings: number, stake: number, days: number): number {
  if (stake === 0 || days === 0) return 0;
  const dailyReturn = earnings / days;
  const yearlyReturn = dailyReturn * 365;
  return (yearlyReturn / stake) * 100;
}

// Node Requirements
export const nodeRequirements = {
  minStake: 1000, // PA tokens
  minUptime: 90, // percentage
  minReputation: 80,
  minVersion: 'v2.0.0',
  hardware: {
    minCPU: '4 cores',
    minRAM: '8 GB',
    minStorage: '100 GB SSD',
    minBandwidth: '100 Mbps'
  }
};

// Reward Structure
export const rewardStructure = {
  baseReward: 0.05, // PA per validation
  bonusMultipliers: {
    high: 1.5,
    urgent: 2.0,
    perfect: 1.2 // for 100% confidence
  },
  penaltyMultipliers: {
    late: 0.5,
    incorrect: 0.0,
    fraud: -10.0 // slash stake
  }
};

// Validation Criteria
export const validationCriteria = {
  documents: {
    required: ['certificate', 'anti-mafia'],
    optional: ['imb', 'pbb', 'npwp'],
    maxSize: 10, // MB
    allowedFormats: ['pdf', 'jpg', 'png']
  },
  verification: {
    minConfidence: 80, // percentage
    minValidators: 5,
    maxValidators: 10,
    timeoutHours: 48
  }
};