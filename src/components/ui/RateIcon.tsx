import { IconType } from 'react-icons';
import { GiChicken, GiChickenLeg, GiEggClutch, GiMeat, GiRooster } from 'react-icons/gi';

const icons: Record<string, IconType> = {
  GiChicken,
  GiRooster,
  GiMeat,
  GiChickenLeg,
  GiEggClutch,
};

export function RateIcon({ name, className = '' }: { name: string; className?: string }) {
  const Icon = icons[name] || GiChicken;
  return <Icon className={className} />;
}
