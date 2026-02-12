import { IEconomyMetrics, ICurrencyFlow, IMarketTransaction, IPriceHistory, IPriceAlert } from '../features/economy/models/economy.models';

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

const GAME_TITLES = ['EA SPORTS FC 26', 'Madden NFL 26', 'Apex Legends', 'The Sims 5'];

const metrics: IEconomyMetrics[] = GAME_TITLES.map(title => ({
  gameTitle: title,
  timestamp: new Date(),
  totalCurrencyInCirculation: Math.round(randomBetween(500000000, 5000000000)),
  dailyCurrencyInflow: Math.round(randomBetween(10000000, 100000000)),
  dailyCurrencyOutflow: Math.round(randomBetween(8000000, 95000000)),
  netFlow: Math.round(randomBetween(-5000000, 15000000)),
  activeTraders: Math.round(randomBetween(50000, 500000)),
  totalTransactions: Math.round(randomBetween(100000, 2000000)),
  avgTransactionValue: Math.round(randomBetween(50, 5000)),
  inflationRate: Math.round(randomBetween(-2, 8) * 10) / 10
}));

const CATEGORIES = ['match-reward', 'store-purchase', 'auction-sale', 'challenge-reward', 'pack-opening', 'trade', 'daily-login'];
const FLOW_TYPES: ('inflow' | 'outflow')[] = ['inflow', 'outflow'];

const currencyFlows: ICurrencyFlow[] = [];
for (let day = 0; day < 30; day++) {
  const date = new Date();
  date.setDate(date.getDate() - day);
  for (let i = 0; i < 5; i++) {
    currencyFlows.push({
      timestamp: date,
      source: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
      amount: Math.round(randomBetween(100000, 5000000)),
      type: FLOW_TYPES[Math.floor(Math.random() * FLOW_TYPES.length)],
      category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
    });
  }
}

const ITEM_NAMES = [
  'Mbappé TOTY', 'Haaland IF', 'Messi Icon', 'Ronaldo Legend', 'Vinicius Jr TOTW',
  'Gold Pack', 'Premium Pack', 'Ultimate Pack', 'Chemistry Style: Hunter', 'Chemistry Style: Shadow',
  'Stadium Theme: Champions', 'Kit: Classic Home', 'Ball: Golden Elite', 'Badge: Diamond',
  'Manager: 4-3-3 Specialist'
];

const ITEM_CATEGORIES = ['players', 'packs', 'consumables', 'cosmetics', 'managers'];

function generatePriceHistory(itemIndex: number): number[] {
  const basePrice = [1500000, 800000, 2200000, 1800000, 950000, 7500, 15000, 25000, 5000, 4500, 3000, 2000, 1500, 800, 1200][itemIndex] || 10000;
  const prices: number[] = [];
  let price = basePrice;
  for (let i = 0; i < 90; i++) {
    const change = price * randomBetween(-0.05, 0.05);
    price = Math.max(price * 0.3, price + change);
    prices.push(Math.round(price));
  }
  return prices;
}

const transactions: IMarketTransaction[] = [];
for (let i = 0; i < 100; i++) {
  const itemIdx = i % ITEM_NAMES.length;
  transactions.push({
    id: `txn-${i + 1}`,
    itemId: `item-${itemIdx + 1}`,
    itemName: ITEM_NAMES[itemIdx],
    category: ITEM_CATEGORIES[itemIdx % ITEM_CATEGORIES.length],
    price: Math.round(randomBetween(500, 2000000)),
    quantity: 1,
    buyerId: `player-${String(Math.floor(Math.random() * 55) + 1).padStart(4, '0')}`,
    sellerId: `player-${String(Math.floor(Math.random() * 55) + 1).padStart(4, '0')}`,
    timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    gameTitle: 'EA SPORTS FC 26'
  });
}

const priceHistories: IPriceHistory[] = ITEM_NAMES.map((name, i) => {
  const history = generatePriceHistory(i);
  const currentPrice = history[history.length - 1];
  const prevPrice = history[history.length - 2] || currentPrice;
  return {
    itemId: `item-${i + 1}`,
    itemName: name,
    category: ITEM_CATEGORIES[i % ITEM_CATEGORIES.length],
    prices: history.map((price, idx) => ({
      timestamp: new Date(Date.now() - (90 - idx) * 24 * 60 * 60 * 1000),
      price,
      volume: Math.round(randomBetween(10, 5000))
    })),
    currentPrice,
    avgPrice: Math.round(history.reduce((a, b) => a + b, 0) / history.length),
    minPrice: Math.min(...history),
    maxPrice: Math.max(...history),
    priceChange24h: prevPrice > 0 ? Math.round(((currentPrice - prevPrice) / prevPrice) * 1000) / 10 : 0
  };
});

const priceAlerts: IPriceAlert[] = [
  { id: 'alert-1', itemId: 'item-1', itemName: 'Mbappé TOTY', condition: 'below', threshold: 1200000, enabled: true, lastTriggered: new Date('2026-02-10'), createdBy: 'analyst@ea.com', gameTitle: 'EA SPORTS FC 26' },
  { id: 'alert-2', itemId: 'item-3', itemName: 'Messi Icon', condition: 'above', threshold: 2500000, enabled: true, createdBy: 'producer@ea.com', gameTitle: 'EA SPORTS FC 26' },
  { id: 'alert-3', itemId: 'item-6', itemName: 'Gold Pack', condition: 'change_pct', threshold: 20, enabled: false, createdBy: 'admin@ea.com', gameTitle: 'EA SPORTS FC 26' },
];

export const MOCK_ECONOMY = {
  metrics,
  currencyFlows,
  transactions,
  priceHistories,
  priceAlerts
};
