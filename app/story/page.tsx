import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteNavbar } from "@/components/SiteNavbar";
import { buildWhatsAppUrl } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Story — Sanyam Arts",
  description:
    "Sanyam means patience. Discover the unhurried hand-crocheted craft behind Sanyam Arts pouches, home decor, and keychains.",
};

interface StoryChapter {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
  image: string;
  imageAlt: string;
  imageFirst?: boolean;
}

const CHAPTERS: StoryChapter[] = [
  {
    number: "01",
    eyebrow: "No machine can fake it",
    title: "Every loop passes through the hook by hand.",
    body: "Unlike machine-knitted fabrics, true crochet cannot be automated. Each stripe, puff stitch, and scalloped edge is formed one hand-pulled loop at a time—giving every piece its cushioned structure, tactile grain, and quiet warmth.",
    image: "/products/pouch-sunshine-daisy.png",
    imageAlt: "Hand-crocheted Sunshine Daisy Pouch",
    imageFirst: false,
  },
  {
    number: "02",
    eyebrow: "Everyday objects, softened",
    title: "Made to unfold, made to stay.",
    body: "We create small things meant to be reached for daily: zip pouches for your essentials, coasters that fold into blooming rose bouquets, and evil eye charms for your keys. Thoughtful utility dressed in soft yarn.",
    image: "/products/decor-rose-unfolded-pot.png",
    imageAlt: "Foldable Rose Coaster & Mustard Pot",
    imageFirst: true,
  },
  {
    number: "03",
    eyebrow: "Unhurried finishing",
    title: "Small batches, finished in stillness.",
    body: "From hand-beaded pearl rosettes and ribbon bows to festive Shubh Labh doorway hangings with golden bells, nothing leaves our studio rushed. When you carry or gift a Sanyam Arts piece, you hold the calm focus woven into it.",
    image: "/products/decor-shubh-labh.png",
    imageAlt: "Handcrafted Shubh Labh Crochet Hanging",
    imageFirst: false,
  },
];

export default function StoryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 pt-12 sm:pt-20 pb-20">
        {/* Opening Editorial Statement with Studio Video */}
        <header className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center pb-14 sm:pb-20 border-b border-[#1E1E1E]/14">
          <div className="md:col-span-7 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#575148]">
              The meaning behind the name
            </p>
            <h1 className="font-serif text-5xl sm:text-7xl text-[#1E1E1E] font-normal leading-[1.03] tracking-[-0.01em]">
              Sanyam means patience.
            </h1>
            <p className="font-serif italic text-xl sm:text-2xl text-[#575148] leading-relaxed">
              In a world built for speed, crochet refuses to be hurried.
            </p>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-[260px] sm:max-w-[280px] aspect-[478/850] overflow-hidden border border-[#1E1E1E]/15 shadow-[0_18px_40px_rgba(30,30,30,0.16)] bg-[#E9E4D8]">
              <video
                src="/brand/story-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Sanyam Arts handmade crochet studio video"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Tactile Asymmetric Chapters Floating Directly on Cotton Canvas */}
        <section className="py-12 sm:py-16 space-y-16 sm:space-y-24">
          {CHAPTERS.map((chapter) => (
            <article
              key={chapter.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
              <div
                className={`md:col-span-6 space-y-4 ${
                  chapter.imageFirst ? "md:order-2" : "md:order-1"
                }`}
              >
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#575148]">
                  <span className="tabular-nums text-[#1E1E1E]/70">
                    {chapter.number}
                  </span>
                  <span className="w-6 h-px bg-[#1E1E1E]/25" />
                  <span>{chapter.eyebrow}</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E1E] font-normal leading-[1.15]">
                  {chapter.title}
                </h2>

                <p className="text-sm sm:text-base text-[#575148] leading-relaxed">
                  {chapter.body}
                </p>
              </div>

              <div
                className={`md:col-span-6 flex items-center justify-center ${
                  chapter.imageFirst ? "md:order-1" : "md:order-2"
                }`}
              >
                <div className="w-full max-w-sm aspect-[16/11] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chapter.image}
                    alt={chapter.imageAlt}
                    className="w-full h-full object-contain drop-shadow-[0_16px_24px_rgba(30,30,30,0.18)] transition-transform duration-500 hover:-translate-y-1 hover:scale-[1.02]"
                  />
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Behind the Stitches — Studio Video */}
        <section className="border-t border-[#1E1E1E]/14 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="md:col-span-6 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#575148]">
              From the Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1E1E1E] font-normal leading-[1.15]">
              A closer look at the craft.
            </h2>
            <p className="text-sm sm:text-base text-[#575148] leading-relaxed">
              Every piece takes time, steady hands, and care—from the first slip
              knot to the final stitch.
            </p>
          </div>
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <div className="w-full max-w-xs sm:max-w-sm overflow-hidden border border-[#1E1E1E]/15 shadow-[0_18px_40px_rgba(30,30,30,0.16)] bg-[#E9E4D8]">
              <video
                src="/brand/story-video-2.mp4"
                controls
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Sanyam Arts behind the scenes crochet video"
                className="w-full h-auto max-h-[480px] object-contain block"
              />
            </div>
          </div>
        </section>

        {/* Quiet Closing Note & Actions */}
        <section className="border-t border-[#1E1E1E]/14 pt-12 sm:pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="space-y-2 max-w-md">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#575148]">
              Sanyam Arts Studio
            </p>
            <p className="font-serif text-2xl sm:text-3xl text-[#1E1E1E] font-normal leading-snug">
              Made slowly in small batches, stitch by stitch.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0">
            <Link
              href="/?view=shop"
              className="inline-flex items-center gap-2 bg-[#1E1E1E] text-[#F7F4EC] px-6 py-3 text-xs uppercase tracking-[0.16em] hover:bg-[#33312E] transition-colors"
            >
              Browse Products
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/custom"
              className="inline-flex items-center gap-2 border border-[#1E1E1E]/25 text-[#1E1E1E] px-6 py-3 text-xs uppercase tracking-[0.16em] hover:border-[#1E1E1E] transition-colors"
            >
              Request Custom Piece
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1E1E1E]/12 mt-auto">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#575148]">
          <p>© 2026 Sanyam Arts · Small hands Big Creativity</p>
          <div className="flex items-center gap-6 uppercase tracking-[0.14em] text-[#1E1E1E]/80">
            <Link href="/custom" className="hover:text-[#1E1E1E]">
              Custom
            </Link>
            <Link href="/story" className="hover:text-[#1E1E1E]">
              Our Story
            </Link>
            <Link href="/faq" className="hover:text-[#1E1E1E]">
              FAQ
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1E1E1E]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
