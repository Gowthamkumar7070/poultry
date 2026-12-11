import { DailyRates } from '@/types';

const numberAfter = (text: string, patterns: RegExp[], fallback = 0) => {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match?.[1]) return Number(match[1]);
  }
  return fallback;
};

export function parseWhatsAppRateMessage(message: string): DailyRates {
  const compact = message.replace(/\s+/g, ' ').trim();
  const now = new Date();

  return {
    id: `whatsapp-${now.toISOString()}`,
    date: now.toISOString().slice(0, 10),
    updatedAt: now.toISOString(),
    source: 'whatsapp-parser',
    rates: {
      farmRate: numberAfter(compact, [/ఫారం\s*రేట్\s*Kg\s*:?\s*(\d+)/i, /farm\s*rate\s*kg\s*:?\s*(\d+)/i]),
      liveBirdRate: numberAfter(compact, [/లైవ్\s*బర్డ్\s*Kg\s*:?\s*(\d+)/i, /live\s*bird\s*kg\s*:?\s*(\d+)/i]),
      dressedChicken: numberAfter(compact, [/డ్రెస్సుడ్\s*చికెన్\s*:?\s*(\d+)/i, /dressed\s*chicken\s*:?\s*(\d+)/i]),
      skinlessChicken: numberAfter(compact, [/స్కిన్లెస్\s*చికెన్\s*:?\s*(\d+)/i, /skinless\s*chicken\s*:?\s*(\d+)/i]),
      eggsRate: numberAfter(compact, [/eggs?\s*:?\s*(\d+)/i, /ఎగ్స్\s*:?\s*(\d+)/i], 165),
    },
  };
}

export const sampleTeluguRateMessage = `బ్యాగ్ రేటు

ఫారం రేట్ Kg: 133
లైవ్ బర్డ్ Kg: 153
డ్రెస్సుడ్ చికెన్: 276
స్కిన్లెస్ చికెన్: 286`;
