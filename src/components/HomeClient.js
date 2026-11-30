"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiCheck, FiSearch, FiStar } from "react-icons/fi";
import { HiOutlineBeaker, HiOutlineTruck, HiOutlineGlobe, HiOutlineShieldCheck } from "react-icons/hi";
import { BsHeadset, BsBoxSeam } from "react-icons/bs";
import { FaWhatsapp, FaTelegramPlane, FaBitcoin } from "react-icons/fa";
import gsap from "gsap";
import { LogoMark } from "@/components/Logo";
import { HomeProductCard } from "@/components/ProductCard";
import ProtectedImage from "@/components/ProtectedImage";
import { CATEGORIES, CATEGORY_ORDER } from "@/lib/categories";
import { SITE, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
};

const ticker = ["99.8% purity", "COA with every batch", "Ships within 72h", "50+ countries", "Plain packaging", "Bitcoin accepted", "Human support 24/7"];

export default function HomeClient({ products = [], siteSettings = {} }) {
  const settings = siteSettings || {};
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: "Premium pharmaceutical-grade etomidate products — powder, K-Pods vape & liquid solutions.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero announcement={settings.announcement} subtitle={settings.heroSubtitle} productCount={products.length} />
      <Ticker />
      <CategoryCards products={products} />
      <ProductShelf products={products} />
      <Process />
      <Testimonials />
      <PromiseSection />
    </>
  );
}

