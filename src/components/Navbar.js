"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import Logo from "@/components/Logo";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5 pt-3">
      <div
        className={`mx-auto max-w-[76rem] rounded-full border transition-all duration-300 ${
          scrolled || open ? "bg-white/90 backdrop-blur-xl border-line shadow-soft" : "bg-white/60 backdrop-blur border-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-16 pl-5 pr-2.5">
          <Logo mark="h-8 w-auto" text="text-lg sm:text-xl" />

          <nav className="hidden md:block" aria-label="Main">
            <ul className="flex items-center gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`relative block px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                      isActive(l.href) ? "text-flame" : "text-mute hover:text-ink"
                    }`}
                  >
                    {isActive(l.href) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-flame-soft" />}
                    <span className="relative">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={WHATSAPP_URL || undefined} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hidden lg:flex w-10 h-10 items-center justify-center rounded-full text-mute hover:text-[#1faa59] hover:bg-sand transition-colors">
              <FaWhatsapp className="w-[18px] h-[18px]" />
            </a>
            <a href={TELEGRAM_URL || undefined} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="hidden lg:flex w-10 h-10 items-center justify-center rounded-full text-mute hover:text-[#2aa3e0] hover:bg-sand transition-colors">
              <FaTelegramPlane className="w-[18px] h-[18px]" />
            </a>
            <Link href="/shop" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Order now <FiArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-ink text-white"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="md:hidden mt-2 card p-3"
          >
            <nav aria-label="Mobile">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-display font-bold text-xl ${
                    isActive(l.href) ? "bg-flame-soft text-flame" : "text-ink hover:bg-sand"
                  }`}
                >
                  {l.label}
                  <FiArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              ))}
            </nav>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={WHATSAPP_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm"><FaWhatsapp className="text-[#1faa59]" /> WhatsApp</a>
              <a href={TELEGRAM_URL || undefined} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm"><FaTelegramPlane className="text-[#2aa3e0]" /> Telegram</a>
            </div>
            <Link href="/shop" className="btn btn-primary w-full mt-2">Order now <FiArrowRight className="w-4 h-4" /></Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
