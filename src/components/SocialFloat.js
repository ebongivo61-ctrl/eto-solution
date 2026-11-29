"use client";
import { useState } from "react";
import { FiMessageCircle, FiX } from "react-icons/fi";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/lib/site";

const links = [
  { label: "WhatsApp", href: WHATSAPP_URL, icon: FaWhatsapp, color: "#1faa59" },
  { label: "Telegram", href: TELEGRAM_URL, icon: FaTelegramPlane, color: "#2aa3e0" },
];

export default function SocialFloat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        href={TELEGRAM_URL || undefined}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Telegram"
        className="fixed bottom-5 left-5 z-50 w-14 h-14 flex items-center justify-center rounded-full text-white shadow-lift transition-transform hover:scale-105"
        style={{ background: "#2aa3e0" }}
      >
        <FaTelegramPlane className="w-6 h-6" />
      </a>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="card p-2 w-56">
          <p className="px-3 pt-2 pb-1 text-xs font-semibold text-mute">Chat with us</p>
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.label} href={link.href || undefined} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-sand transition-colors">
                <span className="w-10 h-10 flex items-center justify-center rounded-full text-white" style={{ background: link.color }}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-sm font-bold text-ink">{link.label}</span>
              </a>
            );
          })}
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className={`w-14 h-14 flex items-center justify-center rounded-full text-white shadow-lift transition-transform hover:scale-105 ${open ? "bg-ink" : "bg-brand"}`}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        aria-expanded={open}
      >
        {open ? <FiX className="w-6 h-6" /> : <FiMessageCircle className="w-6 h-6" />}
      </button>
      </div>
    </>
  );
}
