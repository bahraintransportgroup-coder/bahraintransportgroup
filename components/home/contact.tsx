import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { PHONE_DISPLAY, TEL_HREF, whatsappHref } from '@/lib/contact';

const steps = [
  { title: 'Send your trip', text: 'Pickup, drop-off and time, by WhatsApp or phone.' },
  { title: 'Get a fixed price', text: 'We reply with the full cost. It does not change later.' },
  { title: 'Meet your driver', text: 'You receive their contact details before pickup.' },
];

export function HomeContact() {
  return (
    <section className="bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 className="[text-wrap:balance] font-display text-4xl lg:text-5xl">Ready when you are</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-200">We answer day and night, in English and Arabic.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappHref('Hello Bahrain Transport Group, I would like to book a ride.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md bg-[#0f7a43] px-6 py-3.5 font-semibold transition-colors hover:bg-[#0b6135]"
            >
              <WhatsAppIcon />
              Message on WhatsApp
            </a>
            <a href={TEL_HREF} className="flex items-center justify-center gap-2.5 whitespace-nowrap rounded-md border border-slate-400 px-6 py-3.5 font-semibold transition-colors hover:border-gold hover:text-gold-light">
              <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <ol className="border-t border-ink-line">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-6 border-b border-ink-line py-5">
              <span className="font-display text-3xl leading-none text-gold" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-1 text-slate-300">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
