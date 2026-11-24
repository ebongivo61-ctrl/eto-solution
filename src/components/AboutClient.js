"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineBeaker, HiOutlineShieldCheck } from "react-icons/hi";
import { BsBoxSeam, BsPeople } from "react-icons/bs";
import { FiTarget, FiArrowRight } from "react-icons/fi";
import { LogoMark } from "@/components/Logo";

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] } }),
};

const pillars = [
  { icon: FiTarget, title: "Our mission", text: "Founded in 2019 from a simple observation: researchers needed a supplier they could trust. We bridge pharmaceutical manufacturers and research facilities so scientists get verified, high-purity compounds without the usual friction." },
  { icon: HiOutlineShieldCheck, title: "Quality without compromise", text: "Every product passes HPLC purity verification, GC-MS contaminant screening and NMR structural confirmation. We don't just meet industry standards — we exceed them, and every shipment includes a full certificate of analysis." },
  { icon: BsBoxSeam, title: "Discretion as standard", text: "Vacuum-sealed inner containers, tamper-evident seals and plain outer packaging with no identifying marks. Whether shipping to a university lab or private facility, your order arrives securely and confidentially." },
  { icon: BsPeople, title: "Scientists supporting scientists", text: "No outsourced call centre. You speak directly with people who understand chemistry, protocols and logistics. Need help choosing a format or storage conditions? We collaborate, not just transact." },
];

const timeline = [
  { year: "2019", text: "EtomidateSolution founded; first powder batches shipped to EU labs." },
  { year: "2020", text: "Liquid solutions added. COA on every parcel becomes policy." },
  { year: "2022", text: "K-Pods line launched after 18 months of stability testing." },
  { year: "2024", text: "2,000+ facilities served across 50+ countries." },
];

export default function AboutClient({ aboutText }) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 dot-grid fade-edges pointer-events-none" />
        <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] opacity-[0.05] pointer-events-none"><LogoMark className="w-full h-auto" /></div>
        <div className="shell relative py-16 lg:py-24 grid lg:grid-cols-12 gap-10 items-end">
          <motion.div variants={rise} initial="hidden" animate="visible" className="lg:col-span-8">
            <span className="kicker">Who we are</span>
            <h1 className="heading text-5xl md:text-7xl mt-5">
              Supply you can <span className="text-gradient">cite.</span>
            </h1>
            <p className="mt-7 text-lg text-mute max-w-2xl leading-relaxed">
              EtomidateSolution is a research-supply house for verified etomidate compounds — powder, K-Pods and liquid — serving laboratories, universities and private facilities worldwide.
            </p>
          </motion.div>
          <motion.dl variants={rise} initial="hidden" animate="visible" custom={2} className="lg:col-span-4 grid grid-cols-2 gap-3">
            {[["5+", "years active"], ["2000+", "research partners"], ["50+", "countries"], ["99.8%", "purity floor"]].map(([v, l]) => (
              <div key={l} className="card p-5 text-center">
                <dt className="heading text-4xl text-gradient">{v}</dt>
                <dd className="text-[10px] uppercase tracking-[0.25em] text-mute font-semibold mt-1">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* Admin-editable statement */}
      {aboutText && (
        <section className="shell pt-14">
          <motion.blockquote variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative card p-10 md:p-14 overflow-hidden">
            <span className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand" />
            <span className="font-display text-8xl text-flame/20 absolute top-4 left-8 leading-none">&ldquo;</span>
            <p className="relative font-display text-3xl md:text-4xl text-ink font-semibold leading-snug">{aboutText}</p>
          </motion.blockquote>
        </section>
      )}

      {/* Pillars — alternating rows */}
      <section className="shell py-16 space-y-2">
        {pillars.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.title} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="group grid md:grid-cols-12 gap-6 md:gap-10 py-8 border-t border-line last:border-b items-start">
              <div className="md:col-span-1 font-display font-extrabold text-4xl text-flame">0{i + 1}</div>
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="w-12 h-12 shrink-0 flex items-center justify-center rounded-2xl bg-flame-soft text-flame"><Icon className="w-5 h-5" /></span>
                <h2 className="font-display font-bold text-2xl text-ink group-hover:text-flame transition-colors">{p.title}</h2>
              </div>
              <p className="md:col-span-7 text-mute leading-relaxed">{p.text}</p>
            </motion.div>
          );
        })}
      </section>

      {/* Timeline */}
      <section className="bg-sand border-y border-line py-16">
        <div className="shell">
          <span className="kicker">Track record</span>
          <h2 className="heading text-4xl md:text-6xl mt-4 mb-12">Five years, <span className="text-gradient">zero shortcuts.</span></h2>
          <ol className="grid md:grid-cols-4 gap-6 relative">
            <span className="hidden md:block absolute top-3 left-0 right-0 h-px bg-line" />
            {timeline.map((t, i) => (
              <motion.li key={t.year} variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="relative md:pt-10">
                <span className="hidden md:block absolute top-0 left-0 w-6 h-6 bg-brand rounded-lg" />
                <p className="heading text-4xl text-gradient">{t.year}</p>
                <p className="text-sm text-mute mt-2 leading-relaxed">{t.text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="shell py-16">
        <motion.div variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative bg-ink rounded-[2.5rem] p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8 overflow-hidden">
          <LogoMark className="absolute -right-8 -bottom-10 h-56 w-auto opacity-15" />
          <div className="relative">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-white/60">Next step</p>
            <h2 className="heading text-4xl md:text-6xl text-white mt-2">See the catalogue.</h2>
          </div>
          <Link href="/shop" className="relative btn btn-primary !px-8 !py-4">
            Browse products <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
