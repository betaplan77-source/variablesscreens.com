'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { HOME_COPY, type HomeFaqItem } from '@/lib/home-copy';

interface FaqProps {
  heading?: string;
  subheading?: string;
  items?: HomeFaqItem[];
}

export default function Faq({
  heading = HOME_COPY.faq.heading,
  subheading = HOME_COPY.faq.subheading,
  items = HOME_COPY.faq.items,
}: FaqProps = {}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] as const },
    },
  };

  return (
    <section id="faq" className="py-24 bg-white border-b border-black/5 scroll-mt-20">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeUpVariant}
        className="max-w-4xl mx-auto px-6"
      >
        <div className="text-center mb-12">
          <h2 className="text-[24px] md:text-[24px] font-semibold text-gray-800 tracking-tight">
            {heading}
          </h2>
          <p className="text-[13px] md:text-[14px] text-gray-500 mt-2">{subheading}</p>
        </div>

        <div className="border border-black/5 rounded-[24px] overflow-hidden bg-white p-4 md:p-8">
          {items.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className={`overflow-hidden ${idx !== items.length - 1 ? 'border-b border-black/5' : ''}`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-6 flex items-center justify-between hover:opacity-90 transition-opacity text-left cursor-pointer"
                >
                  <span className="text-[13px] md:text-[14px] font-medium text-gray-800 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-gray-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={`faq-panel-${idx}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'pb-6 opacity-100 max-h-96' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[13px] md:text-[14px] text-gray-500 leading-relaxed pr-8">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
