export type DeploymentStatus = 'pending' | 'in-progress' | 'canary' | 'rolling' | 'completed' | 'failed' | 'rolled-back';
export type PipelineStageStatus = 'pending' | 'running' | 'passed' | 'failed' | 'skipped';

export interface IDeployment {
  id: string;
  version: string;
  gameTitle: string;
  platform: string;
  environment: string;
  status: DeploymentStatus;
  startedAt: Date;
  completedAt?: Date;
  initiatedBy: string;
  rolloutPercentage: number;
  stages: IPipelineStage[];
  approvals: IDeploymentApproval[];
  releaseNotes: IReleaseNote[];
  isHotfix: boolean;
  targetRegions: string[];
}

export interface IPipelineStage {
  name: string;
  status: PipelineStageStatus;
  startedAt?: Date;
  completedAt?: Date;
  logs?: string;
  artifactUrl?: string;
}

export interface IRolloutConfig {
  deploymentId: string;
  strategy: 'percentage' | 'geographic' | 'canary';
  percentage: number;
  targetRegions: string[];
  canaryPercentage: number;
  autoPromote: boolean;
  promotionCriteria: { metric: string; threshold: number }[];
  rollbackOnFailure: boolean;
}

export interface IReleaseNote {
  id: string;
  type: 'feature' | 'bugfix' | 'improvement' | 'breaking';
  description: string;
  jiraTicket?: string;
  author: string;
}

export interface IDeploymentApproval {
  stage: string;
  approvedBy: string;
  approvedAt: Date;
  comment?: string;
}
