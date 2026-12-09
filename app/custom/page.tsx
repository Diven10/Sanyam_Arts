"use client";

import React, { useState } from "react";
import { MessageCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { SiteNavbar } from "@/components/SiteNavbar";
import { buildWhatsAppUrl } from "@/data/products";

const ITEM_TYPES = [
  "Crochet Pouch",
  "Home Decor",
  "Coin Bag",
  "Keychain",
  "Custom Gift Set",
];

export default function CustomPage() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [itemType, setItemType] = useState(ITEM_TYPES[0]);
  const [colors, setColors] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildCustomWhatsAppUrl = () => {
    const lines = [
      "Hello Sanyam Arts! I'd like to request a custom piece:",
      "",
      name ? `Name: ${name}` : null,
      contact ? `Contact: ${contact}` : null,
      `Category: ${itemType}`,
      colors ? `Preferred Colors: ${colors}` : null,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean);
    return buildWhatsAppUrl(lines.join("\n"));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1E1E1E] font-normal leading-tight">
              Custom Orders
            </h1>
            <p className="text-sm sm:text-base text-[#575148] leading-relaxed">
              Want one of our pouches, coin bags, keychains, or home decor
              pieces in your favorite yarn colors, pearl accents, or custom gift
              quantities? Share your idea below or chat directly on WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-[#F7F4EC] border border-[#1E1E1E]/14 p-8 space-y-4">
                <CheckCircle2
                  className="w-7 h-7 text-[#1E1E1E]"
                  strokeWidth={1.5}
                />
                <h2 className="font-serif text-2xl text-[#1E1E1E]">
                  Inquiry Noted
                </h2>
                <p className="text-sm text-[#575148]">
                  Thank you{name ? `, ${name}` : ""}. For the quickest response
                  with yarn shade photos, send your note directly on WhatsApp
                  below.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildCustomWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1E1E1E] text-[#F7F4EC] px-5 py-3 text-xs uppercase tracking-[0.16em]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border border-[#1E1E1E]/25 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#1E1E1E]"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-[#F7F4EC] border border-[#1E1E1E]/14 p-6 sm:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full border-b border-[#1E1E1E]/20 focus:border-[#1E1E1E] bg-transparent py-2 text-sm focus:outline-none"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                      Phone or Email
                    </span>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Phone or email"
                      className="w-full border-b border-[#1E1E1E]/20 focus:border-[#1E1E1E] bg-transparent py-2 text-sm focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                    Category
                  </span>
                  <select
                    value={itemType}
                    onChange={(e) => setItemType(e.target.value)}
                    className="w-full border border-[#1E1E1E]/20 bg-transparent px-3 py-2.5 text-sm focus:outline-none"
                  >
                    {ITEM_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                    Preferred Colors
                  </span>
                  <input
                    type="text"
                    value={colors}
                    onChange={(e) => setColors(e.target.value)}
                    placeholder="e.g. Cobalt & mint, pastel pink bow, yellow daisy"
                    className="w-full border-b border-[#1E1E1E]/20 focus:border-[#1E1E1E] bg-transparent py-2 text-sm focus:outline-none"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                    Notes & Quantity
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dimensions, gift message, or occasion date..."
                    className="w-full border border-[#1E1E1E]/20 bg-transparent p-3 text-sm focus:outline-none"
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="submit"
                    className="flex-1 bg-[#1E1E1E] text-[#F7F4EC] py-3 px-5 text-xs uppercase tracking-[0.16em] hover:bg-[#33312E] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    Submit Inquiry
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                  <a
                    href={buildCustomWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 border border-[#1E1E1E]/25 text-[#1E1E1E] py-3 px-5 text-xs uppercase tracking-[0.16em] hover:border-[#1E1E1E] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Send via WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
