"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { FiUser, FiSend, FiMessageSquare, FiLoader, FiCheckCircle, FiArrowRight, FiArrowUpRight, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";
import { TELEGRAM_URL, WHATSAPP_URL, whatsappOrderUrl } from "@/lib/site";

const faqs = [
  { q: "How long does shipping take?", a: "Orders are processed within 72h. Standard delivery is 3–7 business days within Europe; 7–14 days elsewhere." },
  { q: "Do you offer bulk pricing?", a: "Yes. Tell us your quantities and destination and we'll send a wholesale quote with consolidated shipping." },
  { q: "Is shipping discreet?", a: "Always. Plain, unmarked packaging with no product references, vacuum-sealed and tamper-evident." },
  { q: "What payment methods do you accept?", a: "Bitcoin (BTC). The wallet address is shared in chat after your order is confirmed." },
];

function Field({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-mute" />
      <input {...props} className="field" />
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `New enquiry — EtomidateSolution\n\nName: ${form.name}\nContact: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}`;
    const url = whatsappOrderUrl(text);
    if (!url) {
      toast.error("WhatsApp is not configured yet.");
      return;
    }
    setSubmitting(true);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
    setSent(true);
    setForm({ name: "", phone: "", subject: "", message: "" });
  };

  const channels = [
    { icon: FaWhatsapp, label: "WhatsApp", note: "Fastest — usually under 2h", href: WHATSAPP_URL, accent: "#1faa59" },
    { icon: FaTelegramPlane, label: "Telegram", note: "Order is copied for you to paste", href: TELEGRAM_URL, accent: "#2aa3e0" },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 dot-grid fade-edges pointer-events-none" />
        <div className="shell relative py-14 lg:py-20 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="kicker">Contact</span>
            <h1 className="heading text-5xl md:text-7xl mt-5">Talk to a <span className="text-gradient">human.</span></h1>
            <p className="mt-6 text-lg text-mute max-w-2xl mx-auto">Orders, bulk quotes, shipping questions or technical guidance — pick a channel, or fill the form and it lands straight in our WhatsApp.</p>
          </motion.div>
        </div>
      </section>

      <div className="shell pb-16 grid lg:grid-cols-12 gap-10">
        {/* Left: channels + FAQ */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            {channels.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.label}
                  href={c.href || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="group card card-hover flex items-center gap-5 p-5"
                >
                  <span className="w-12 h-12 shrink-0 flex items-center justify-center rounded-2xl" style={{ background: `${c.accent}18`, color: c.accent }}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display font-bold text-xl text-ink truncate">{c.label}</span>
                    <span className="block text-xs text-mute">{c.note}</span>
                  </span>
                  <FiArrowUpRight className="w-5 h-5 text-flame opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              );
            })}
          </div>

          <div className="rounded-[1.75rem] bg-ink text-white p-6 flex items-center gap-5">
            <span className="w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl bg-brand"><FiClock className="w-6 h-6" /></span>
            <div>
              <p className="text-xs font-semibold text-white/60">Average response</p>
              <p className="heading text-4xl mt-0.5">&lt; 2 hours</p>
            </div>
          </div>

          <div>
            <h3 className="kicker mb-5">Common questions</h3>
            <div className="card divide-y divide-line overflow-hidden">
              {faqs.map((f, i) => {
                const on = openFaq === i;
                return (
                  <div key={f.q}>
                    <button onClick={() => setOpenFaq(on ? -1 : i)} className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={on}>
                      <span className={`font-semibold ${on ? "text-flame" : "text-ink"}`}>{f.q}</span>
                      <span className={`font-display text-2xl transition-transform ${on ? "rotate-45 text-flame" : "text-mute"}`}>+</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-mute leading-relaxed px-5 pb-4 -mt-1">
                          {f.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="ok" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="card p-14 text-center">
                <span className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-brand text-white"><FiCheckCircle className="w-9 h-9" /></span>
                <h2 className="heading text-5xl mt-8">Opening WhatsApp.</h2>
                <p className="text-mute mt-3 max-w-sm mx-auto">Your message is ready — press send in WhatsApp and the team replies within 2 hours.</p>
                <button onClick={() => setSent(false)} className="btn btn-outline mt-8">Send another <FiArrowRight className="w-4 h-4" /></button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} onSubmit={handleSubmit} className="card p-8 md:p-10">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <p className="text-xs font-semibold text-flame">Written enquiry</p>
                    <h2 className="heading text-4xl mt-1">Send a message</h2>
                  </div>
                  <span className="hidden sm:block text-xs text-mute">* required</span>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="label">Full name *</span>
                    <Field icon={FiUser} type="text" required placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </label>
                  <label className="block">
                    <span className="label">WhatsApp / Telegram *</span>
                    <Field icon={FaWhatsapp} type="text" required placeholder="+1 555 123 4567 or @username" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </label>
                  <label className="block md:col-span-2">
                    <span className="label">Subject *</span>
                    <Field icon={FiMessageSquare} type="text" required placeholder="Bulk quote, shipping, COA…" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </label>
                </div>

                <label className="block mt-4">
                  <span className="label">Message *</span>
                  <div className="relative">
                    <FiSend className="absolute left-4 top-4 w-4 h-4 text-mute" />
                    <textarea required rows={6} maxLength={1000} placeholder="Tell us what you need…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="field resize-none" />
                    <span className="absolute bottom-3 right-3 text-[10px] text-mute">{form.message.length}/1000</span>
                  </div>
                </label>

                <button type="submit" disabled={submitting} className="btn btn-primary w-full mt-6 disabled:opacity-50">
                  {submitting ? <FiLoader className="w-4 h-4 animate-spin" /> : <FaWhatsapp className="w-4 h-4" />}
                  {submitting ? "Opening…" : "Send via WhatsApp"}
                </button>
                <p className="mt-4 text-center text-xs text-mute">Opens WhatsApp with your message &middot; Never shared &middot; Reply within 2h</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
