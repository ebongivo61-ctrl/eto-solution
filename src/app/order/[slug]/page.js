"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FaWhatsapp, FaTelegramPlane, FaBitcoin } from "react-icons/fa";
import { FiUser, FiMapPin, FiMessageSquare, FiAtSign, FiMail, FiChevronRight, FiLoader, FiArrowLeft, FiPackage, FiShield, FiTruck } from "react-icons/fi";
import ProtectedImage from "@/components/ProtectedImage";
import { categoryIcon, categoryLabel } from "@/lib/categories";
import { SITE, TELEGRAM_URL, whatsappOrderUrl } from "@/lib/site";

export default function OrderPage() {
  const { slug } = useParams();
  const searchParams = useSearchParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(0);
  const [channel, setChannel] = useState(null); // "whatsapp" | "telegram"
  const [form, setForm] = useState({ name: "", email: "", telegramUser: "", address: "", message: "" });

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        const found = data.products?.find((p) => p.slug === slug);
        setProduct(found || null);
        // If size was passed via query param
        const sizeParam = searchParams.get("size");
        if (sizeParam && found?.sizes?.length) {
          const idx = found.sizes.findIndex((s) => s.label === sizeParam);
          if (idx >= 0) setSelectedSize(idx);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug, searchParams]);

  if (loading) {
    return (
      <div className="shell py-32 text-center">
        <FiLoader className="w-8 h-8 text-flame animate-spin mx-auto mb-3" />
        <p className="text-mute text-sm font-medium">Loading…</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="shell py-32 text-center">
        <h1 className="heading text-5xl mb-6">Product not found</h1>
        <Link href="/shop" className="btn btn-outline">Back to shop</Link>
      </div>
    );
  }

  const Icon = categoryIcon(product.category);
  const currentPrice = product.sizes?.[selectedSize]?.price || product.price || 0;

  const getCountry = () => {
    // Prefer the last part of the shipping address (usually the country)
    const parts = form.address.split(",").map((s) => s.trim()).filter(Boolean);
    if (parts.length > 1) return parts[parts.length - 1];
    // Fallback to browser locale region
    try {
      const region = (navigator.language || "").split("-")[1];
      if (region && typeof Intl.DisplayNames === "function") {
        const name = new Intl.DisplayNames(["en"], { type: "region" }).of(region.toUpperCase());
        if (name) return name;
      }
    } catch {}
    return "Not specified";
  };

  const buildOrderMessage = () => {
    const size = product.sizes?.[selectedSize]?.label || "Standard";
    return [
      `Hello ${SITE.name} team! 👋`,
      "",
      `I'd love to place an order through your website (${SITE.domain}):`,
      "",
      `🛍️ Product: ${product.name}`,
      `📦 Quantity: ${size}`,
      `💶 Total: €${currentPrice.toFixed(2)}`,
      `💳 Payment Method: Bitcoin (BTC)`,
      "",
      "My details:",
      `👤 Name: ${form.name}`,
      `📧 Email: ${form.email}`,
      channel === "telegram" ? `📱 Telegram: @${form.telegramUser.replace(/^@/, "")}` : null,
      `📍 Shipping Address: ${form.address}`,
      `🌍 Country: ${getCountry()}`,
      form.message ? `💬 Note: ${form.message}` : null,
      "",
      "Thank you so much — looking forward to your confirmation and payment details! 🙏",
    ].filter((line) => line !== null).join("\n");
  };

  const handleOrder = (e) => {
    e.preventDefault();
    const message = buildOrderMessage();
    if (channel === "whatsapp") {
      const url = whatsappOrderUrl(message);
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      toast.success("Opening WhatsApp — send the message to confirm your order!");
    } else {
      // Telegram does not allow pre-filled text in user chat links — open the
      // chat directly and copy the order so the user can paste and send.
      if (navigator.clipboard) {
        navigator.clipboard.writeText(message).catch(() => {});
      }
      if (TELEGRAM_URL) window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
      toast.success("Opening Telegram — your order is copied! Just paste (Ctrl+V) in the chat and send.", { duration: 6000 });
    }
  };

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 dot-grid fade-edges pointer-events-none" />
        <div className="shell relative pt-10 pb-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-mute mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">Home</Link>
            <FiChevronRight className="w-3 h-3" />
            <Link href="/shop" className="hover:text-ink">Shop</Link>
            <FiChevronRight className="w-3 h-3" />
            <Link href={`/shop/${product.slug}`} className="hover:text-ink truncate max-w-[160px]">{product.name}</Link>
            <FiChevronRight className="w-3 h-3" />
            <span className="text-flame">Order</span>
          </nav>
          <span className="kicker">Checkout</span>
          <h1 className="heading text-4xl md:text-6xl mt-4">Confirm your <span className="text-gradient">order.</span></h1>
        </div>
      </div>

      <div className="shell pb-16 grid lg:grid-cols-12 gap-8 items-start">
        {/* Form column */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-7">
          <form onSubmit={handleOrder} className="card p-6 sm:p-9 space-y-8">
            <div className="flex items-start gap-4 rounded-2xl bg-[#fff6e5] border border-[#f7931a]/30 p-4">
              <FaBitcoin className="w-6 h-6 text-[#f7931a] shrink-0" />
              <p className="text-sm text-ink/90"><span className="font-bold">We accept Bitcoin (BTC) only.</span> Wallet address and payment instructions are shared in the chat after you send your order.</p>
            </div>

            <div>
              <StepTitle n={1} title="Choose a channel" />
              <div className="grid sm:grid-cols-2 gap-3 mt-4">
                {[
                  { id: "whatsapp", icon: FaWhatsapp, label: "WhatsApp", color: "#1faa59" },
                  { id: "telegram", icon: FaTelegramPlane, label: "Telegram", color: "#2aa3e0" },
                ].map(({ id, icon: I, label, color }) => {
                  const on = channel === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setChannel(id)}
                      aria-pressed={on}
                      className={`flex items-center justify-center gap-3 rounded-2xl border-2 py-4 font-bold transition-all ${on ? "text-white" : channel ? "opacity-60 hover:opacity-100 text-ink border-line bg-white" : "text-ink border-line bg-white hover:border-ink/25"}`}
                      style={on ? { background: color, borderColor: color } : undefined}
                    >
                      <I className="w-5 h-5" style={!on ? { color } : undefined} /> Order via {label}
                    </button>
                  );
                })}
              </div>
              {!channel && <p className="mt-3 text-xs text-mute text-center">Each option has its own requirements — pick one to continue.</p>}
            </div>

            {channel && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                <div>
                  <StepTitle n={2} title="Your details" />
                  <p className="text-sm text-mute mt-2">
                    {channel === "whatsapp"
                      ? "We need your name and shipping address — your order opens in WhatsApp ready to send."
                      : "Telegram orders need your @username so we can reply — our chat opens with your order copied, just paste and send."}
                  </p>
                </div>

                <label className="block">
                  <span className="label">Full name</span>
                  <div className="relative"><FiUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" /><input type="text" placeholder="John Doe" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field" /></div>
                </label>

                <label className="block">
                  <span className="label">Email address</span>
                  <div className="relative"><FiMail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" /><input type="email" placeholder="you@example.com" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field" /></div>
                </label>

                {channel === "telegram" && (
                  <label className="block">
                    <span className="label">Telegram username</span>
                    <div className="relative"><FiAtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" /><input type="text" placeholder="@yourusername" required value={form.telegramUser} onChange={(e) => setForm({ ...form, telegramUser: e.target.value })} className="field" /></div>
                  </label>
                )}

                <label className="block">
                  <span className="label">Shipping address</span>
                  <div className="relative"><FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" /><input type="text" placeholder="123 Main St, Berlin, Germany" required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="field" /></div>
                </label>

                <label className="block">
                  <span className="label">Message <span className="font-normal text-mute">(optional)</span></span>
                  <div className="relative"><FiMessageSquare className="absolute left-4 top-4 w-4 h-4 text-mute" /><textarea placeholder="Any special requests or questions…" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="field resize-none" /></div>
                </label>

                <button
                  type="submit"
                  className="btn w-full !py-4 text-white hover:brightness-110"
                  style={{ background: channel === "whatsapp" ? "#1faa59" : "#2aa3e0" }}
                >
                  {channel === "whatsapp" ? <FaWhatsapp className="w-5 h-5" /> : <FaTelegramPlane className="w-5 h-5" />}
                  Send order on {channel === "whatsapp" ? "WhatsApp" : "Telegram"} — €{currentPrice.toFixed(2)}
                </button>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Summary column */}
        <motion.aside initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <div className="card p-3">
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 overflow-hidden rounded-[1.25rem] bg-sand image-container no-context-menu">
                {product.image ? (
                  <ProtectedImage src={product.image} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 dot-grid flex items-center justify-center"><Icon className="w-9 h-9 text-flame/50" /></div>
                )}
              </div>
              <div className="min-w-0 pr-3">
                <p className="text-xs font-semibold text-flame">{categoryLabel(product.category)}</p>
                <h2 className="font-display font-bold text-xl text-ink mt-0.5">{product.name}</h2>
              </div>
            </div>
            <dl className="mt-3 px-3 divide-y divide-line text-sm">
              <div className="flex justify-between py-3"><dt className="text-mute">Quantity</dt><dd className="font-semibold">{product.sizes?.[selectedSize]?.label || "Standard"}</dd></div>
              <div className="flex justify-between py-3"><dt className="text-mute">Payment</dt><dd className="font-semibold flex items-center gap-1.5"><FaBitcoin className="text-[#f7931a]" /> Bitcoin</dd></div>
              <div className="flex justify-between py-3"><dt className="text-mute">Shipping</dt><dd className="font-semibold">Tracked, plain packaging</dd></div>
            </dl>
            <div className="mt-1 rounded-[1.25rem] bg-ink text-white px-5 py-4 flex items-end justify-between">
              <span className="text-sm font-semibold text-white/60">Total</span>
              <span className="heading text-4xl">€{currentPrice.toFixed(2)}</span>
            </div>
          </div>

          {product.sizes?.length > 0 && (
            <div className="card p-6">
              <h3 className="text-sm font-bold text-ink mb-3">Change quantity</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.sizes.map((size, i) => {
                  const on = selectedSize === i;
                  return (
                    <button key={size.label} type="button" onClick={() => setSelectedSize(i)} aria-pressed={on} className={`rounded-2xl border-2 px-3.5 py-2.5 text-left transition-all ${on ? "border-flame bg-flame-soft" : "border-line bg-white hover:border-ink/25"}`}>
                      <span className="block font-bold text-sm text-ink">{size.label}</span>
                      <span className={`text-xs font-semibold ${on ? "text-flame" : "text-mute"}`}>€{size.price.toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <ul className="grid grid-cols-2 gap-2">
            {[
              { icon: FaBitcoin, label: "BTC payments" },
              { icon: FiShield, label: "Secure order" },
              { icon: FiTruck, label: "Discreet shipping" },
              { icon: FiPackage, label: "COA included" },
            ].map(({ icon: I, label }) => (
              <li key={label} className="rounded-2xl bg-sand px-4 py-3 flex items-center gap-2.5 text-xs font-semibold text-ink">
                <I className="w-4 h-4 text-flame shrink-0" /> {label}
              </li>
            ))}
          </ul>

          <Link href={`/shop/${product.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-mute hover:text-flame">
            <FiArrowLeft className="w-4 h-4" /> Back to product
          </Link>
        </motion.aside>
      </div>
    </div>
  );
}

function StepTitle({ n, title }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-8 h-8 flex items-center justify-center rounded-full bg-brand text-white text-sm font-bold">{n}</span>
      <h3 className="font-display font-bold text-2xl text-ink">{title}</h3>
    </div>
  );
}
