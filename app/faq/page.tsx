"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SiteNavbar } from "@/components/SiteNavbar";

const FAQS = [
  {
    q: "How long does it take to ship an order?",
    a: "Ready-to-ship pouches and keychains dispatch within 24–48 hours. Custom-colored pieces typically take 3–5 days to crochet before dispatch.",
  },
  {
    q: "Can I request custom colors or pearl/bow designs?",
    a: "Yes! Visit the Custom page or message us on WhatsApp with your preferred colors—we can mix and match stripes, flowers, pearls, or bows.",
  },
  {
    q: "How should I clean my crochet pouch or home decor?",
    a: "Hand wash gently in cool water with mild soap, press out excess water inside a clean towel without wringing, and dry flat.",
  },
  {
    q: "Do you take bulk orders for gifting or return favors?",
    a: "Yes, we craft small-batch custom sets for birthdays, weddings, and festive gifting. Reach out via Custom or WhatsApp for bulk timelines.",
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar />

      <main className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-20 space-y-10">
        <h1 className="font-serif text-4xl sm:text-5xl text-[#1E1E1E] font-normal">
          Frequently Asked Questions
        </h1>

        <div className="border-t border-[#1E1E1E]/14 divide-y divide-[#1E1E1E]/14">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl sm:text-2xl text-[#1E1E1E]">
                    {item.q}
                  </span>
                  <span className="text-[#575148] shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={1.5} />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={1.5} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-[#575148] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
