import { useId } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site";

const TOP = "M26 12H178a4 4 0 0 1 4 4V49.5L150 68V38h-4L102 63.4 58 38h-4v30L22 49.5V16a4 4 0 0 1 4-4Z";
const CHEVRON = "M54 68l48 27.7L150 68v37l-48 27.7L54 105Z";
const BASE = "M22 88l28 16.2v29.3l52 30 52-30v-29.3L182 88v64.3L102 198.5 22 152.3Z";

/* Shield mark. `mono` paints it in a single colour for use on gradient or dark surfaces. */
export function LogoMark({ className = "h-10 w-auto", mono }) {
  const id = useId();
  const fill = mono || `url(#${id})`;
  return (
    <svg viewBox="20 10 164 190" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {!mono && (
        <defs>
          <linearGradient id={id} x1="182" y1="12" x2="40" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fbb01c" />
            <stop offset="0.35" stopColor="#f6602a" />
            <stop offset="0.7" stopColor="#ef2a30" />
            <stop offset="1" stopColor="#ee1e33" />
          </linearGradient>
        </defs>
      )}
      <path d={TOP} fill={fill} />
      <path d={CHEVRON} fill={fill} />
      <path d={BASE} fill={fill} />
    </svg>
  );
}

export default function Logo({ href = "/", mark = "h-9 w-auto", text = "text-xl", onDark = false, className = "" }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${SITE.name} home`}>
      <LogoMark className={`${mark} transition-transform duration-300 group-hover:-rotate-6`} />
      <span className={`font-display font-bold tracking-tight leading-none ${text}`}>
        <span className={onDark ? "text-white" : "text-ink"}>Etomidate</span>
        <span className="text-gradient">Solution</span>
      </span>
    </Link>
  );
}
