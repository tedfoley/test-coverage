import { IDeployment } from '../features/deployments/models/deployment.models';

export const MOCK_DEPLOYMENTS: IDeployment[] = [
  {
    id: 'deploy-1', version: '2.4.1', gameTitle: 'EA SPORTS FC 26', platform: 'PC', environment: 'production',
    status: 'completed', startedAt: new Date('2026-02-10T14:00:00'), completedAt: new Date('2026-02-10T16:30:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 100,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-10T14:00:00'), completedAt: new Date('2026-02-10T14:08:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-10T14:08:00'), completedAt: new Date('2026-02-10T14:25:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-10T14:25:00'), completedAt: new Date('2026-02-10T15:00:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-10T15:00:00'), completedAt: new Date('2026-02-10T15:20:00') },
      { name: 'Canary', status: 'passed', startedAt: new Date('2026-02-10T15:20:00'), completedAt: new Date('2026-02-10T15:50:00') },
      { name: 'Production', status: 'passed', startedAt: new Date('2026-02-10T15:50:00'), completedAt: new Date('2026-02-10T16:30:00') }
    ],
    approvals: [
      { stage: 'staging', approvedBy: 'qa.lead@ea.com', approvedAt: new Date('2026-02-10T15:00:00') },
      { stage: 'production', approvedBy: 'producer@ea.com', approvedAt: new Date('2026-02-10T15:50:00') }
    ],
    releaseNotes: [
      { id: 'rn-1', type: 'feature', description: 'Added new transfer market filters', author: 'dev-team-a' },
      { id: 'rn-2', type: 'bugfix', description: 'Fixed match disconnection issue on low bandwidth', author: 'dev-team-b' },
      { id: 'rn-3', type: 'improvement', description: 'Improved loading times for Ultimate Team', author: 'dev-team-a' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU', 'APAC']
  },
  {
    id: 'deploy-2', version: '3.1.0', gameTitle: 'Apex Legends', platform: 'PC', environment: 'canary',
    status: 'canary', startedAt: new Date('2026-02-11T10:00:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 5,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-11T10:00:00'), completedAt: new Date('2026-02-11T10:12:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-11T10:12:00'), completedAt: new Date('2026-02-11T10:35:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-11T10:35:00'), completedAt: new Date('2026-02-11T11:15:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-11T11:15:00'), completedAt: new Date('2026-02-11T11:40:00') },
      { name: 'Canary', status: 'running', startedAt: new Date('2026-02-11T11:40:00') },
      { name: 'Production', status: 'pending' }
    ],
    approvals: [{ stage: 'staging', approvedBy: 'qa.lead@ea.com', approvedAt: new Date('2026-02-11T11:15:00') }],
    releaseNotes: [
      { id: 'rn-4', type: 'feature', description: 'New Legend: Catalyst abilities rework', author: 'legends-team' },
      { id: 'rn-5', type: 'bugfix', description: 'Fixed hit registration on high-ping servers', author: 'netcode-team' }
    ],
    isHotfix: false, targetRegions: ['NA']
  },
  {
    id: 'deploy-3', version: '1.8.2', gameTitle: 'Madden NFL 26', platform: 'PlayStation', environment: 'production',
    status: 'rolling', startedAt: new Date('2026-02-11T08:00:00'),
    initiatedBy: 'producer@ea.com', rolloutPercentage: 45,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-11T08:00:00'), completedAt: new Date('2026-02-11T08:10:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-11T08:10:00'), completedAt: new Date('2026-02-11T08:30:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-11T08:30:00'), completedAt: new Date('2026-02-11T09:00:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-11T09:00:00'), completedAt: new Date('2026-02-11T09:25:00') },
      { name: 'Canary', status: 'passed', startedAt: new Date('2026-02-11T09:25:00'), completedAt: new Date('2026-02-11T10:00:00') },
      { name: 'Production', status: 'running', startedAt: new Date('2026-02-11T10:00:00') }
    ],
    approvals: [
      { stage: 'staging', approvedBy: 'qa.lead@ea.com', approvedAt: new Date('2026-02-11T09:00:00') },
      { stage: 'production', approvedBy: 'producer@ea.com', approvedAt: new Date('2026-02-11T10:00:00') }
    ],
    releaseNotes: [
      { id: 'rn-6', type: 'bugfix', description: 'Fixed franchise mode simulation crash', author: 'franchise-team' },
      { id: 'rn-7', type: 'improvement', description: 'Optimized MUT auction house performance', author: 'online-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU']
  },
  {
    id: 'deploy-4', version: '2.3.9-hotfix.1', gameTitle: 'Battlefield 2042', platform: 'PC', environment: 'production',
    status: 'rolled-back', startedAt: new Date('2026-02-09T22:00:00'), completedAt: new Date('2026-02-09T22:45:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 15,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-09T22:00:00'), completedAt: new Date('2026-02-09T22:05:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-09T22:05:00'), completedAt: new Date('2026-02-09T22:15:00') },
      { name: 'QA', status: 'skipped' },
      { name: 'Staging', status: 'skipped' },
      { name: 'Canary', status: 'failed', startedAt: new Date('2026-02-09T22:15:00'), completedAt: new Date('2026-02-09T22:35:00'), logs: 'Error: Memory leak detected in map loading. Canary health check failed after 20 minutes.' },
      { name: 'Production', status: 'skipped' }
    ],
    approvals: [],
    releaseNotes: [{ id: 'rn-8', type: 'bugfix', description: 'Emergency fix for server crash on Portal maps', author: 'server-team' }],
    isHotfix: true, targetRegions: ['NA', 'EU', 'APAC']
  },
  {
    id: 'deploy-5', version: '4.2.0', gameTitle: 'The Sims 5', platform: 'PC', environment: 'staging',
    status: 'in-progress', startedAt: new Date('2026-02-11T13:00:00'),
    initiatedBy: 'producer@ea.com', rolloutPercentage: 0,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-11T13:00:00'), completedAt: new Date('2026-02-11T13:15:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-11T13:15:00'), completedAt: new Date('2026-02-11T13:40:00') },
      { name: 'QA', status: 'running', startedAt: new Date('2026-02-11T13:40:00') },
      { name: 'Staging', status: 'pending' },
      { name: 'Canary', status: 'pending' },
      { name: 'Production', status: 'pending' }
    ],
    approvals: [],
    releaseNotes: [
      { id: 'rn-9', type: 'feature', description: 'New Build Mode objects: Modern Kitchen collection', author: 'content-team' },
      { id: 'rn-10', type: 'feature', description: 'Added neighborhood reputation system', author: 'gameplay-team' },
      { id: 'rn-11', type: 'improvement', description: 'Reduced loading screen times by 30%', author: 'perf-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU', 'APAC']
  },
  {
    id: 'deploy-6', version: '2.4.0', gameTitle: 'EA SPORTS FC 26', platform: 'PlayStation', environment: 'production',
    status: 'completed', startedAt: new Date('2026-02-08T10:00:00'), completedAt: new Date('2026-02-08T13:00:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 100,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-08T10:00:00'), completedAt: new Date('2026-02-08T10:10:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-08T10:10:00'), completedAt: new Date('2026-02-08T10:30:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-08T10:30:00'), completedAt: new Date('2026-02-08T11:15:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-08T11:15:00'), completedAt: new Date('2026-02-08T11:45:00') },
      { name: 'Canary', status: 'passed', startedAt: new Date('2026-02-08T11:45:00'), completedAt: new Date('2026-02-08T12:20:00') },
      { name: 'Production', status: 'passed', startedAt: new Date('2026-02-08T12:20:00'), completedAt: new Date('2026-02-08T13:00:00') }
    ],
    approvals: [
      { stage: 'staging', approvedBy: 'qa.lead@ea.com', approvedAt: new Date('2026-02-08T11:15:00') },
      { stage: 'production', approvedBy: 'producer@ea.com', approvedAt: new Date('2026-02-08T12:20:00') }
    ],
    releaseNotes: [
      { id: 'rn-12', type: 'feature', description: 'New gameplay camera angles', author: 'camera-team' },
      { id: 'rn-13', type: 'bugfix', description: 'Fixed goalkeeper AI in penalty situations', author: 'ai-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU', 'APAC', 'LATAM']
  },
  {
    id: 'deploy-7', version: '1.5.3', gameTitle: 'Star Wars Jedi: Survivor', platform: 'Xbox', environment: 'production',
    status: 'completed', startedAt: new Date('2026-02-07T09:00:00'), completedAt: new Date('2026-02-07T11:30:00'),
    initiatedBy: 'producer@ea.com', rolloutPercentage: 100,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-07T09:00:00'), completedAt: new Date('2026-02-07T09:12:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-07T09:12:00'), completedAt: new Date('2026-02-07T09:30:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-07T09:30:00'), completedAt: new Date('2026-02-07T10:15:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-07T10:15:00'), completedAt: new Date('2026-02-07T10:40:00') },
      { name: 'Canary', status: 'passed', startedAt: new Date('2026-02-07T10:40:00'), completedAt: new Date('2026-02-07T11:10:00') },
      { name: 'Production', status: 'passed', startedAt: new Date('2026-02-07T11:10:00'), completedAt: new Date('2026-02-07T11:30:00') }
    ],
    approvals: [
      { stage: 'production', approvedBy: 'admin@ea.com', approvedAt: new Date('2026-02-07T11:10:00') }
    ],
    releaseNotes: [
      { id: 'rn-14', type: 'bugfix', description: 'Fixed New Game+ progression bug', author: 'gameplay-team' },
      { id: 'rn-15', type: 'improvement', description: 'Performance optimization for ray tracing', author: 'graphics-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU', 'APAC']
  },
  {
    id: 'deploy-8', version: '2.1.0', gameTitle: 'Need for Speed Unbound', platform: 'PC', environment: 'production',
    status: 'failed', startedAt: new Date('2026-02-06T15:00:00'), completedAt: new Date('2026-02-06T15:45:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 0,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-06T15:00:00'), completedAt: new Date('2026-02-06T15:08:00') },
      { name: 'Unit Tests', status: 'failed', startedAt: new Date('2026-02-06T15:08:00'), completedAt: new Date('2026-02-06T15:25:00'), logs: '23 tests failed. Regression in physics engine detected.' },
      { name: 'QA', status: 'skipped' },
      { name: 'Staging', status: 'skipped' },
      { name: 'Canary', status: 'skipped' },
      { name: 'Production', status: 'skipped' }
    ],
    approvals: [],
    releaseNotes: [
      { id: 'rn-16', type: 'feature', description: 'New open world area: Downtown Docks', author: 'world-team' },
      { id: 'rn-17', type: 'breaking', description: 'Upgraded physics engine to v3', author: 'engine-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU']
  },
  {
    id: 'deploy-9', version: '1.0.2', gameTitle: 'EA SPORTS College Football 26', platform: 'Xbox', environment: 'production',
    status: 'pending', startedAt: new Date('2026-02-11T18:00:00'),
    initiatedBy: 'producer@ea.com', rolloutPercentage: 0,
    stages: [
      { name: 'Build', status: 'pending' },
      { name: 'Unit Tests', status: 'pending' },
      { name: 'QA', status: 'pending' },
      { name: 'Staging', status: 'pending' },
      { name: 'Canary', status: 'pending' },
      { name: 'Production', status: 'pending' }
    ],
    approvals: [],
    releaseNotes: [
      { id: 'rn-18', type: 'bugfix', description: 'Fixed dynasty mode recruiting bug', author: 'dynasty-team' },
      { id: 'rn-19', type: 'improvement', description: 'Updated team rosters for spring transfers', author: 'data-team' }
    ],
    isHotfix: false, targetRegions: ['NA']
  },
  {
    id: 'deploy-10', version: '3.0.5', gameTitle: 'Apex Legends', platform: 'PlayStation', environment: 'production',
    status: 'completed', startedAt: new Date('2026-02-05T10:00:00'), completedAt: new Date('2026-02-05T12:45:00'),
    initiatedBy: 'admin@ea.com', rolloutPercentage: 100,
    stages: [
      { name: 'Build', status: 'passed', startedAt: new Date('2026-02-05T10:00:00'), completedAt: new Date('2026-02-05T10:10:00') },
      { name: 'Unit Tests', status: 'passed', startedAt: new Date('2026-02-05T10:10:00'), completedAt: new Date('2026-02-05T10:30:00') },
      { name: 'QA', status: 'passed', startedAt: new Date('2026-02-05T10:30:00'), completedAt: new Date('2026-02-05T11:15:00') },
      { name: 'Staging', status: 'passed', startedAt: new Date('2026-02-05T11:15:00'), completedAt: new Date('2026-02-05T11:40:00') },
      { name: 'Canary', status: 'passed', startedAt: new Date('2026-02-05T11:40:00'), completedAt: new Date('2026-02-05T12:15:00') },
      { name: 'Production', status: 'passed', startedAt: new Date('2026-02-05T12:15:00'), completedAt: new Date('2026-02-05T12:45:00') }
    ],
    approvals: [
      { stage: 'staging', approvedBy: 'qa.lead@ea.com', approvedAt: new Date('2026-02-05T11:15:00') },
      { stage: 'production', approvedBy: 'admin@ea.com', approvedAt: new Date('2026-02-05T12:15:00') }
    ],
    releaseNotes: [
      { id: 'rn-20', type: 'bugfix', description: 'Fixed ranked point calculation error', author: 'ranked-team' },
      { id: 'rn-21', type: 'improvement', description: 'Reduced server tick rate issues on PS5', author: 'server-team' }
    ],
    isHotfix: false, targetRegions: ['NA', 'EU', 'APAC']
  }
];
