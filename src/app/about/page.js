import dbConnect from "@/lib/mongodb";
import Settings from "@/models/Settings";
import AboutClient from "@/components/AboutClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About EtomidateSolution — Trusted Etomidate Supplier Since 2019 | EtomidateSolution.com",
  description:
    "EtomidateSolution.com has been a trusted name in pharmaceutical-grade etomidate since 2019. Learn about our GMP-certified lab sourcing, rigorous quality testing, and commitment to ≥99.8% purity with every product.",
  keywords: [
    "trusted etomidate supplier",
    "reliable etomidate vendor",
    "best etomidate supplier 2024",
    "etomidate supplier since 2019",
    "pharmaceutical grade etomidate supplier",
    "GMP certified etomidate",
    "etomidate quality standards",
    "HPLC tested etomidate supplier",
    "etomidate COA every order",
    "etomidate 99.8% purity guarantee",
    "discreet etomidate supplier",
    "etomidate worldwide shipping supplier",
    "about EtomidateSolution",
    "etomidatesolution.com review",
  ],
  openGraph: {
    title: "About EtomidateSolution — Quality & Trust Since 2019",
    description:
      "GMP-certified lab sourcing, ≥99.8% purity, COA with every order. Learn why researchers worldwide trust EtomidateSolution.com.",
    url: "https://www.etomidatesolution.com/about",
  },
  alternates: {
    canonical: "https://www.etomidatesolution.com/about",
  },
};

export default async function AboutPage() {
  let aboutText = "";
  try {
    const conn = await dbConnect();
    if (conn) {
      const siteSettings = await Settings.findOne({ key: "main" }).lean();
      aboutText = siteSettings?.aboutText || "";
    }
  } catch {}

  return <AboutClient aboutText={aboutText} />;
}


