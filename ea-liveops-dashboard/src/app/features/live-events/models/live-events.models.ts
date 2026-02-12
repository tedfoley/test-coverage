export type EventStatus = 'draft' | 'scheduled' | 'active' | 'completed' | 'cancelled';
export type EventType = 'limited-time' | 'seasonal' | 'competitive' | 'promotional' | 'community';

export interface ILiveEvent {
  id: string;
  name: string;
  description: string;
  type: EventType;
  status: EventStatus;
  gameTitle: string;
  startDate: Date;
  endDate: Date;
  timezone?: string;
  rewards: IRewardConfig[];
  eligibilityRules?: IEligibilityRule[];
  eligibility?: { field: string; operator: string; value: string }[];
  createdBy: string;
  createdAt: Date;
  updatedAt?: Date;
  priority?: number;
  maxParticipants?: number;
  currentParticipants?: number;
  imageUrl?: string;
  tags?: string[];
  budget?: number;
  targetRegions?: string[];
}

export interface IEventSchedule {
  eventId: string;
  startDate: Date;
  endDate: Date;
  recurring: boolean;
  recurrencePattern?: 'daily' | 'weekly' | 'monthly';
  recurrenceEndDate?: Date;
  timezone: string;
}

export interface IRewardConfig {
  id: string;
  tier?: string;
  name?: string;
  itemName?: string;
  type?: string;
  itemType?: 'currency' | 'item' | 'cosmetic' | 'xp-boost' | 'loot-box' | 'gameplay' | 'boost';
  rarity?: string;
  quantity: number;
  probability: number;
  maxClaims?: number;
  cost?: number;
}

export interface IEligibilityRule {
  id: string;
  field: string;
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'in' | 'not_in';
  value: any;
  description: string;
}
