import { ISessionData, ITimeSeriesDataPoint, IRetentionData } from '../features/player-analytics/models/player-analytics.models';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const GAME_TITLES = [
  'EA SPORTS FC 26', 'Madden NFL 26', 'Battlefield 2042', 'Apex Legends',
  'The Sims 5', 'EA SPORTS College Football 26', 'Star Wars Jedi: Survivor', 'Need for Speed Unbound'
];

const dauTimeSeries: ITimeSeriesDataPoint[] = [];
const mauTimeSeries: ITimeSeriesDataPoint[] = [];
const ccuTimeSeries: ITimeSeriesDataPoint[] = [];

const baseDAU = 2400000;
const baseMAU = 12000000;
const baseCCU = 450000;

for (let i = 89; i >= 0; i--) {
  const date = new Date();
  date.setDate(date.getDate() - i);
  date.setHours(0, 0, 0, 0);

  const dayOfWeek = date.getDay();
  const weekendBoost = (dayOfWeek === 0 || dayOfWeek === 6) ? 1.25 : 1.0;
  const trend = 1 + (90 - i) * 0.001;
  const noise = 0.9 + Math.random() * 0.2;

  dauTimeSeries.push({
    timestamp: date,
    value: Math.round(baseDAU * weekendBoost * trend * noise)
  });

  if (i % 30 === 0 || i === 0) {
    mauTimeSeries.push({
      timestamp: date,
      value: Math.round(baseMAU * trend * (0.95 + Math.random() * 0.1))
    });
  }
}

for (let hour = 0; hour < 24; hour++) {
  const date = new Date();
  date.setHours(hour, 0, 0, 0);
  const hourMultiplier = hour >= 18 && hour <= 23 ? 1.5 : hour >= 12 && hour <= 17 ? 1.2 : hour >= 6 && hour <= 11 ? 0.8 : 0.5;
  ccuTimeSeries.push({
    timestamp: date,
    value: Math.round(baseCCU * hourMultiplier * (0.9 + Math.random() * 0.2))
  });
}

const retentionData: IRetentionData[] = [];
GAME_TITLES.slice(0, 4).forEach((title, idx) => {
  const cohortDate = new Date();
  cohortDate.setDate(cohortDate.getDate() - 90 - idx * 15);
  const base = 0.65 + idx * 0.03;
  retentionData.push({
    cohortDate,
    cohortSize: 100000 + idx * 25000,
    d1: +(base * 100).toFixed(1),
    d3: +((base - 0.12) * 100).toFixed(1),
    d7: +((base - 0.22) * 100).toFixed(1),
    d14: +((base - 0.32) * 100).toFixed(1),
    d30: +((base - 0.42) * 100).toFixed(1),
    d60: +((base - 0.50) * 100).toFixed(1),
    d90: +((base - 0.55) * 100).toFixed(1),
    gameTitle: title
  });
});

const SESSION_MODES = ['online-match', 'career-mode', 'practice', 'marketplace', 'social-hub', 'tutorial', 'custom-game'];

const sessionData: ISessionData[] = [];
for (let i = 0; i < 200; i++) {
  const startTime = new Date(Date.now() - randomInt(0, 7 * 24 * 60 * 60 * 1000));
  const durationMinutes = randomInt(5, 240);
  const endTime = new Date(startTime.getTime() + durationMinutes * 60 * 1000);

  sessionData.push({
    sessionId: `sess-${String(i + 1).padStart(5, '0')}`,
    playerId: `player-${String(randomInt(1, 55)).padStart(4, '0')}`,
    startTime,
    endTime,
    duration: durationMinutes,
    gameMode: SESSION_MODES[i % SESSION_MODES.length],
    platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'][i % 5],
    region: ['NA', 'EU', 'APAC', 'LATAM', 'MEA'][i % 5],
    eventsCount: randomInt(10, 500)
  });
}

// TODO: consider splitting this into separate exports per module for better tree-shaking
export const MOCK_TELEMETRY = {
  dauTimeSeries,
  mauTimeSeries,
  ccuTimeSeries,
  retentionData,
  sessionData
};

export const MOCK_TELEMETRY_DAU = dauTimeSeries;
export const MOCK_TELEMETRY_MAU = mauTimeSeries;
export const MOCK_TELEMETRY_CCU = ccuTimeSeries;
export const MOCK_RETENTION_DATA = retentionData;
export const MOCK_SESSION_DATA = sessionData;
