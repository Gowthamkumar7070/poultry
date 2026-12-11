import { DailyRates, RateHistoryPoint, RateItem } from '@/types';

export const todayRates: DailyRates = {
  id: 'seed-today',
  date: new Date().toISOString().slice(0, 10),
  updatedAt: new Date().toISOString(),
  source: 'seed',
  rates: {
    farmRate: 133,
    liveBirdRate: 153,
    dressedChicken: 276,
    skinlessChicken: 286,
    eggsRate: 165,
  },
};

export const yesterdayRates: DailyRates = {
  id: 'seed-yesterday',
  date: new Date(Date.now() - 86400000).toISOString().slice(0, 10),
  updatedAt: new Date(Date.now() - 86400000).toISOString(),
  source: 'seed',
  rates: {
    farmRate: 131,
    liveBirdRate: 151,
    dressedChicken: 272,
    skinlessChicken: 282,
    eggsRate: 162,
  },
};

export const getRateCards = (rates: DailyRates = todayRates, previous: DailyRates = yesterdayRates): RateItem[] => [
  { key: 'farmRate', label: 'Farm Rate', value: rates.rates.farmRate, previousValue: previous.rates.farmRate, unit: 'kg', icon: 'GiChicken' },
  { key: 'liveBirdRate', label: 'Live Bird Rate', value: rates.rates.liveBirdRate, previousValue: previous.rates.liveBirdRate, unit: 'kg', icon: 'GiRooster' },
  { key: 'dressedChicken', label: 'Dressed Chicken', value: rates.rates.dressedChicken, previousValue: previous.rates.dressedChicken, unit: 'kg', icon: 'GiMeat' },
  { key: 'skinlessChicken', label: 'Skinless Chicken', value: rates.rates.skinlessChicken, previousValue: previous.rates.skinlessChicken, unit: 'kg', icon: 'GiChickenLeg' },
  { key: 'eggsRate', label: 'Eggs Rate', value: rates.rates.eggsRate, previousValue: previous.rates.eggsRate, unit: 'tray', icon: 'GiEggClutch' },
];

export const rateHistory: RateHistoryPoint[] = [
  { date: 'Mon', farmRate: 128, liveBirdRate: 148, dressedChicken: 268, skinlessChicken: 278, eggsRate: 158 },
  { date: 'Tue', farmRate: 130, liveBirdRate: 150, dressedChicken: 270, skinlessChicken: 280, eggsRate: 160 },
  { date: 'Wed', farmRate: 129, liveBirdRate: 150, dressedChicken: 271, skinlessChicken: 281, eggsRate: 161 },
  { date: 'Thu', farmRate: 132, liveBirdRate: 152, dressedChicken: 274, skinlessChicken: 284, eggsRate: 163 },
  { date: 'Fri', farmRate: 133, liveBirdRate: 153, dressedChicken: 276, skinlessChicken: 286, eggsRate: 165 },
  { date: 'Sat', farmRate: 134, liveBirdRate: 155, dressedChicken: 278, skinlessChicken: 288, eggsRate: 166 },
  { date: 'Sun', farmRate: 133, liveBirdRate: 153, dressedChicken: 276, skinlessChicken: 286, eggsRate: 165 },
];

export const monthlyTrend: RateHistoryPoint[] = Array.from({ length: 30 }, (_, index) => ({
  date: `${index + 1}`,
  farmRate: 122 + Math.round(Math.sin(index / 3) * 5 + index * 0.35),
  liveBirdRate: 142 + Math.round(Math.sin(index / 3) * 5 + index * 0.38),
  dressedChicken: 260 + Math.round(Math.sin(index / 4) * 8 + index * 0.5),
  skinlessChicken: 270 + Math.round(Math.sin(index / 4) * 8 + index * 0.5),
  eggsRate: 150 + Math.round(Math.cos(index / 5) * 5 + index * 0.3),
}));
