"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT_CATEGORIES, type ProductCategory } from "@/data/products";

interface SiteNavbarProps {
  /** Controlled docking state used on `/` during the intro animation */
  isDocked?: boolean;
  /** Target element ref where the intro video logo docks */
  navLogoRef?: React.RefObject<HTMLDivElement | null>;
  /** Optional direct category callback when already on `/` */
  onSelectCategory?: (category: "All" | ProductCategory) => void;
  activeCategory?: "All" | ProductCategory;
}

export function SiteNavbar({
  isDocked = true,
  navLogoRef,
  onSelectCategory,
  activeCategory = "All",
}: SiteNavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, isHydrated, openCart } = useCart();

  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shopMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        shopMenuRef.current &&
        !shopMenuRef.current.contains(e.target as Node)
      ) {
        setShopMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleCategoryPick = (category: "All" | ProductCategory) => {
    setShopMenuOpen(false);
    setMobileMenuOpen(false);
    if (pathname === "/" && onSelectCategory) {
      onSelectCategory(category);
    } else {
      const qs =
        category === "All"
          ? "/?view=shop"
          : `/?category=${encodeURIComponent(category)}`;
      router.push(qs);
    }
  };

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-700 ${
        isDocked
          ? "site-canvas-bg border-b border-[#1E1E1E]/12"
          : "border-b border-transparent pointer-events-none"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[70px] sm:h-[88px] flex items-center justify-between">
        {/* Left: Mobile Menu Toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`md:hidden p-1.5 -ml-1.5 text-[#1E1E1E] transition-opacity duration-500 ${
              isDocked ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>

          <Link
            href="/"
            aria-label="Sanyam Arts — Small hands Big Creativity"
            onClick={() => {
              setMobileMenuOpen(false);
              setShopMenuOpen(false);
              if (pathname === "/" && onSelectCategory) {
                onSelectCategory("All");
              }
            }}
            className="flex flex-col items-start shrink-0"
          >
            <div
              ref={navLogoRef}
              className={`h-9 sm:h-11 w-[72px] sm:w-[86px] flex items-center transition-opacity duration-200 ${
                isDocked ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/sanyam-arts-logo.png"
                alt="Sanyam Arts"
                className="w-full h-full object-contain"
              />
            </div>
            <span
              className={`font-serif italic text-[9px] sm:text-[10px] leading-none tracking-[0.05em] text-[#575148] whitespace-nowrap mt-0.5 transition-opacity duration-700 ${
                isDocked ? "opacity-100" : "opacity-0"
              }`}
            >
              Small hands Big Creativity
            </span>
          </Link>
        </div>

        {/* Center: 4 Value-Driven Links (Shop with category dropdown, Custom, Our Story, FAQ) */}
        <nav
          aria-label="Primary"
          className={`hidden md:flex items-center gap-10 text-sm tracking-wide transition-all duration-700 ${
            isDocked
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
        >
          {/* Shop Dropdown holding all categories */}
          <div
            ref={shopMenuRef}
            className="relative"
            onMouseEnter={() => setShopMenuOpen(true)}
            onMouseLeave={() => setShopMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopMenuOpen((prev) => !prev)}
              aria-expanded={shopMenuOpen}
              className={`inline-flex items-center gap-1 py-1 border-b transition-colors ${
                pathname === "/"
                  ? "text-[#1E1E1E] border-[#1E1E1E]"
                  : "text-[#1E1E1E]/75 border-transparent hover:text-[#1E1E1E]"
              }`}
            >
              <span>Shop</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  shopMenuOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>

            {shopMenuOpen && isDocked && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-40">
                <div className="w-44 bg-[#F7F4EC] border border-[#1E1E1E]/15 shadow-[0_14px_34px_rgba(30,30,30,0.12)] py-2">
                  {PRODUCT_CATEGORIES.map((category) => {
                    const isCatActive =
                      pathname === "/" && activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategoryPick(category)}
                        className={`w-full text-left px-4 py-2 text-xs tracking-wide transition-colors ${
                          isCatActive
                            ? "text-[#1E1E1E] font-medium bg-[#EBE5D7]/60"
                            : "text-[#575148] hover:text-[#1E1E1E] hover:bg-[#EBE5D7]/40"
                        }`}
                      >
                        {category === "All" ? "All Products" : category}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/custom"
            className={`py-1 border-b transition-colors ${
              pathname === "/custom"
                ? "text-[#1E1E1E] border-[#1E1E1E]"
                : "text-[#1E1E1E]/75 border-transparent hover:text-[#1E1E1E]"
            }`}
          >
            Custom
          </Link>

          <Link
            href="/story"
            className={`py-1 border-b transition-colors ${
              pathname === "/story"
                ? "text-[#1E1E1E] border-[#1E1E1E]"
                : "text-[#1E1E1E]/75 border-transparent hover:text-[#1E1E1E]"
            }`}
          >
            Our Story
          </Link>

          <Link
            href="/faq"
            className={`py-1 border-b transition-colors ${
              pathname === "/faq"
                ? "text-[#1E1E1E] border-[#1E1E1E]"
                : "text-[#1E1E1E]/75 border-transparent hover:text-[#1E1E1E]"
            }`}
          >
            FAQ
          </Link>
        </nav>

        {/* Right: Quiet Editorial Bag Trigger */}
        <div
          className={`min-w-[72px] sm:min-w-[86px] flex justify-end transition-all duration-700 ${
            isDocked
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-1 pointer-events-none"
          }`}
        >
          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag (${isHydrated ? totalItems : 0})`}
            className="text-sm tracking-wide text-[#1E1E1E]/85 hover:text-[#1E1E1E] transition-colors py-1 tabular-nums"
          >
            Bag ({isHydrated ? totalItems : 0})
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isDocked && mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1E1E1E]/12 site-canvas-bg">
          <nav aria-label="Mobile" className="px-5 py-5 space-y-4">
            <div className="space-y-2 pb-3 border-b border-[#1E1E1E]/10">
              <p className="text-xs uppercase tracking-[0.16em] text-[#575148]">
                Shop
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {PRODUCT_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryPick(category)}
                    className={`text-left text-sm py-1 ${
                      pathname === "/" && activeCategory === category
                        ? "text-[#1E1E1E] font-medium"
                        : "text-[#575148]"
                    }`}
                  >
                    {category === "All" ? "All Products" : category}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 text-base">
              <Link
                href="/custom"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#1E1E1E]"
              >
                Custom
              </Link>
              <Link
                href="/story"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#1E1E1E]"
              >
                Our Story
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#1E1E1E]"
              >
                FAQ
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
