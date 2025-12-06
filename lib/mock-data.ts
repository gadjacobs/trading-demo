// Centralized mock data - makes it easy to swap with real API later
export interface Ticker {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}

export interface OrderBookEntry {
  price: number
  amount: number
  qty: number
  depth: number // 0-100 for depth bar width
}

export interface AccountInfo {
  available: number
  currentPosition: number
  liqPrice: number
  estValue: number
  margin: number
  fees: number
  spotEquity: number
  perpsEquity: number
  balance: number
  unrealizedPnl: number
  crossMarginRatio: number
  maintenanceMargin: number
  crossAccountLeverage: number
}

// Ticker data
export const tickers: Ticker[] = [
  { symbol: "BTC", name: "Bitcoin", price: 120785.4, change: 2129, changePercent: 1.81 },
  { symbol: "ETH", name: "Ethereum", price: 120785.4, change: 2129, changePercent: 1.81 },
  { symbol: "HYPE", name: "Hype", price: 120785.4, change: 2129, changePercent: 1.81 },
]

export const currentPair = {
  base: "BTC",
  quote: "USD",
  icon: "₿",
  markPrice: 3699.0,
  oraclePrice: 3700.6,
  change24h: 2129,
  changePercent24h: 1.81,
  volume24h: 3503919357.29,
  openInterest: 2.03,
  fundingRate: 0.0013,
  fundingCountdown: "1:34",
}

// Generate order book entries with varying depths
function generateOrderBookEntries(count: number, basePrice: number, isBid: boolean): OrderBookEntry[] {
  return Array.from({ length: count }, (_, i) => {
    const variation = (Math.random() * 0.5 + 0.5) * (i + 1) * 0.00001
    const price = isBid ? basePrice - variation : basePrice + variation
    const amount = [0.23, 0.23, 3.1, 2.65, 2.65, 1.27, 1.27, 3.003, 3.003, 0.000056, 0.000056, 2.01][i % 12]
    return {
      price: 120784.33,
      amount,
      qty: 0.0013,
      depth: Math.random() * 60 + 10, // Random depth 10-70%
    }
  })
}

export const orderBook = {
  asks: generateOrderBookEntries(20, 120784.33, false),
  bids: generateOrderBookEntries(20, 120784.33, true),
  spread: 1,
  spreadPercent: 0.0,
}

export const accountInfo: AccountInfo = {
  available: 2455.43,
  currentPosition: 2455.43,
  liqPrice: 2455.43,
  estValue: 2455.43,
  margin: 2455.43,
  fees: 2455.43,
  spotEquity: 2455.43,
  perpsEquity: 2455.43,
  balance: 2455.43,
  unrealizedPnl: 2455.43,
  crossMarginRatio: 2455.43,
  maintenanceMargin: 2455.43,
  crossAccountLeverage: 2455.43,
}

export const balanceTabs = [
  { id: "balances", label: "Balances", count: null },
  { id: "position", label: "Position", count: 0 },
  { id: "openOrders", label: "Open Orders", count: 0 },
  { id: "twap", label: "TWAP", count: 0 },
  { id: "trailing", label: "Trailing", count: 0 },
  { id: "tradeHistory", label: "Trade History", count: null },
  { id: "fundingHistory", label: "Funding History", count: null },
  { id: "orderHistory", label: "Order History", count: null },
]

export const balanceColumns = [
  "Coin",
  "Size",
  "Position Value",
  "Entry Price",
  "Mark Price",
  "PNL (ROE %)",
  "Liq. Price",
  "Margin",
  "Funding",
]
