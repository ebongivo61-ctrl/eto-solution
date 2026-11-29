import Link from "next/link";
import { FaTelegramPlane, FaWhatsapp, FaBitcoin } from "react-icons/fa";
import { FiFileText, FiPackage, FiTruck } from "react-icons/fi";
import Logo, { LogoMark } from "@/components/Logo";
import { SITE, TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

const shopLinks = [
  { href: "/shop", label: "All products" },
  { href: "/shop?category=vape", label: "K-Pods (Vape)" },
  { href: "/shop?category=powder", label: "Powder / Crystal" },
  { href: "/shop?category=liquid", label: "Liquid" },
  { href: "/shop?category=vape%20flavours", label: "Vape flavours" },
];

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
  { href: "/contact", label: "Bulk & wholesale" },
  { href: "/contact", label: "Shipping & FAQ" },
];

const badges = [
  { icon: FiFileText, label: "COA with every batch" },
  { icon: FiPackage, label: "Plain packaging" },
  { icon: FiTruck, label: "Ships within 72h" },
  { icon: FaBitcoin, label: "Bitcoin accepted" },
];

export default function Footer() {
  return (
    <footer className="mt-auto px-3 sm:px-5 pb-3 sm:pb-5 pt-10">
      <div className="relative mx-auto max-w-[76rem] rounded-[2rem] bg-ink text-white overflow-hidden">
        <div className="absolute inset-0 dot-grid-light opacity-40 pointer-events-none" />
        <LogoMark className="absolute -right-16 -bottom-24 h-[26rem] w-auto opacity-[0.07] pointer-events-none" mono="#ffffff" />

        <div className="relative px-6 sm:px-10 lg:px-14">
          {/* CTA */}
          <div className="py-12 lg:py-16 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center border-b border-white/10">
            <div>
              <span className="kicker kicker-dark">Ready when you are</span>
              <h2 className="heading text-4xl md:text-5xl mt-5">
                Order in two taps on <span className="text-gradient">WhatsApp or Telegram.</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={WHATSAPP_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><FaWhatsapp className="w-4 h-4" /> WhatsApp</a>
              <a href={TELEGRAM_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-glass"><FaTelegramPlane className="w-4 h-4" /> Telegram</a>
            </div>
          </div>

          {/* Columns */}
          <div className="py-12 grid grid-cols-2 md:grid-cols-12 gap-10">
            <div className="col-span-2 md:col-span-5">
              <Logo mark="h-10 w-auto" text="text-2xl" onDark />
              <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-sm">
                {SITE.name} supplies lab-verified etomidate powder, K-Pods and liquid to research buyers worldwide.
                Every batch ships with a certificate of analysis in plain, tracked packaging.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {badges.map(({ icon: Icon, label }) => (
                  <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/75">
                    <Icon className="w-3.5 h-3.5 text-flame-2" /> {label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 md:col-start-7">
              <h3 className="text-sm font-bold text-white mb-4">Shop</h3>
              <ul className="space-y-3">
                {shopLinks.map((l) => (
                  <li key={l.label}><Link href={l.href} className="text-sm text-white/60 hover:text-flame-2 transition-colors">{l.label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                {companyLinks.map((l) => (
                  <li key={l.label}><Link href={l.href} className="text-sm text-white/60 hover:text-flame-2 transition-colors">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
            <span>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
            <span>For research use only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
