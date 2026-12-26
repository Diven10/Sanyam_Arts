"use client";

import React, { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Play,
  X,
} from "lucide-react";
import {
  products,
  formatINR,
  buildWhatsAppUrl,
  type ColorVariant,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductShowcaseHomeProps {
  activeCategory: "All" | ProductCategory;
  onResetCategory: () => void;
}

export function ProductShowcaseHome({
  activeCategory,
  onResetCategory,
}: ProductShowcaseHomeProps) {
  const { addItem } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({});
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getActiveVariant = (product: Product): ColorVariant | null => {
    const variants = product.colorVariants;
    if (!variants || variants.length === 0) return null;
    const chosenId = selectedVariants[product.id];
    return variants.find((v) => v.id === chosenId) ?? variants[0];
  };

  const getDisplayImage = (product: Product): string =>
    getActiveVariant(product)?.image ?? product.image;

  const resolveProductForOrder = (product: Product): Product => {
    const variant = getActiveVariant(product);
    if (!variant) return product;
    return {
      ...product,
      id: `${product.id}__${variant.id}`,
      name: `${product.name} (${variant.name})`,
      image: variant.image,
    };
  };

  const selectVariant = (
    product: Product,
    variantId: string,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    setSelectedVariants((prev) => ({ ...prev, [product.id]: variantId }));
  };

  const renderColorSwatches = (product: Product, showLabel = true) => {
    const variants = product.colorVariants;
    if (!variants || variants.length === 0) return null;
    const active = getActiveVariant(product);

    return (
      <div className="pt-2.5 flex items-center gap-2.5 flex-wrap">
        <div className="flex items-center gap-2">
          {variants.map((variant) => {
            const isSelected = active?.id === variant.id;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={(e) => selectVariant(product, variant.id, e)}
                aria-label={`Select ${variant.name} for ${product.name}`}
                aria-pressed={isSelected}
                title={variant.name}
                className={`w-4 h-4 rounded-full border border-[#1E1E1E]/20 transition-transform ${
                  isSelected
                    ? "ring-1 ring-[#1E1E1E] ring-offset-2 ring-offset-[#E9E4D8] scale-110"
                    : "hover:scale-110 opacity-80 hover:opacity-100"
                }`}
                style={{
                  background: variant.secondarySwatch
                    ? `linear-gradient(135deg, ${variant.swatch} 55%, ${variant.secondarySwatch} 55%)`
                    : variant.swatch,
                }}
              />
            );
          })}
        </div>
        {showLabel && active && (
          <span className="text-[11px] text-[#575148] tracking-wide">
            {active.name}
          </span>
        )}
      </div>
    );
  };

  const isVideoMedia = (src: string): boolean => /\.(mp4|webm)$/i.test(src);

  const getSlides = (product: Product): string[] =>
    product.images && product.images.length > 0 ? product.images : [product.image];

  const getSlideIndex = (product: Product): number => {
    const slides = getSlides(product);
    const idx = slideIndices[product.id] ?? 0;
    return ((idx % slides.length) + slides.length) % slides.length;
  };

  const stepSlide = (
    product: Product,
    delta: number,
    e?: React.MouseEvent
  ) => {
    if (e) e.stopPropagation();
    const len = getSlides(product).length;
    if (len <= 1) return;
    setSlideIndices((prev) => {
      const curr = prev[product.id] ?? 0;
      return { ...prev, [product.id]: (curr + delta + len) % len };
    });
  };

  const setSlide = (product: Product, index: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSlideIndices((prev) => ({ ...prev, [product.id]: index }));
  };

  const handleQuickAdd = (product: Product) => {
    const resolved = resolveProductForOrder(product);
    addItem(resolved);
    setAddedId(resolved.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Pure Product Showcase Directly on Cotton Canvas */}
      <main className="max-w-7xl mx-auto w-full px-5 sm:px-8 pt-8 sm:pt-12 pb-20">
        {/* Quiet Category Breadcrumb ONLY when a specific category filter is active */}
        {activeCategory !== "All" && (
          <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#575148]">
            <span>{activeCategory}</span>
            <button
              type="button"
              onClick={onResetCategory}
              className="inline-flex items-center gap-1 text-[#1E1E1E] hover:opacity-70 transition-opacity"
            >
              Show All
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        )}

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-12 sm:gap-x-10 sm:gap-y-16">
            {filteredProducts.map((product) => {
              const slides = getSlides(product);
              const activeIdx = getSlideIndex(product);
              const hasSlider = slides.length > 1;

              return (
                <div
                  key={product.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProduct(product);
                    }
                  }}
                  className="group text-left cursor-pointer focus:outline-none"
                >
                  {/* Transparent Cutout / Sliding Showcase Resting Directly on Cotton Canvas */}
                  <div className="relative aspect-[16/11] w-full flex items-center justify-center">
                    {product.video ? (
                      <>
                        <video
                          src={product.video}
                          poster={product.image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.16)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-1 right-1 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#1E1E1E]/75 text-[#F7F4EC]">
                          <Play className="w-2.5 h-2.5 fill-current" />
                          Video
                        </span>
                      </>
                    ) : hasSlider ? (
                      <>
                        <div className="w-full h-full overflow-hidden">
                          <div
                            className="flex w-full h-full transition-transform duration-500 ease-out"
                            style={{
                              transform: `translateX(-${activeIdx * 100}%)`,
                            }}
                          >
                            {slides.map((src, idx) => (
                              <div
                                key={src}
                                className="relative w-full h-full shrink-0 overflow-hidden flex items-center justify-center px-4"
                              >
                                {isVideoMedia(src) ? (
                                  <>
                                    <video
                                      src={src}
                                      poster={product.image}
                                      autoPlay
                                      muted
                                      loop
                                      playsInline
                                      preload="metadata"
                                      className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.16)]"
                                    />
                                    <span className="absolute top-1 right-4 inline-flex items-center gap-1 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#1E1E1E]/75 text-[#F7F4EC]">
                                      <Play className="w-2.5 h-2.5 fill-current" />
                                      Video
                                    </span>
                                  </>
                                ) : (
                                  /* eslint-disable-next-line @next/next/no-img-element */
                                  <img
                                    src={src}
                                    alt={`${product.name} view ${idx + 1}`}
                                    className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.16)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                                  />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Minimal Slide Controls */}
                        <button
                          type="button"
                          onClick={(e) => stepSlide(product, -1, e)}
                          aria-label={`Previous photo of ${product.name}`}
                          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center bg-[#F7F4EC]/80 border border-[#1E1E1E]/15 text-[#1E1E1E] opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-[#1E1E1E] hover:text-[#F7F4EC] transition-all"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => stepSlide(product, 1, e)}
                          aria-label={`Next photo of ${product.name}`}
                          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full flex items-center justify-center bg-[#F7F4EC]/80 border border-[#1E1E1E]/15 text-[#1E1E1E] opacity-85 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 hover:bg-[#1E1E1E] hover:text-[#F7F4EC] transition-all"
                        >
                          <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>

                        {/* Slide Indicator Dots */}
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
                          {slides.map((src, idx) => (
                            <button
                              key={src}
                              type="button"
                              onClick={(e) => setSlide(product, idx, e)}
                              aria-label={`Show ${product.name} photo ${idx + 1}`}
                              className={`h-1.5 rounded-full transition-all ${
                                idx === activeIdx
                                  ? "w-4 bg-[#1E1E1E]"
                                  : "w-1.5 bg-[#1E1E1E]/25 hover:bg-[#1E1E1E]/55"
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={getDisplayImage(product)}
                        alt={
                          getActiveVariant(product)
                            ? `${product.name} in ${getActiveVariant(product)!.name}`
                            : product.name
                        }
                        className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.16)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>

                  {/* Clean Title & Price */}
                  <div className="pt-4 flex items-baseline justify-between gap-3">
                    <h2 className="text-sm sm:text-base text-[#1E1E1E] group-hover:text-[#575148] transition-colors truncate">
                      {product.name}
                    </h2>
                    <span className="text-sm text-[#1E1E1E] font-medium tabular-nums shrink-0">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  {renderColorSwatches(product)}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#575148]">
              {activeCategory}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#1E1E1E] font-normal">
              New pieces arriving soon.
            </h1>
            <p className="text-sm text-[#575148] max-w-md mx-auto">
              We’re preparing photos of our handmade{" "}
              {activeCategory.toLowerCase()}. Reach out on WhatsApp for early
              previews or custom orders.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onResetCategory}
                className="bg-[#1E1E1E] text-[#F7F4EC] px-6 py-2.5 text-xs uppercase tracking-[0.16em] hover:bg-[#33312E] transition-colors"
              >
                View All Products
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hello Sanyam Arts! I'd love to see your ${activeCategory} collection.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#1E1E1E]/25 text-[#1E1E1E] px-6 py-2.5 text-xs uppercase tracking-[0.16em] hover:border-[#1E1E1E] transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                Message on WhatsApp
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Minimal Footer */}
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

      {/* Viewport-Portaled Product Quick-View Modal */}
      {selectedProduct &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="fixed inset-0 bg-[#1E1E1E]/35 backdrop-blur-[2px]"
              onClick={() => setSelectedProduct(null)}
            />
            <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F4EC] border border-[#1E1E1E]/15 shadow-[0_24px_60px_rgba(30,30,30,0.2)] grid grid-cols-1 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-20 p-1.5 bg-[#F7F4EC]/90 border border-[#1E1E1E]/15 text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#F7F4EC] transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="relative aspect-square sm:aspect-[4/3] flex items-center justify-center p-6 site-canvas-bg">
                {selectedProduct.video ? (
                  <video
                    src={selectedProduct.video}
                    poster={selectedProduct.image}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.18)]"
                  />
                ) : getSlides(selectedProduct).length > 1 ? (
                  <>
                    <div className="w-full h-full overflow-hidden">
                      <div
                        className="flex w-full h-full transition-transform duration-500 ease-out"
                        style={{
                          transform: `translateX(-${getSlideIndex(selectedProduct) * 100}%)`,
                        }}
                      >
                        {getSlides(selectedProduct).map((src, idx) => (
                          <div
                            key={src}
                            className="w-full h-full shrink-0 overflow-hidden flex items-center justify-center px-4"
                          >
                            {isVideoMedia(src) ? (
                              <video
                                src={src}
                                poster={selectedProduct.image}
                                controls
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.18)]"
                              />
                            ) : (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={src}
                                alt={`${selectedProduct.name} view ${idx + 1}`}
                                className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.18)]"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => stepSlide(selectedProduct, -1, e)}
                      aria-label={`Previous photo of ${selectedProduct.name}`}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-[#F7F4EC]/85 border border-[#1E1E1E]/15 text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#F7F4EC] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => stepSlide(selectedProduct, 1, e)}
                      aria-label={`Next photo of ${selectedProduct.name}`}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-[#F7F4EC]/85 border border-[#1E1E1E]/15 text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#F7F4EC] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>

                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
                      {getSlides(selectedProduct).map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={(e) => setSlide(selectedProduct, idx, e)}
                          aria-label={`Show ${selectedProduct.name} photo ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === getSlideIndex(selectedProduct)
                              ? "w-4 bg-[#1E1E1E]"
                              : "w-1.5 bg-[#1E1E1E]/25 hover:bg-[#1E1E1E]/55"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                ) : (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={getDisplayImage(selectedProduct)}
                    alt={
                      getActiveVariant(selectedProduct)
                        ? `${selectedProduct.name} in ${getActiveVariant(selectedProduct)!.name}`
                        : selectedProduct.name
                    }
                    className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(30,30,30,0.18)]"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#575148]">
                    {selectedProduct.category}
                  </p>
                  <h3 className="font-serif text-3xl text-[#1E1E1E] font-normal leading-tight">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-base text-[#1E1E1E] tabular-nums">
                    {formatINR(selectedProduct.price)}
                  </p>
                  {selectedProduct.colorVariants &&
                    selectedProduct.colorVariants.length > 0 && (
                      <div className="pt-1">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#575148] mb-0.5">
                          Colour
                        </p>
                        {renderColorSwatches(selectedProduct)}
                      </div>
                    )}
                  <p className="text-sm text-[#575148] leading-relaxed pt-1">
                    {selectedProduct.shortDescription}
                  </p>
                  <p className="text-xs text-[#575148] pt-2 border-t border-[#1E1E1E]/10 leading-relaxed">
                    {selectedProduct.details}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(selectedProduct)}
                    className="w-full bg-[#1E1E1E] text-[#F7F4EC] py-3 px-5 text-xs uppercase tracking-[0.16em] hover:bg-[#33312E] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    {addedId === resolveProductForOrder(selectedProduct).id ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Added to Bag
                      </>
                    ) : (
                      "Add to Bag"
                    )}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Sanyam Arts! I'm interested in the ${resolveProductForOrder(selectedProduct).name} (${formatINR(selectedProduct.price)}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full border border-[#1E1E1E]/20 text-[#1E1E1E] py-2.5 px-5 text-xs uppercase tracking-[0.16em] hover:border-[#1E1E1E] transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Order via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
