export interface IEconomyMetrics {
  gameTitle: string;
  timestamp: Date;
  totalCurrencyInCirculation: number;
  dailyCurrencyInflow: number;
  dailyCurrencyOutflow: number;
  netFlow: number;
  activeTraders: number;
  totalTransactions: number;
  avgTransactionValue: number;
  inflationRate: number;
}

export interface ICurrencyFlow {
  timestamp: Date;
  source: string;
  amount: number;
  type: 'inflow' | 'outflow';
  category: string;
}

export interface IMarketTransaction {
  id: string;
  itemId: string;
  itemName: string;
  category: string;
  price: number;
  quantity: number;
  buyerId: string;
  sellerId: string;
  timestamp: Date;
  gameTitle: string;
}

export interface IPriceHistory {
  itemId: string;
  itemName: string;
  category: string;
  prices: { timestamp: Date; price: number; volume: number }[];
  currentPrice: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
  priceChange24h: number;
}

export interface IPriceAlert {
  id: string;
  itemId: string;
  itemName: string;
  condition: 'above' | 'below' | 'change_pct';
  threshold: number;
  enabled: boolean;
  lastTriggered?: Date;
  createdBy: string;
  gameTitle: string;
}
