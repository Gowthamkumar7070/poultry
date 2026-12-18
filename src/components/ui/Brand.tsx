import { imageUrl } from '@/utils/imageUrl';

export function Brand() {
  return (
    <span className="brand">
      <img src={imageUrl('/images/vijetha-header.webp')} width="432" height="198" alt="విజేత పౌల్ట్రీ సెంటర్" />
      <span className="brand-name">Vijetha <span>Poultry Center</span></span>
    </span>
  );
}
