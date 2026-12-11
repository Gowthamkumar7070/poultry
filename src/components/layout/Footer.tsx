import { imageUrl } from '@/utils/imageUrl';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import { navLinks, businessInfo } from '@/data/business';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-24 pt-16 text-white lg:pb-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(11,94,215,0.28),transparent_34%),radial-gradient(circle_at_90%_20%,rgba(229,57,53,0.20),transparent_30%)]" />
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 lg:grid-cols-4 lg:px-6">
        <div>
          <div className="flex items-center gap-3">
            <img src={imageUrl('/images/vijetha-telugu.png')} width="116" height="56" alt="విజేత పౌల్ట్రీ సెంటర్ — Vijetha Poultry Center" className="h-14 w-auto object-contain" />
            <div>
              <h3 className="text-xl font-black">Vijetha Poultry Center</h3>
              <p className="text-sm text-premiumGold">Fresh Poultry Every Day</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
            Live chicken, fresh meat and eggs for retail and wholesale orders.
          </p>
          <div className="mt-5 flex gap-3">
            {[FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube].map((Icon, index) => (
              <a key={index} href="#" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-premiumGold hover:text-ink" aria-label="Social icon">
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-premiumGold">Quick Links</h4>
          <div className="grid gap-3">
            {navLinks.map((link) => <Link key={link.href} to={link.href} className="text-sm text-white/70 transition hover:text-white">{link.label}</Link>)}
          </div>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-premiumGold">Services</h4>
          <div className="grid gap-3 text-sm text-white/70">
            <span>Live chicken supply</span>
            <span>Dressed chicken</span>
            <span>Skinless & boneless cuts</span>
            <span>Fresh eggs</span>
            <span>Bulk restaurant orders</span>
          </div>
        </div>
        <div>
          <h4 className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-premiumGold">Contact</h4>
          <div className="grid gap-3 text-sm text-white/70">
            <a href={`tel:${businessInfo.phone}`} className="hover:text-white">{businessInfo.phone}</a>
            <a href={`https://wa.me/${businessInfo.whatsapp}`} className="hover:text-white">WhatsApp Ordering</a>
            <span>{businessInfo.address}</span>
            <span>{businessInfo.hours}</span>
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto mt-12 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-xs text-white/45 lg:px-6">
        © {new Date().getFullYear()} Vijetha Poultry Center. All rights reserved.
      </div>
    </footer>
  );
}
