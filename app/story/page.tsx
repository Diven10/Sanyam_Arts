import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteNavbar } from "@/components/SiteNavbar";

export const metadata: Metadata = {
  title: "Our Story — Sanyam Arts",
  description:
    "Handmade crochet pouches, home decor, coin bags, and keychains crafted stitch by stitch at Sanyam Arts.",
};

export default function StoryPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-5 sm:px-8 py-14 sm:py-24 space-y-10">
        <div className="space-y-5">
          <h1 className="font-serif text-4xl sm:text-6xl text-[#1E1E1E] font-normal leading-[1.08]">
            Made slowly, one stitch at a time.
          </h1>
          <p className="text-base sm:text-lg text-[#575148] leading-relaxed max-w-2xl">
            Sanyam Arts is a small handmade crochet studio creating everyday
            pouches, coin bags, keychains, and home decor pieces. Every stripe,
            flower applique, pearl accent, and bow is looped completely by hand.
          </p>
          <p className="text-sm sm:text-base text-[#575148] leading-relaxed max-w-2xl">
            Unlike machine-knitted fabrics, real crochet cannot be automated—every
            single loop passes through the hook by hand, giving each piece its
            cushioned texture, character, and warmth.
          </p>
        </div>

        <div className="border-t border-[#1E1E1E]/14 pt-8 flex flex-wrap gap-4">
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
      </main>
    </div>
  );
}
