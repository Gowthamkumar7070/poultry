import { useShop } from '@/shop/useShop';
import { businessInfo } from '@/data/business';
import { Reveal } from '@/components/ui/Reveal';

const features = [
  {
    title: 'Farm Fresh',
    detail: 'Poultry and eggs daily',
    icon: (
      <>
        <path d="M4 27 10 14 24 6l14 8 6 13-4 1-6-11-10-6-10 6-6 11zM10 25v16h28V25M17 41V27h14v14M17 27l14 14m0-14L17 41M21 18h6v5h-6zM5 41h38" />
        <path d="M6 16V8h7v3M4 8q5-7 11 0" />
      </>
    ),
  },
  {
    title: 'Hygienic Handling',
    detail: 'Carefully cleaned and packed',
    icon: (
      <>
        <path d="M24 4c-4 4-11 6-17 7v11q0 14 17 22 17-8 17-22V11C34 10 28 8 24 4Z" />
        <path d="M24 9q-5 4-12 6v7q0 10 12 16 12-6 12-16v-7q-7-2-12-6ZM17 23l5 5 9-10" />
      </>
    ),
  },
  {
    title: 'Retail & Wholesale',
    detail: 'For homes and businesses',
    icon: (
      <>
        <path d="M4 22h40v5H4zM7 27l4 14h26l4-14M15 27l2 14m7-14v14m9-14-2 14M9 34h30M10 22 21 7q4-3 4 2L15 22M33 22 26 12M29 7l9 15" />
        <path d="M4 22q2-11 9-5M35 16q6-4 8 6M19 22q2-8 8-5" />
      </>
    ),
  },
  {
    title: 'Open Every Day',
    detail: businessInfo.hours.split('·').pop(),
    icon: (
      <>
        <circle cx="24" cy="24" r="19" />
        <path d="M24 5v4m0 30v4M5 24h4m30 0h4M11 11l2 2m22 22 2 2m0-26-2 2M13 35l-2 2m13-21v10l7 4" />
      </>
    ),
  },
];

export function ShopHighlights() {
  const { t } = useShop();
  return (
    <aside className="shop-highlights" aria-label="Shop services">
      <Reveal className="shell highlights-inner">
        {features.map(({ title, detail, icon }) => (
          <div key={title} className="shop-highlight">
            <span>
              <svg
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {icon}
              </svg>
            </span>
            <div>
              <strong>{t(title)}</strong>
              <p>{t(detail || '')}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </aside>
  );
}
