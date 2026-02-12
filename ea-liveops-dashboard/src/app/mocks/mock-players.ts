import { IPlayerMetrics } from '../features/player-analytics/models/player-analytics.models';

const REGIONS = ['NA', 'EU', 'APAC', 'LATAM', 'MEA'];
const PLATFORMS = ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'];
const GAME_TITLES = [
  'EA SPORTS FC 26', 'Madden NFL 26', 'Battlefield 2042', 'Apex Legends',
  'The Sims 5', 'EA SPORTS College Football 26', 'Star Wars Jedi: Survivor', 'Need for Speed Unbound'
];
const FIRST_NAMES = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Harper', 'Sage', 'Dakota', 'Reese', 'Kai', 'Peyton', 'Skyler', 'Drew', 'Finley', 'Rowan', 'Emery', 'Phoenix', 'Blake', 'Cameron', 'Jamie', 'Logan', 'Parker', 'Hayden', 'Elliot', 'Charlie', 'River', 'Lane', 'Tatum', 'Lennox', 'Remy', 'Shiloh', 'Eden', 'Oakley', 'Justice', 'Marlowe', 'Wren', 'Arden', 'Sterling', 'Aubrey', 'Milan', 'Zion', 'Salem', 'Indigo', 'Royal', 'Koda', 'Atlas', 'Soren'];
const LAST_NAMES = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell', 'Carter', 'Roberts'];

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generatePlayerId(index: number): string {
  return `player-${String(index + 1).padStart(4, '0')}`;
}

function generateGamertag(firstName: string, index: number): string {
  const suffixes = ['_Pro', 'xX', '_GG', '2026', '_YT', 'TTV_', '_', 'Xx'];
  const suffix = suffixes[index % suffixes.length];
  const num = randomInt(1, 999);
  return index % 3 === 0 ? `${suffix}${firstName}${num}` : `${firstName}${suffix}${num}`;
}

export const MOCK_PLAYERS: IPlayerMetrics[] = Array.from({ length: 55 }, (_, i) => {
  const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
  const lastName = LAST_NAMES[i % LAST_NAMES.length];
  const registrationDate = randomDate(new Date('2024-01-01'), new Date('2026-01-01'));
  const lastLoginDate = randomDate(new Date('2026-01-01'), new Date('2026-02-11'));
  const totalPlayTimeHours = randomInt(10, 5000);
  const sessionsPlayed = randomInt(20, totalPlayTimeHours * 2);
  const totalSpend = i % 5 === 0 ? randomInt(500, 5000) : i % 3 === 0 ? randomInt(50, 500) : randomInt(0, 50);

  return {
    playerId: generatePlayerId(i),
    gamertag: generateGamertag(firstName, i),
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
    region: REGIONS[i % REGIONS.length],
    platform: PLATFORMS[i % PLATFORMS.length],
    gameTitle: GAME_TITLES[i % GAME_TITLES.length],
    registrationDate,
    lastLoginDate,
    totalPlayTimeHours,
    sessionsPlayed,
    avgSessionDuration: Math.round((totalPlayTimeHours * 60) / sessionsPlayed),
    totalSpend,
    currency: 'USD',
    level: randomInt(1, 100),
    achievementsUnlocked: randomInt(5, 200),
    friendCount: randomInt(0, 150),
    matchesPlayed: randomInt(50, 10000),
    winRate: Math.round(Math.random() * 40 + 30) / 100,
    isOnline: Math.random() > 0.7,
    isBanned: i === 42,
    banReason: i === 42 ? 'Exploiting matchmaking vulnerability' : undefined,
    tags: i % 7 === 0 ? ['whale', 'streamer'] : i % 5 === 0 ? ['whale'] : i % 11 === 0 ? ['new-player'] : [],
    retentionCohort: `W${Math.ceil((i + 1) / 7)}`,
    acquisitionSource: ['organic', 'paid-social', 'referral', 'cross-promo', 'store-feature'][i % 5]
  };
});
