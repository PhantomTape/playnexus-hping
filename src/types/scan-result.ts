export interface HpingResult {
  id: string;
  target: string;
  protocol: 'icmp' | 'tcp' | 'udp';
  startTime: Date;
  endTime?: Date;
  duration?: number;
  packets: PacketInfo[];
  statistics: PacketStatistics;
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface PacketInfo {
  id: string;
  sequence: number;
  size: number;
  ttl?: number;
  time?: number;
  flags?: string;
  timestamp: Date;
}

export interface PacketStatistics {
  sent: number;
  received: number;
  lost: number;
  lossPercentage: number;
  minTime?: number;
  maxTime?: number;
  avgTime?: number;
}

export interface HpingOptions {
  target: string;
  protocol?: 'icmp' | 'tcp' | 'udp';
  count?: number;
  interval?: number;
  size?: number;
  ttl?: number;
  port?: number;
  flags?: string;
  verbose?: boolean;
}

