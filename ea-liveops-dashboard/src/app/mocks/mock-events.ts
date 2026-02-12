import { ILiveEvent } from '../features/live-events/models/live-events.models';

export const MOCK_EVENTS: ILiveEvent[] = [
  {
    id: 'evt-1', name: 'Winter Wonderland 2026', description: 'Seasonal winter event with exclusive rewards and themed content',
    type: 'seasonal', status: 'completed', gameTitle: 'EA SPORTS FC 26',
    startDate: new Date('2025-12-20T00:00:00'), endDate: new Date('2026-01-05T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2025-12-01'),
    rewards: [
      { id: 'rw-1', name: 'Snowflake Kit', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.15 },
      { id: 'rw-2', name: 'Ice Crown', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.35 },
      { id: 'rw-3', name: '5000 Coins', type: 'currency', rarity: 'common', quantity: 5000, probability: 0.50 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '10' }],
    budget: 500000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 1000000, currentParticipants: 876543
  },
  {
    id: 'evt-2', name: 'Valentine\'s Day Special', description: 'Limited-time Valentine\'s themed items and challenges',
    type: 'limited-time', status: 'scheduled', gameTitle: 'EA SPORTS FC 26',
    startDate: new Date('2026-02-14T00:00:00'), endDate: new Date('2026-02-21T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-01-15'),
    rewards: [
      { id: 'rw-4', name: 'Heart Badge', type: 'cosmetic', rarity: 'rare', quantity: 1, probability: 0.40 },
      { id: 'rw-5', name: '2500 Coins', type: 'currency', rarity: 'common', quantity: 2500, probability: 0.60 }
    ],
    eligibility: [], budget: 200000, targetRegions: ['NA', 'EU'], maxParticipants: 500000
  },
  {
    id: 'evt-3', name: 'Apex Arena Championship', description: 'Competitive ranked tournament with prize pool',
    type: 'competitive', status: 'active', gameTitle: 'Apex Legends',
    startDate: new Date('2026-02-01T00:00:00'), endDate: new Date('2026-02-28T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-01-10'),
    rewards: [
      { id: 'rw-6', name: 'Champion Banner', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.05 },
      { id: 'rw-7', name: 'Arena Points', type: 'currency', rarity: 'epic', quantity: 10000, probability: 0.20 },
      { id: 'rw-8', name: '1000 Crafting Metals', type: 'currency', rarity: 'rare', quantity: 1000, probability: 0.75 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '20' }, { field: 'matchesPlayed', operator: 'gte', value: '100' }],
    budget: 750000, targetRegions: ['NA', 'EU', 'APAC', 'LATAM'], maxParticipants: 200000, currentParticipants: 145230
  },
  {
    id: 'evt-4', name: 'Madden Draft Blitz', description: 'Special draft mode with boosted rewards',
    type: 'promotional', status: 'active', gameTitle: 'Madden NFL 26',
    startDate: new Date('2026-02-05T00:00:00'), endDate: new Date('2026-02-19T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-01-20'),
    rewards: [
      { id: 'rw-9', name: 'Draft Pick Token', type: 'gameplay', rarity: 'epic', quantity: 3, probability: 0.30 },
      { id: 'rw-10', name: '10000 MUT Coins', type: 'currency', rarity: 'common', quantity: 10000, probability: 0.70 }
    ],
    eligibility: [], budget: 300000, targetRegions: ['NA'], maxParticipants: 400000, currentParticipants: 267890
  },
  {
    id: 'evt-5', name: 'Battlefield Recon Operation', description: 'Limited-time reconnaissance mission mode',
    type: 'limited-time', status: 'active', gameTitle: 'Battlefield 2042',
    startDate: new Date('2026-02-10T00:00:00'), endDate: new Date('2026-02-24T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-01-28'),
    rewards: [
      { id: 'rw-11', name: 'Recon Specialist Skin', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.10 },
      { id: 'rw-12', name: 'Weapon Charm', type: 'cosmetic', rarity: 'rare', quantity: 1, probability: 0.40 },
      { id: 'rw-13', name: 'XP Boost (2x)', type: 'boost', rarity: 'common', quantity: 5, probability: 0.50 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '5' }],
    budget: 400000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 600000, currentParticipants: 389000
  },
  {
    id: 'evt-6', name: 'Sims Creator Showcase', description: 'Community building contest with creator prizes',
    type: 'community', status: 'scheduled', gameTitle: 'The Sims 5',
    startDate: new Date('2026-03-01T00:00:00'), endDate: new Date('2026-03-15T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-01'),
    rewards: [
      { id: 'rw-14', name: 'Creator Trophy', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.05 },
      { id: 'rw-15', name: 'Build Pack', type: 'gameplay', rarity: 'rare', quantity: 1, probability: 0.45 },
      { id: 'rw-16', name: 'Simoleons Bundle', type: 'currency', rarity: 'common', quantity: 50000, probability: 0.50 }
    ],
    eligibility: [], budget: 150000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 100000
  },
  {
    id: 'evt-7', name: 'College Rivals Week', description: 'Head-to-head rivalry matchups with school-themed rewards',
    type: 'competitive', status: 'draft', gameTitle: 'EA SPORTS College Football 26',
    startDate: new Date('2026-03-10T00:00:00'), endDate: new Date('2026-03-17T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-10'),
    rewards: [
      { id: 'rw-17', name: 'Rivalry Jersey', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.25 },
      { id: 'rw-18', name: '5000 Points', type: 'currency', rarity: 'common', quantity: 5000, probability: 0.75 }
    ],
    eligibility: [], budget: 250000, targetRegions: ['NA'], maxParticipants: 300000
  },
  {
    id: 'evt-8', name: 'Jedi Trials', description: 'Time-limited combat challenges with increasing difficulty',
    type: 'limited-time', status: 'active', gameTitle: 'Star Wars Jedi: Survivor',
    startDate: new Date('2026-02-08T00:00:00'), endDate: new Date('2026-02-22T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-01-25'),
    rewards: [
      { id: 'rw-19', name: 'Kyber Crystal Saber', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.08 },
      { id: 'rw-20', name: 'Force Essence', type: 'gameplay', rarity: 'rare', quantity: 10, probability: 0.42 },
      { id: 'rw-21', name: 'Credits', type: 'currency', rarity: 'common', quantity: 2000, probability: 0.50 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '15' }],
    budget: 350000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 500000, currentParticipants: 312000
  },
  {
    id: 'evt-9', name: 'Street Racing Festival', description: 'Open world racing event with new tracks and vehicles',
    type: 'seasonal', status: 'scheduled', gameTitle: 'Need for Speed Unbound',
    startDate: new Date('2026-02-20T00:00:00'), endDate: new Date('2026-03-06T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-05'),
    rewards: [
      { id: 'rw-22', name: 'Festival Exclusive Car', type: 'gameplay', rarity: 'legendary', quantity: 1, probability: 0.10 },
      { id: 'rw-23', name: 'Neon Wrap', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.30 },
      { id: 'rw-24', name: 'Cash', type: 'currency', rarity: 'common', quantity: 100000, probability: 0.60 }
    ],
    eligibility: [], budget: 200000, targetRegions: ['NA', 'EU'], maxParticipants: 250000
  },
  {
    id: 'evt-10', name: 'FC Pro League Season 3', description: 'Professional competitive season with global rankings',
    type: 'competitive', status: 'active', gameTitle: 'EA SPORTS FC 26',
    startDate: new Date('2026-01-15T00:00:00'), endDate: new Date('2026-04-15T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2025-12-20'),
    rewards: [
      { id: 'rw-25', name: 'Pro League Badge', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.02 },
      { id: 'rw-26', name: 'Season Points', type: 'currency', rarity: 'epic', quantity: 25000, probability: 0.18 },
      { id: 'rw-27', name: 'Match Coins', type: 'currency', rarity: 'common', quantity: 5000, probability: 0.80 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '50' }, { field: 'winRate', operator: 'gte', value: '0.4' }],
    budget: 1000000, targetRegions: ['NA', 'EU', 'APAC', 'LATAM', 'MEA'], maxParticipants: 100000, currentParticipants: 78400
  },
  {
    id: 'evt-11', name: 'Lunar New Year Celebration', description: 'Festive lunar new year themed content',
    type: 'seasonal', status: 'completed', gameTitle: 'Apex Legends',
    startDate: new Date('2026-01-29T00:00:00'), endDate: new Date('2026-02-09T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-01-10'),
    rewards: [
      { id: 'rw-28', name: 'Dragon Dance Emote', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.20 },
      { id: 'rw-29', name: 'Lucky Coins', type: 'currency', rarity: 'common', quantity: 3000, probability: 0.80 }
    ],
    eligibility: [], budget: 300000, targetRegions: ['APAC', 'NA', 'EU'], maxParticipants: 800000, currentParticipants: 654321
  },
  {
    id: 'evt-12', name: 'Madden Combine Challenge', description: 'Skill-based combine drills with leaderboard rankings',
    type: 'competitive', status: 'scheduled', gameTitle: 'Madden NFL 26',
    startDate: new Date('2026-02-25T00:00:00'), endDate: new Date('2026-03-04T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-08'),
    rewards: [
      { id: 'rw-30', name: 'Combine Champion Card', type: 'gameplay', rarity: 'legendary', quantity: 1, probability: 0.05 },
      { id: 'rw-31', name: 'Training Points', type: 'currency', rarity: 'rare', quantity: 15000, probability: 0.35 },
      { id: 'rw-32', name: 'Pack Token', type: 'gameplay', rarity: 'common', quantity: 2, probability: 0.60 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '15' }],
    budget: 350000, targetRegions: ['NA'], maxParticipants: 250000
  },
  {
    id: 'evt-13', name: 'Hazard Zone Extreme', description: 'Hardcore hazard zone mode with permadeath mechanics',
    type: 'limited-time', status: 'cancelled', gameTitle: 'Battlefield 2042',
    startDate: new Date('2026-02-01T00:00:00'), endDate: new Date('2026-02-15T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-01-15'),
    rewards: [{ id: 'rw-33', name: 'Hazard Camo', type: 'cosmetic', rarity: 'rare', quantity: 1, probability: 1.0 }],
    eligibility: [], budget: 100000, targetRegions: ['NA', 'EU'], maxParticipants: 150000
  },
  {
    id: 'evt-14', name: 'Build & Share Week', description: 'Community lot sharing event with featuring opportunities',
    type: 'community', status: 'active', gameTitle: 'The Sims 5',
    startDate: new Date('2026-02-10T00:00:00'), endDate: new Date('2026-02-17T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-01'),
    rewards: [
      { id: 'rw-34', name: 'Featured Creator Badge', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.10 },
      { id: 'rw-35', name: 'Simoleons', type: 'currency', rarity: 'common', quantity: 25000, probability: 0.90 }
    ],
    eligibility: [], budget: 80000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 200000, currentParticipants: 95400
  },
  {
    id: 'evt-15', name: 'Speed Week: Tokyo Nights', description: 'New Tokyo-themed night racing tracks and challenges',
    type: 'limited-time', status: 'draft', gameTitle: 'Need for Speed Unbound',
    startDate: new Date('2026-03-15T00:00:00'), endDate: new Date('2026-03-22T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-10'),
    rewards: [
      { id: 'rw-36', name: 'Tokyo Drift Machine', type: 'gameplay', rarity: 'legendary', quantity: 1, probability: 0.08 },
      { id: 'rw-37', name: 'Neon Underglow', type: 'cosmetic', rarity: 'rare', quantity: 1, probability: 0.32 },
      { id: 'rw-38', name: 'Race Bucks', type: 'currency', rarity: 'common', quantity: 50000, probability: 0.60 }
    ],
    eligibility: [], budget: 175000, targetRegions: ['APAC', 'NA', 'EU'], maxParticipants: 200000
  },
  {
    id: 'evt-16', name: 'Path of the Jedi', description: 'Story-driven event with branching narrative choices',
    type: 'seasonal', status: 'scheduled', gameTitle: 'Star Wars Jedi: Survivor',
    startDate: new Date('2026-03-05T00:00:00'), endDate: new Date('2026-03-19T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-02-08'),
    rewards: [
      { id: 'rw-39', name: 'Dark Side Outfit', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.10 },
      { id: 'rw-40', name: 'Light Side Outfit', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.10 },
      { id: 'rw-41', name: 'Force Tokens', type: 'currency', rarity: 'common', quantity: 5000, probability: 0.80 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '10' }],
    budget: 450000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 400000
  },
  {
    id: 'evt-17', name: 'Weekend XP Frenzy', description: 'Double XP weekend across all modes',
    type: 'promotional', status: 'completed', gameTitle: 'Madden NFL 26',
    startDate: new Date('2026-02-07T18:00:00'), endDate: new Date('2026-02-09T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-05'),
    rewards: [{ id: 'rw-42', name: '2x XP Boost', type: 'boost', rarity: 'common', quantity: 1, probability: 1.0 }],
    eligibility: [], budget: 50000, targetRegions: ['NA', 'EU', 'APAC', 'LATAM'], maxParticipants: 2000000, currentParticipants: 1450000
  },
  {
    id: 'evt-18', name: 'College Bowl Season', description: 'Post-season bowl game tournament mode',
    type: 'competitive', status: 'active', gameTitle: 'EA SPORTS College Football 26',
    startDate: new Date('2026-02-01T00:00:00'), endDate: new Date('2026-02-28T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-01-20'),
    rewards: [
      { id: 'rw-43', name: 'Bowl Trophy', type: 'cosmetic', rarity: 'legendary', quantity: 1, probability: 0.03 },
      { id: 'rw-44', name: 'Dynasty Points', type: 'currency', rarity: 'rare', quantity: 20000, probability: 0.27 },
      { id: 'rw-45', name: 'Recruit Token', type: 'gameplay', rarity: 'common', quantity: 3, probability: 0.70 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '25' }],
    budget: 500000, targetRegions: ['NA'], maxParticipants: 350000, currentParticipants: 198000
  },
  {
    id: 'evt-19', name: 'FC Transfer Market Frenzy', description: 'Boosted transfer market with increased pack rates',
    type: 'promotional', status: 'active', gameTitle: 'EA SPORTS FC 26',
    startDate: new Date('2026-02-11T00:00:00'), endDate: new Date('2026-02-14T23:59:59'),
    createdBy: 'producer@ea.com', createdAt: new Date('2026-02-08'),
    rewards: [
      { id: 'rw-46', name: 'Market Boost', type: 'boost', rarity: 'rare', quantity: 1, probability: 0.30 },
      { id: 'rw-47', name: 'FUT Coins', type: 'currency', rarity: 'common', quantity: 15000, probability: 0.70 }
    ],
    eligibility: [], budget: 250000, targetRegions: ['NA', 'EU', 'APAC', 'LATAM', 'MEA'], maxParticipants: 1500000, currentParticipants: 890000
  },
  {
    id: 'evt-20', name: 'Apex Legends: New Legend Preview', description: 'Early access to new legend abilities in limited-time mode',
    type: 'limited-time', status: 'draft', gameTitle: 'Apex Legends',
    startDate: new Date('2026-03-01T00:00:00'), endDate: new Date('2026-03-08T23:59:59'),
    createdBy: 'admin@ea.com', createdAt: new Date('2026-02-11'),
    rewards: [
      { id: 'rw-48', name: 'Early Adopter Badge', type: 'cosmetic', rarity: 'epic', quantity: 1, probability: 0.15 },
      { id: 'rw-49', name: 'Legend Tokens', type: 'currency', rarity: 'common', quantity: 12000, probability: 0.85 }
    ],
    eligibility: [{ field: 'level', operator: 'gte', value: '30' }],
    budget: 400000, targetRegions: ['NA', 'EU', 'APAC'], maxParticipants: 500000
  }
];
