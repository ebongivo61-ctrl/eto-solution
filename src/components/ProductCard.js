"use client";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ProtectedImage from "@/components/ProtectedImage";
import { categoryIcon, categoryLabel, priceRange } from "@/lib/categories";

function Media({ product, className, iconSize = "w-12 h-12" }) {
  const Icon = categoryIcon(product.category);
  return (
    <div className={`relative overflow-hidden rounded-[1.25rem] bg-sand image-container no-context-menu ${className}`}>
      {product.image ? (
        <ProtectedImage src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center dot-grid"><Icon className={`${iconSize} text-flame/50`} /></div>
      )}
    </div>
  );
}

function Stock({ inStock }) {
  return (
    <span className={`chip ${inStock ? "chip-in" : "chip-out"}`}>
      {inStock && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {inStock ? "In stock" : "Sold out"}
    </span>
  );
}

/* Grid tile */
export function ProductTile({ product }) {
  const { from, to } = priceRange(product);
  return (
    <Link href={`/shop/${product.slug}`} className="product-card group card card-hover flex flex-col p-2.5">
      <div className="relative">
        <Media product={product} className="aspect-[4/3]" iconSize="w-14 h-14" />
        <span className="absolute top-3 left-3"><Stock inStock={product.inStock} /></span>
      </div>
      <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
        <p className="text-xs font-semibold text-flame">{categoryLabel(product.category)}</p>
        <h3 className="font-display font-bold text-xl leading-tight mt-1 text-ink line-clamp-1">{product.name}</h3>
        <p className="text-sm text-mute mt-2 line-clamp-2 leading-relaxed">{product.shortDescription || product.description}</p>
        <div className="mt-auto pt-5 flex items-center justify-between">
          <p className="text-ink">
            {to !== from && <span className="text-xs text-mute mr-1">from</span>}
            <span className="font-display font-bold text-2xl">€{from.toFixed(2)}</span>
          </p>
          <span className="w-10 h-10 flex items-center justify-center rounded-full bg-ink text-white transition-all group-hover:bg-brand group-hover:rotate-45">
            <FiArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* List row */
export default function ProductCard({ product }) {
  const { from } = priceRange(product);
  return (
    <Link href={`/shop/${product.slug}`} className="product-card group card card-hover grid grid-cols-[104px_1fr] sm:grid-cols-[168px_1fr_auto] gap-4 sm:gap-6 items-center p-2.5 pr-5">
      <Media product={product} className="aspect-square sm:aspect-[4/3]" iconSize="w-9 h-9" />
      <div className="min-w-0 py-1">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold text-flame">{categoryLabel(product.category)}</p>
          <Stock inStock={product.inStock} />
        </div>
        <h3 className="font-display font-bold text-xl mt-1.5 text-ink truncate">{product.name}</h3>
        <p className="text-sm text-mute mt-1 line-clamp-2">{product.shortDescription}</p>
        {product.sizes?.length > 0 && (
          <ul className="mt-2.5 hidden sm:flex flex-wrap gap-1.5">
            {product.sizes.slice(0, 4).map((s) => (
              <li key={s.label} className="rounded-full bg-sand px-2.5 py-1 text-xs text-mute">{s.label} · €{s.price?.toFixed(2)}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="col-span-2 sm:col-span-1 flex sm:flex-col items-center sm:items-end justify-between gap-3 pl-2 sm:pl-0 pb-2 sm:pb-0">
        <p className="font-display font-bold text-2xl text-ink">€{from.toFixed(2)}</p>
        <span className="btn btn-dark btn-sm group-hover:bg-flame">View <FiArrowUpRight className="w-3.5 h-3.5" /></span>
      </div>
    </Link>
  );
}