/* ─── Hero ─── */
function Hero({ announcement, subtitle, productCount }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const search = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  const stats = [
    ["99.8%", "minimum purity"],
    ["72h", "dispatch window"],
    [productCount > 0 ? `${productCount}` : "4", productCount > 0 ? "products in stock" : "product formats"],
    ["50+", "countries served"],
  ];

  return (
    <section className="relative overflow-hidden">
      <img src="/hero-bg.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/65 to-canvas/95" />
      <div className="absolute inset-x-0 top-0 h-[38rem] dot-grid fade-edges pointer-events-none" />
      <div className="absolute left-1/2 top-24 -translate-x-1/2 w-[46rem] h-[22rem] rounded-full bg-flame-2/20 blur-[120px] pointer-events-none" />

      <div className="shell relative pt-14 lg:pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.span variants={rise} initial="hidden" animate="visible" className="kicker">
            {announcement || "Pharma-grade etomidate"}
          </motion.span>
          <motion.h1 variants={rise} initial="hidden" animate="visible" custom={1} className="heading text-[2.7rem] sm:text-6xl lg:text-7xl mt-6">
            Verified etomidate, <span className="text-gradient">without the guesswork.</span>
          </motion.h1>
          <motion.p variants={rise} initial="hidden" animate="visible" custom={2} className="mt-6 text-lg text-mute max-w-2xl mx-auto leading-relaxed">
            {subtitle || "Powder, K-Pods and liquid — HPLC-tested, COA-documented and dispatched within 72 hours in plain, tracked packaging to 50+ countries."}
          </motion.p>

          <motion.form variants={rise} initial="hidden" animate="visible" custom={3} onSubmit={search} className="mt-9 mx-auto max-w-xl flex items-center gap-2 rounded-full bg-white border border-line shadow-soft p-1.5 pl-5 focus-within:border-flame transition-colors">
            <FiSearch className="w-4 h-4 text-mute shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search powder, K-Pods, liquid…"
              aria-label="Search products"
              className="flex-1 min-w-0 bg-transparent text-sm text-ink placeholder:text-mute/70 focus:outline-none"
            />
            <button type="submit" className="btn btn-primary btn-sm">Search</button>
          </motion.form>

          <motion.div variants={rise} initial="hidden" animate="visible" custom={4} className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-dark">Browse products <FiArrowRight className="w-4 h-4" /></Link>
            <Link href="/about" className="btn btn-outline">How we test</Link>
          </motion.div>
        </div>

        {/* Bento */}
        <div className="mt-14 grid gap-4 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="relative lg:col-span-2 lg:row-span-2 min-h-[20rem] rounded-[2rem] text-white overflow-hidden p-8 sm:p-10 flex flex-col justify-between"
          >
            <img src="/banner.jpg" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-ink/90 via-ink/60 to-flame-3/70" />
            <div className="relative">
              <p className="text-sm font-semibold text-white/80">Every parcel includes</p>
              <p className="heading text-4xl sm:text-5xl mt-3 max-w-sm">A certificate of analysis for your batch.</p>
            </div>
            <ul className="relative mt-8 flex flex-wrap gap-2">
              {["HPLC purity", "GC-MS screening", "NMR confirmation"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur px-3.5 py-1.5 text-sm font-semibold">
                  <FiCheck className="w-3.5 h-3.5" /> {t}
                </li>
              ))}
            </ul>
          </motion.div>

          {stats.map(([value, label], i) => (
            <motion.div key={label} variants={rise} initial="hidden" animate="visible" custom={5 + i} className="card p-7 flex flex-col justify-between min-h-[9.5rem]">
              <p className="heading text-4xl sm:text-5xl text-gradient w-fit">{value}</p>
              <p className="text-sm font-medium text-mute mt-4">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Ticker ─── */
function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="border-y border-line bg-white overflow-hidden">
      <div className="marquee-track py-4">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 text-sm font-semibold text-ink whitespace-nowrap">
            {t} <LogoMark className="h-4 w-auto" />
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHead({ kicker, title, text, action, center = false }) {
  return (
    <div className={`mb-12 flex flex-col gap-6 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className="max-w-2xl">
        <span className="kicker">{kicker}</span>
        <h2 className="heading text-4xl md:text-5xl mt-5">{title}</h2>
        {text && <p className="mt-4 text-mute leading-relaxed">{text}</p>}
      </div>
      {action}
    </div>
  );
}

/* ─── Categories ─── */
function CategoryCards({ products }) {
  const cats = CATEGORY_ORDER.map((c) => ({ key: c, ...CATEGORIES[c], count: products.filter((p) => p.category === c).length }));
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead
          kicker="Catalogue"
          title={<>Four formats, <span className="text-gradient">one standard.</span></>}
          action={<Link href="/shop" className="btn btn-outline btn-sm self-start md:self-auto">View all products <FiArrowUpRight className="w-4 h-4" /></Link>}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cats.map((c, i) => {
            const Icon = c.icon;
            const img = products.find((p) => p.category === c.key && p.image)?.image;
            return (
              <motion.div key={c.key} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} custom={i}>
                <Link href={`/shop?category=${encodeURIComponent(c.key)}`} className="group card card-hover relative block h-80 overflow-hidden image-container no-context-menu">
                  {img ? (
                    <ProtectedImage src={img} alt={c.label} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center bg-flame-soft text-flame dot-grid">
                      <Icon className="w-14 h-14" />
                    </span>
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                  <span className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/15 backdrop-blur text-white transition-all group-hover:bg-brand group-hover:rotate-45">
                    <FiArrowUpRight className="w-4 h-4" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="block text-xs font-semibold text-white/70">{c.count} {c.count === 1 ? "product" : "products"}</span>
                    <span className="block heading text-3xl text-white mt-1">{c.label}</span>
                    <span className="block text-sm text-white/75 mt-1.5 leading-relaxed line-clamp-2">{c.blurb}</span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Product shelf: pill tabs + grid ─── */
function ProductShelf({ products }) {
  const categories = CATEGORY_ORDER.filter((c) => products.some((p) => p.category === c));
  const [active, setActive] = useState(categories[0] || "vape");
  const gridRef = useRef(null);
  const list = products.filter((p) => p.category === active);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".product-card");
    gsap.killTweensOf(cards);
    gsap.fromTo(cards, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power3.out", clearProps: "transform" });
  }, [active, list.length]);

  if (products.length === 0) {
    return (
      <section className="py-20 bg-sand">
        <div className="shell text-center">
          <span className="kicker">Products</span>
          <h2 className="heading text-4xl md:text-5xl mt-5">Catalogue loading soon</h2>
          <p className="text-mute mt-4">Reach out on WhatsApp or Telegram for current availability.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 lg:py-24 bg-sand">
      <div className="shell">
        <SectionHead center kicker="Shop" title={<>Pick a <span className="text-gradient">format.</span></>} text={CATEGORIES[active]?.blurb} />

        <ul className="flex justify-start sm:justify-center gap-2 overflow-x-auto scroll-hide -mx-5 px-5 sm:mx-0 sm:px-0 mb-10">
          {categories.map((c) => {
            const Icon = CATEGORIES[c].icon;
            const img = products.find((p) => p.category === c && p.image)?.image;
            const on = active === c;
            return (
              <li key={c} className="shrink-0">
                <button
                  onClick={() => setActive(c)}
                  aria-pressed={on}
                  className={`flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-5 text-sm font-bold border transition-all ${
                    on ? "bg-ink border-ink text-white" : "bg-white border-line text-mute hover:text-ink hover:border-ink/30"
                  }`}
                >
                  {img ? (
                    <span className={`w-8 h-8 rounded-full overflow-hidden shrink-0 image-container no-context-menu ${on ? "ring-2 ring-white/40" : "ring-1 ring-line"}`}>
                      <ProtectedImage src={img} alt="" className="w-full h-full object-cover" />
                    </span>
                  ) : (
                    <Icon className="w-3.5 h-3.5 ml-3" />
                  )}
                  {CATEGORIES[c].short}
                  <span className={`text-xs font-semibold ${on ? "text-white/60" : "text-mute/70"}`}>{products.filter((p) => p.category === c).length}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => <HomeProductCard key={p._id || p.slug} product={p} />)}
        </div>

        <div className="mt-10 text-center">
          <Link href={`/shop?category=${encodeURIComponent(active)}`} className="btn btn-dark">See everything in {CATEGORIES[active]?.short} <FiArrowRight className="w-4 h-4" /></Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Process ─── */
function Process() {
  const steps = [
    { icon: HiOutlineBeaker, title: "Choose the format", text: "Pick powder, K-Pods, liquid or flavoured pods and select your quantity." },
    { icon: FaWhatsapp, title: "Send the order", text: "One tap opens WhatsApp or Telegram with your order pre-filled." },
    { icon: FaBitcoin, title: "Pay in Bitcoin", text: "We confirm stock and share the wallet address in the same chat." },
    { icon: HiOutlineTruck, title: "Tracked delivery", text: "Plain packaging dispatched within 72h, tracking number shared." },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="shell">
        <SectionHead center kicker="How it works" title={<>From message to <span className="text-gradient">mailbox.</span></>} />
        <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-line" aria-hidden="true" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li key={s.title} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="relative text-center">
                <span className="relative mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-white border border-line shadow-soft text-flame">
                  <Icon className="w-6 h-6" />
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 flex items-center justify-center rounded-full bg-brand text-white text-xs font-bold">{i + 1}</span>
                </span>
                <h3 className="font-display font-bold text-xl text-ink mt-6">{s.title}</h3>
                <p className="text-sm text-mute mt-2 leading-relaxed max-w-[16rem] mx-auto">{s.text}</p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const reviews = [
    { name: "Dr. Elena Kowalski", role: "Pharmacology dept.", text: "Five years of consistent quality. Their powder has become the gold standard for our department. Documentation is always thorough." },
    { name: "Prof. James Morrison", role: "Clinical research", text: "The K-Pod range is a breakthrough for compliance studies. Precise dosing, no degradation, and shipping is genuinely discreet." },
    { name: "Dr. Amara Okafor", role: "University lab, Lagos", text: "International shipping used to be a nightmare. Customs paperwork is handled perfectly. Products arrive intact, every single time." },
    { name: "Dr. Lars Jensen", role: "Private research facility", text: `Their liquid solutions saved our timeline. Other suppliers had months of backlog. ${SITE.name} delivered in 72 hours.` },
    { name: "Prof. Maria Santos", role: "Ethics board liaison", text: "The HPLC certificates are accepted by our board without question. That level of transparency is rare in this industry." },
  ];
  return (
    <section className="py-20 lg:py-24 bg-sand">
      <div className="shell">
        <SectionHead
          kicker="Field notes"
          title={<>What labs <span className="text-gradient">say.</span></>}
          action={
            <div className="flex items-center gap-1 text-flame-2 self-start md:self-auto">
              {[1, 2, 3, 4, 5].map((s) => <FiStar key={s} className="w-5 h-5 fill-flame-2" />)}
              <span className="ml-3 text-sm font-medium text-mute">5.0 average &middot; 128 reviews</span>
            </div>
          }
        />
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
          {reviews.map((r, i) => (
            <motion.figure key={r.name} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="card p-7 break-inside-avoid">
              <div className="flex gap-0.5 text-flame-2">
                {[1, 2, 3, 4, 5].map((s) => <FiStar key={s} className="w-4 h-4 fill-flame-2" />)}
              </div>
              <blockquote className="mt-4 text-ink/90 leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="w-11 h-11 flex items-center justify-center rounded-full bg-brand text-white font-display font-bold">
                  {r.name.split(" ").pop().charAt(0)}
                </span>
                <span>
                  <span className="block font-bold text-sm text-ink">{r.name}</span>
                  <span className="block text-xs text-mute">{r.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Promise ─── */
function PromiseSection() {
  const points = [
    { icon: HiOutlineShieldCheck, title: "Triple-verified", text: "HPLC, GC-MS and NMR on every lot. Certificates travel with the parcel." },
    { icon: BsBoxSeam, title: "Zero-trace packaging", text: "Vacuum-sealed, tamper-evident, unmarked. No logos, no labels." },
    { icon: HiOutlineGlobe, title: "50+ countries", text: "Customs-compliant paperwork and tracked routes on every continent." },
    { icon: BsHeadset, title: "People, not bots", text: "Chemists and logistics staff reply on WhatsApp and Telegram." },
  ];
  return (
    <section className="py-20 lg:py-24">
      <div className="shell grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span className="kicker">Our promise</span>
          <h2 className="heading text-4xl md:text-6xl mt-5">
            Transparency is the <span className="text-gradient">product.</span>
          </h2>
          <p className="mt-6 text-lg text-mute leading-relaxed max-w-lg">
            Since 2019 we have served more than 2,000 research facilities. The compound is only half the job — the paperwork, packaging and people are the rest.
          </p>
          <ul className="mt-8 space-y-3">
            {["Certificate of analysis in every parcel", "Batch numbers traceable on request", "Re-test or replacement if spec is not met"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm font-medium text-ink">
                <span className="w-6 h-6 flex items-center justify-center rounded-full bg-brand text-white shrink-0"><FiCheck className="w-3.5 h-3.5" /></span> {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={WHATSAPP_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><FaWhatsapp className="w-4 h-4" /> Talk to us</a>
            <a href={TELEGRAM_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><FaTelegramPlane className="w-4 h-4" /> Telegram</a>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {points.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={p.title} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className={`card card-hover p-7 ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
                <span className="w-12 h-12 flex items-center justify-center rounded-2xl bg-flame-soft text-flame"><Icon className="w-6 h-6" /></span>
                <h3 className="font-display font-bold text-xl text-ink mt-5">{p.title}</h3>
                <p className="text-sm text-mute mt-2 leading-relaxed">{p.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
