export interface IStudioSettings {
  studioId: string;
  studioName: string;
  defaultTimezone: string;
  notificationEmail: string;
  slackWebhookUrl?: string;
  maxConcurrentDeployments: number;
  requireApprovalForProduction: boolean;
  autoRollbackEnabled: boolean;
  dataRetentionDays: number;
}

export interface IUserProfile {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'producer' | 'analyst' | 'viewer';
  studioId: string;
  avatarUrl?: string;
  lastLogin: Date;
  isActive: boolean;
  permissions: string[];
}

export interface IFeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  gameTitle: string;
  percentage: number;
  targetAudience: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  createdBy: string;
  createdAt: Date;
  lastUsed?: Date;
  expiresAt?: Date;
  scopes: string[];
  isActive: boolean;
}

export interface IAuditEntry {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId: string;
  details: string;
  timestamp: Date;
  ipAddress: string;
}
