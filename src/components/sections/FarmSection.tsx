import { BadgeCheck, ClipboardCheck, Droplets, Egg, PackageCheck, ShieldCheck, Truck, Warehouse } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/ui/Reveal';
import { FarmStory } from './FarmStory';

const standards = [
  { title: 'Daily Freshness', text: 'Fresh poultry and eggs for the daily counter.', icon: Egg },
  { title: 'Clean Handling', text: 'Careful preparation, packing and handover.', icon: Droplets },
  { title: 'Farm Monitoring', text: 'Regular observation of flock health and growth.', icon: ShieldCheck },
  { title: 'Fast Supply', text: 'Order coordination for homes and businesses.', icon: Truck },
];

const timeline = [
  { title: 'Farm Batch Monitoring', text: 'Check flock health and readiness.', icon: Warehouse },
  { title: 'Morning Rate Confirmation', text: 'Confirm shop details before preparing orders.', icon: ClipboardCheck },
  { title: 'Fresh Processing and Packing', text: 'Prepare and pack cuts for each order.', icon: PackageCheck },
  { title: 'Customer Pickup or Delivery', text: 'Arrange pickup or ask the shop about delivery.', icon: Truck },
];

export function FarmSection() {
  return (
    <section id="farm" className="section farm-section" data-section="/poultry-farm">
      <div className="shell">
        <div className="split farm-layout">
          <Reveal><FarmStory /></Reveal>
          <div>
            <SectionHeader eyebrow="Poultry Farm" title={<>From Our Farm<br />to <em>Your Kitchen</em></>} description="We monitor the flock, handle each order with care and prepare it for collection." align="left" />
            <Reveal className="feature-grid">
              {standards.map(({ title, text, icon: Icon }, index) => (
                <article key={title} className="feature-card">
                  <span className={`icon-tile tone-${index}`}><Icon size={22} /></span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </article>
              ))}
            </Reveal>
          </div>
        </div>
        <div className="process">
          <div className="process-heading"><BadgeCheck size={22} /><h2>Our Farm-to-Customer Process</h2></div>
          <Reveal>
            <ol className="process-grid">
              {timeline.map(({ title, text, icon: Icon }, index) => (
                <li key={title}><span className={`process-icon tone-${index % 2}`}><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
