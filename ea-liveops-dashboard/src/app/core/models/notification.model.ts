export type NotificationSeverity = 'info' | 'success' | 'warning' | 'error';

export interface INotification {
  id: string;
  message: string;
  severity: NotificationSeverity;
  timestamp: Date;
  autoDismiss: boolean;
  dismissAfterMs: number;
  actionLabel?: string;
  actionCallback?: () => void;
}

export interface IFeatureFlag {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  studioId: string;
  gameTitle: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;
}

export interface IAuditEntry {
  id: string;
  userId: string;
  userEmail: string;
  action: string;
  resource: string;
  resourceId: string;
  details: Record<string, any>;
  timestamp: Date;
  ipAddress: string;
}
