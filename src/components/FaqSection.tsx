import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/properties';

const FAQS = [
  {
    q: 'Are kitchens fully equipped for home-cooked meals?',
    a: 'Yes! Every Yepplo apartment and villa comes with a private, spotless kitchen featuring gas/induction cooktop, cookware, utensils, refrigerator, microwave, electric kettle, and RO water purifier—ideal for families, children, seniors, and medical diet meals.',
  },
  {
    q: 'Can we check in late at night or early morning?',
    a: 'Absolutely. Yepplo is open 24 hours a day, 7 days a week. Simply inform our booking desk on WhatsApp (+91 86976 62675) and our caretaker will coordinate a smooth check-in regardless of your flight or train arrival time.',
  },
  {
    q: 'Do you offer discounts for monthly or medical stays?',
    a: 'Yes! Guests staying for 15+ nights, extended medical treatments, or monthly corporate projects enjoy savings of up to 35% compared to standard daily rates—with zero brokerage and flexible extensions.',
  },
  {
    q: 'Are the apartments near major hospitals in Kolkata & other cities?',
    a: 'Yes. For example, our Cozy 2BHK near Ruby is just 3 minutes from Ruby General Hospital and 5 minutes from Desun Hospital, while our Mumbai and Bangalore residences are near Lilavati and Manipal Hospitals respectively.',
  },
  {
    q: 'Are GST invoices available for business travellers?',
    a: 'Yes, corporate and business guests can request valid GST-compliant invoices along with dedicated high-speed Wi-Fi and work desk arrangements.',
  },
  {
    q: 'How do I confirm my booking securely?',
    a: 'You can click "Book Now" on any property to estimate your total, then send your request directly on WhatsApp or call +91 86976 62675. You deal directly with the Yepplo team—zero third-party brokerage or hidden platform fees.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700 mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          Good to Know
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emeraldBrand-950">
          Frequently Asked Questions
        </h2>
        <p className="text-sm sm:text-base text-ink/65 mt-2">
          Quick answers for families, medical visitors, holiday makers, and business travellers.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl border transition-all overflow-hidden ${
                isOpen
                  ? 'bg-white border-emeraldBrand-300 shadow-soft'
                  : 'bg-white/80 border-ivory-200 hover:border-emeraldBrand-200'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
              >
                <span className="font-semibold text-sm sm:text-base text-emeraldBrand-950">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-emeraldBrand-700 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 sm:px-6 pb-5 text-sm text-ink/75 leading-relaxed border-t border-ivory-100 pt-3 animate-fade-up">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center">
        <a
          href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(
            'Hello Yepplo Service Apartments! I have a quick question about booking a stay.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-emeraldBrand-800 hover:text-emeraldBrand-600 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Still have a question? Chat with our 24×7 desk on WhatsApp →</span>
        </a>
      </div>
    </section>
  );
};
