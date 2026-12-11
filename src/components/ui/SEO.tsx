import { Helmet } from 'react-helmet-async';
import { businessJsonLd, siteUrl } from '@/utils/seo';

interface Props {
  title?: string;
  description?: string;
  image?: string;
  path?: string;
}

export function SEO({
  title = 'Fresh Poultry Every Day',
  description = 'Live Chicken, Fresh Meat & Eggs for retail and wholesale orders.',
  image = '/images/vijetha-telugu.png',
  path = '/',
}: Props) {
  const fullTitle = `${title} | Vijetha Poultry Center`;
  const url = `${siteUrl}${path}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${image}`} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${image}`} />
      <script type="application/ld+json">{JSON.stringify(businessJsonLd())}</script>
    </Helmet>
  );
}
