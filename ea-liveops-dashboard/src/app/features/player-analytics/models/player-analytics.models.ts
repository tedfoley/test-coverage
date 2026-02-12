export interface IPlayerMetrics {
  playerId: string;
  gamertag: string;
  email?: string;
  platform: string;
  region: string;
  gameTitle: string;
  registrationDate?: Date;
  lastLoginDate?: Date;
  totalPlayTimeHours?: number;
  totalPlaytime?: number;
  sessionsPlayed?: number;
  sessionsCount?: number;
  avgSessionDuration?: number;
  avgSessionLength?: number;
  lastActive?: Date;
  firstSeen?: Date;
  spendTier?: 'whale' | 'dolphin' | 'minnow' | 'free';
  totalSpend?: number;
  currency?: string;
  level: number;
  achievementsUnlocked: number;
  friendCount?: number;
  matchesPlayed?: number;
  winRate?: number;
  isOnline?: boolean;
  isBanned?: boolean;
  banReason?: string;
  tags?: string[];
  retentionCohort?: string;
  acquisitionSource?: string;
}

export interface ICohortDefinition {
  id: string;
  name: string;
  criteria: ICohortCriteria;
  playerCount: number;
  createdAt: Date;
  gameTitle: string;
}

export interface ICohortCriteria {
  region?: string[];
  platform?: string[];
  spendTier?: string[];
  minPlaytime?: number;
  maxPlaytime?: number;
  registeredAfter?: Date;
  registeredBefore?: Date;
}

export interface IRetentionData {
  cohortDate: Date;
  cohortSize: number;
  d1: number;
  d3: number;
  d7: number;
  d14: number;
  d30: number;
  d60: number;
  d90: number;
  gameTitle: string;
}

export interface ISessionData {
  sessionId: string;
  playerId: string;
  startTime: Date;
  endTime: Date;
  duration: number;
  platform: string;
  gameMode: string;
  region: string;
  eventsCount: number;
}

export interface ITimeSeriesDataPoint {
  timestamp: Date;
  value: number;
  label?: string;
  metadata?: Record<string, any>;
}

export interface IPlayerAnalyticsSummary {
  dau: number;
  mau: number;
  ccu: number;
  avgSessionLength: number;
  newPlayersToday: number;
  d1Retention: number;
  d7Retention: number;
  d30Retention: number;
  revenue24h: number;
  arpdau: number;
}
