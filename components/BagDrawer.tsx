"use client";

import React from "react";
import { X, Trash2, MessageCircle, Minus, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/data/products";

export function BagDrawer() {
  const { items, isOpen, totalItems, subtotal, closeCart, removeItem, updateQuantity } =
    useCart();

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[#1E1E1E]/30"
        onClick={closeCart}
      />
      <aside className="relative z-10 w-full max-w-sm bg-[#F7F4EC] border-l border-[#1E1E1E]/15 h-full flex flex-col p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#1E1E1E]/12">
          <h2 className="font-serif text-2xl text-[#1E1E1E]">
            Your Bag ({totalItems})
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="p-1 text-[#575148] hover:text-[#1E1E1E]"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6">
          {items.length === 0 ? (
            <p className="font-serif italic text-lg text-[#575148] text-center py-12">
              Your bag is quietly empty.
            </p>
          ) : (
            <ul className="divide-y divide-[#1E1E1E]/12">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="py-4 first:pt-0 flex items-center gap-3.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-12 object-contain shrink-0 drop-shadow-[0_4px_8px_rgba(30,30,30,0.12)]"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-sm text-[#1E1E1E] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#575148] tabular-nums">
                      {formatINR(product.price * quantity)}
                    </p>
                    <div className="inline-flex items-center border border-[#1E1E1E]/15 mt-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-1 text-[#575148] hover:text-[#1E1E1E]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-1 text-[#575148] hover:text-[#1E1E1E]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`Remove ${product.name}`}
                    className="p-1 text-[#575148] hover:text-[#1E1E1E]"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-4 border-t border-[#1E1E1E]/12 space-y-3">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-[#575148]">Subtotal</span>
              <span className="font-medium text-[#1E1E1E] tabular-nums">
                {formatINR(subtotal)}
              </span>
            </div>
            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Hello Sanyam Arts! I'd like to order:\n\n${items
                  .map(
                    (i) =>
                      `• ${i.product.name} × ${i.quantity} — ${formatINR(
                        i.product.price * i.quantity
                      )}`
                  )
                  .join("\n")}\n\nTotal: ${formatINR(subtotal)}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#1E1E1E] text-[#F7F4EC] py-3 px-5 text-xs uppercase tracking-[0.16em] hover:bg-[#33312E] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
              Order via WhatsApp
            </a>
          </div>
        )}
      </aside>
    </div>
  );
}
