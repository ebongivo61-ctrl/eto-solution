"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaBitcoin, FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { FiCheck, FiChevronRight, FiArrowRight, FiStar, FiTruck, FiShield, FiFileText } from "react-icons/fi";
import ProtectedImage from "@/components/ProtectedImage";
import { categoryIcon, categoryLabel } from "@/lib/categories";

const assurances = [
  { icon: FiFileText, title: "COA included", text: "Certificate for your batch" },
  { icon: FiShield, title: "≥ 99.8% purity", text: "HPLC verified" },
  { icon: FiTruck, title: "Ships in 72h", text: "Plain, tracked parcel" },
];

export default function ProductDetailClient({ product }) {
  const [selected, setSelected] = useState(0);
  const Icon = categoryIcon(product.category);
  const price = product.sizes?.[selected]?.price || product.price || 0;
  const label = product.sizes?.[selected]?.label || "";
  const orderHref = `/order/${product.slug}${label ? `?size=${encodeURIComponent(label)}` : ""}`;

  return (
    <div className="shell py-8 lg:py-10">
      <nav className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-mute mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link>
        <FiChevronRight className="w-3 h-3" />
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <FiChevronRight className="w-3 h-3" />
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-ink">{categoryLabel(product.category)}</Link>
        <FiChevronRight className="w-3 h-3" />
        <span className="text-flame truncate">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Media */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="lg:sticky lg:top-28">
          <div className="card p-3">
            <div className="relative overflow-hidden rounded-[1.25rem] aspect-square sm:aspect-[4/3] lg:aspect-square bg-sand image-container no-context-menu">
              {product.image ? (
                <ProtectedImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0 dot-grid flex items-center justify-center"><Icon className="w-24 h-24 text-flame/50" /></div>
              )}
              <span className={`absolute top-4 left-4 chip ${product.inStock ? "chip-in" : "chip-out"}`}>
                {product.inStock && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
                {product.inStock ? "In stock" : "Sold out"}
              </span>
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-3">
            {assurances.map(({ icon: I, title, text }) => (
              <li key={title} className="rounded-2xl bg-sand p-4 text-center">
                <I className="w-5 h-5 text-flame mx-auto" />
                <p className="mt-2 text-xs sm:text-sm font-bold text-ink">{title}</p>
                <p className="hidden sm:block text-xs text-mute mt-0.5">{text}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Buy box */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="kicker">{categoryLabel(product.category)}</span>
            <span className="flex items-center gap-1 text-flame-2">
              {[1, 2, 3, 4, 5].map((s) => <FiStar key={s} className="w-4 h-4 fill-flame-2" />)}
              <span className="text-xs font-medium text-mute ml-1">5.0 · 128 reviews</span>
            </span>
          </div>
          <h1 className="heading text-4xl md:text-5xl mt-4">{product.name}</h1>
          <p className="mt-5 text-mute leading-relaxed whitespace-pre-line">{product.description}</p>

          {product.sizes?.length > 0 && (
            <fieldset className="mt-8">
              <legend className="flex w-full items-center justify-between mb-3">
                <span className="text-sm font-bold text-ink">Choose quantity</span>
                <span className="text-xs text-mute">{product.sizes.length} options</span>
              </legend>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {product.sizes.map((s, i) => {
                  const on = selected === i;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSelected(i)}
                      aria-pressed={on}
                      className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3.5 text-left transition-all ${on ? "border-flame bg-flame-soft" : "border-line bg-white hover:border-ink/25"}`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={`w-5 h-5 shrink-0 flex items-center justify-center rounded-full border-2 ${on ? "border-flame bg-flame text-white" : "border-line"}`}>
                          {on && <FiCheck className="w-3 h-3" />}
                        </span>
                        <span className="font-bold text-ink truncate">{s.label}</span>
                      </span>
                      <span className={`font-display font-bold ${on ? "text-flame" : "text-mute"}`}>€{s.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="mt-8 rounded-[1.75rem] bg-ink text-white p-6 sm:p-7">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-white/60">Total{label ? ` · ${label}` : ""}</p>
                <p className="heading text-5xl mt-1">€{price.toFixed(2)}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold"><FaBitcoin className="w-4 h-4 text-[#f7931a]" /> Bitcoin</span>
            </div>
            <Link href={orderHref} className={`btn btn-primary w-full mt-6 !py-4 ${!product.inStock ? "pointer-events-none opacity-40" : ""}`} aria-disabled={!product.inStock}>
              {product.inStock ? <>Order now <FiArrowRight className="w-4 h-4" /></> : "Currently unavailable"}
            </Link>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-white/60">
              <span className="flex items-center gap-1.5"><FaWhatsapp className="text-[#25d366]" /> WhatsApp</span>
              <span className="w-px h-3 bg-white/20" />
              <span className="flex items-center gap-1.5"><FaTelegramPlane className="text-[#2aa3e0]" /> Telegram</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-mute text-center">You&apos;ll confirm details on the next step — nothing is charged here.</p>

          {product.specifications?.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display font-bold text-2xl text-ink">Specifications</h2>
              <ul className="mt-4 card divide-y divide-line overflow-hidden">
                {product.specifications.map((s) => (
                  <li key={s} className="px-5 py-3.5 flex items-start gap-3 text-sm text-ink/90">
                    <span className="mt-0.5 w-5 h-5 flex items-center justify-center rounded-full bg-flame-soft text-flame shrink-0"><FiCheck className="w-3 h-3" /></span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
