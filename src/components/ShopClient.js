"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FiChevronRight, FiSearch, FiX, FiGrid, FiList, FiArrowRight } from "react-icons/fi";
import gsap from "gsap";
import ProductCard, { ProductTile } from "@/components/ProductCard";
import { CATEGORIES, CATEGORY_ORDER, priceRange } from "@/lib/categories";

export default function ShopClient({ products }) {
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState(() => searchParams?.get("category") || "all");
  const [query, setQuery] = useState(searchParams?.get("q") || "");
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  const [stockOnly, setStockOnly] = useState(false);
  const gridRef = useRef(null);

  const categories = CATEGORY_ORDER.filter((c) => products.some((p) => p.category === c));

  const visible = useMemo(() => {
    let list = products.filter((p) => (filter === "all" || p.category === filter));
    if (stockOnly) list = list.filter((p) => p.inStock);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || (p.shortDescription || "").toLowerCase().includes(q));
    }
    const price = (p) => priceRange(p).from;
    if (sort === "low") list = [...list].sort((a, b) => price(a) - price(b));
    if (sort === "high") list = [...list].sort((a, b) => price(b) - price(a));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, filter, query, sort, stockOnly]);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".product-card");
    gsap.killTweensOf(cards);
    gsap.fromTo(cards, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power3.out", clearProps: "transform" });
  }, [visible, view]);

  const active = filter !== "all" ? CATEGORIES[filter] : null;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 dot-grid fade-edges pointer-events-none" />
        <div className="shell relative pt-12 pb-10 text-center">
          <nav className="flex items-center justify-center gap-1.5 text-xs font-medium text-mute mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">Home</Link>
            <FiChevronRight className="w-3 h-3" />
            <span className={active ? "" : "text-ink"}>Shop</span>
            {active && (<><FiChevronRight className="w-3 h-3" /><span className="text-flame">{active.label}</span></>)}
          </nav>
          <span className="kicker">{active ? "Category" : "Full catalogue"}</span>
          <h1 className="heading text-5xl md:text-6xl mt-5">{active ? active.label : <>All <span className="text-gradient">products.</span></>}</h1>
          <p className="mt-4 text-mute max-w-xl mx-auto">{active ? active.blurb : "Lab-tested, COA-certified etomidate in every format. Dispatched within 72h in plain packaging."}</p>

          <div className="relative mt-8 mx-auto max-w-xl">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products…" aria-label="Search products" className="field !rounded-full !pl-12 !pr-12 !py-4 shadow-soft" />
            {query && <button onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-4 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full text-mute hover:bg-sand hover:text-ink"><FiX /></button>}
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="sticky top-[5.25rem] z-30 px-3 sm:px-5">
        <div className="mx-auto max-w-[76rem] card !rounded-[1.5rem] p-2 flex flex-col lg:flex-row lg:items-center gap-2">
          <ul className="flex gap-1.5 overflow-x-auto scroll-hide flex-1">
            <FilterPill on={filter === "all"} onClick={() => setFilter("all")} label="Everything" count={products.length} />
            {categories.map((c) => {
              const Icon = CATEGORIES[c].icon;
              return <FilterPill key={c} on={filter === c} onClick={() => setFilter(c)} label={CATEGORIES[c].short} count={products.filter((p) => p.category === c).length} icon={<Icon className="w-3.5 h-3.5" />} />;
            })}
          </ul>

          <div className="flex items-center gap-2 px-1 lg:px-0">
            <label className="flex items-center gap-2 cursor-pointer select-none text-sm font-medium text-mute whitespace-nowrap">
              <input type="checkbox" checked={stockOnly} onChange={(e) => setStockOnly(e.target.checked)} className="sr-only peer" />
              <span className="w-10 h-6 flex items-center rounded-full px-1 bg-line transition-colors peer-checked:bg-flame peer-focus-visible:outline-2 peer-focus-visible:outline-flame">
                <span className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${stockOnly ? "translate-x-4" : ""}`} />
              </span>
              In stock
            </label>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products" className="ml-auto lg:ml-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink cursor-pointer focus:outline-none focus:border-flame">
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
            <div className="flex items-center rounded-full border border-line p-0.5">
              <button onClick={() => setView("grid")} className={`p-2 rounded-full ${view === "grid" ? "bg-ink text-white" : "text-mute hover:text-ink"}`} aria-label="Grid view" aria-pressed={view === "grid"}><FiGrid className="w-4 h-4" /></button>
              <button onClick={() => setView("list")} className={`p-2 rounded-full ${view === "list" ? "bg-ink text-white" : "text-mute hover:text-ink"}`} aria-label="List view" aria-pressed={view === "list"}><FiList className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="shell py-10">
        <p className="mb-6 text-sm text-mute"><span className="text-ink font-bold">{visible.length}</span> {visible.length === 1 ? "product" : "products"}</p>

        <div ref={gridRef}>
          {visible.length === 0 ? (
            <div className="card p-14 text-center">
              <p className="heading text-3xl">Nothing matches.</p>
              <p className="text-mute mt-2 text-sm">Try a different category or clear your search.</p>
              <button onClick={() => { setFilter("all"); setQuery(""); setStockOnly(false); }} className="btn btn-outline btn-sm mt-6">Reset filters</button>
            </div>
          ) : view === "grid" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visible.map((p) => <ProductTile key={p._id} product={p} />)}
            </div>
          ) : (
            <div className="space-y-4">
              {visible.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>

        <div className="mt-14 rounded-[2rem] bg-sand border border-line p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-2xl text-ink">Ordering for a facility?</p>
            <p className="text-sm text-mute mt-1.5 max-w-md">Message us for wholesale tiers and consolidated shipping.</p>
          </div>
          <Link href="/contact" className="btn btn-dark self-start sm:self-auto">Request a quote <FiArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </div>
  );
}

function FilterPill({ on, onClick, label, count, icon }) {
  return (
    <li className="shrink-0">
      <button onClick={onClick} aria-pressed={on} className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold transition-colors ${on ? "bg-brand text-white" : "text-mute hover:bg-sand hover:text-ink"}`}>
        {icon}
        {label}
        <span className={`text-xs font-semibold ${on ? "text-white/75" : "opacity-60"}`}>{count}</span>
      </button>
    </li>
  );
}
