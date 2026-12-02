import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getContent } from "@/content";
import { HeroOrb } from "@/components/site/HeroOrb";
import { buildOrderLabels } from "@/components/site/labels";
import { Magnetic, Parallax, Reveal, RevealText } from "@/components/site/Motion";
import { OrderButton } from "@/components/site/OrderDialog";
import { Panel, SectionHeading } from "@/components/site/Panel";
import { formatMoney } from "@/lib/format";
import { isLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { getSiteCopy } from "@/lib/site-content";

const PACKAGE_COPY = {
  id: {
    kicker: "SOCIAL MEDIA MANAGEMENT",
    title: "Paket Manajemen Media Sosial",
    lead: "Paket bulanan untuk menjaga konten brand tetap konsisten, relevan, dan siap berkembang.",
    monthly: "/ bulan",
    popular: "Most Popular / Recommended",
    termsTitle: "Syarat & Catatan",
    terms: [
      "Area layanan mencakup Jakarta Selatan & Tangerang Selatan. Biaya transportasi mungkin berlaku untuk lokasi di luar area tersebut.",
      "Harga belum termasuk paid media, biaya talent, sewa studio, properti, dan izin produksi kecuali disebutkan secara khusus.",
      "Aset mentah dan hasil edit dikirim melalui Google Drive.",
      "Termasuk satu hingga dua putaran revisi minor, tergantung paket yang dipilih.",
      "Revisi tambahan di luar jumlah yang termasuk dapat dikenakan biaya ekstra.",
      "Semua harga dapat dinegosiasikan sesuai lingkup proyek, hasil kerja, dan permintaan paket khusus.",
    ],
    packages: [
      {
        id: "essential",
        name: "ESSENTIAL",
        price: 2_500_000,
        description: "Ideal untuk bisnis yang sedang membangun kehadiran media sosial yang konsisten.",
        cta: "Choose Essential",
        features: [
          "8 Feed Posts",
          "4 Short-form Reels",
          "Monthly Content Planning",
          "Basic Content Strategy",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "1 Content Production Day (up to 4 hours)",
          "Minor Revisions (1 round)",
        ],
      },
      {
        id: "growth",
        name: "GROWTH",
        price: 3_750_000,
        description: "Untuk brand yang ingin meningkatkan engagement dengan konten yang lebih konsisten.",
        cta: "Choose Growth",
        featured: true,
        features: [
          "10 Feed Posts",
          "6 Short-form Reels",
          "Monthly Content Planning",
          "Content Strategy Session",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "2 Content Production Days",
          "Creative Direction",
          "Trend & Content Research",
          "Priority Editing",
          "Minor Revisions (2 rounds)",
        ],
      },
      {
        id: "signature",
        name: "SIGNATURE",
        price: 5_750_000,
        description: "Partner kreatif khusus untuk brand yang siap berkembang lebih jauh.",
        cta: "Choose Signature",
        features: [
          "12 Feed Posts",
          "8 Short-form Reels",
          "Monthly Content Strategy",
          "Content Calendar",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "4 Content Production Days",
          "Creative Direction",
          "Art Direction",
          "Trend Research",
          "Monthly Strategy Meeting",
          "Priority Support",
          "Minor Revisions (2 rounds)",
        ],
      },
    ],
  },
  en: {
    kicker: "SOCIAL MEDIA MANAGEMENT",
    title: "Social Media Management Packages",
    lead: "Monthly content partnerships to help your brand stay consistent, relevant, and ready to grow.",
    monthly: "/ month",
    popular: "Most Popular / Recommended",
    termsTitle: "Terms & Notes",
    terms: [
      "Coverage area includes South Jakarta & South Tangerang. Transportation fees may apply for locations outside the coverage area.",
      "Prices exclude paid media, talent fees, studio rental, props, and production permits unless otherwise stated.",
      "Raw and edited assets are delivered via Google Drive.",
      "One to two rounds of minor revisions are included depending on the selected package.",
      "Additional revisions beyond the included rounds may incur extra charges.",
      "All prices are negotiable depending on project scope, deliverables, and customized package requests.",
    ],
    packages: [
      {
        id: "essential",
        name: "ESSENTIAL",
        price: 2_500_000,
        description: "Ideal for businesses building a consistent social media presence.",
        cta: "Choose Essential",
        features: [
          "8 Feed Posts",
          "4 Short-form Reels",
          "Monthly Content Planning",
          "Basic Content Strategy",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "1 Content Production Day (up to 4 hours)",
          "Minor Revisions (1 round)",
        ],
      },
      {
        id: "growth",
        name: "GROWTH",
        price: 3_750_000,
        description: "For brands looking to grow engagement with more consistent content.",
        cta: "Choose Growth",
        featured: true,
        features: [
          "10 Feed Posts",
          "6 Short-form Reels",
          "Monthly Content Planning",
          "Content Strategy Session",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "2 Content Production Days",
          "Creative Direction",
          "Trend & Content Research",
          "Priority Editing",
          "Minor Revisions (2 rounds)",
        ],
      },
      {
        id: "signature",
        name: "SIGNATURE",
        price: 5_750_000,
        description: "A dedicated creative partner for brands ready to scale.",
        cta: "Choose Signature",
        features: [
          "12 Feed Posts",
          "8 Short-form Reels",
          "Monthly Content Strategy",
          "Content Calendar",
          "Caption Copywriting",
          "Monthly Performance Report",
          "Photo & Video Assets via Google Drive",
          "4 Content Production Days",
          "Creative Direction",
          "Art Direction",
          "Trend Research",
          "Monthly Strategy Meeting",
          "Priority Support",
          "Minor Revisions (2 rounds)",
        ],
      },
    ],
  },
} as const;

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const page = PACKAGE_COPY[lang];
  return pageMetadata(lang, "/pricing/social-media", `${page.title} · BikinSaaS`, page.lead);
}

export default async function SocialMediaPackagesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const content = getContent(lang);
  const copy = getSiteCopy(lang);
  const text = PACKAGE_COPY[lang];
  const home = `/${lang}`;
  const orderLabels = buildOrderLabels(content.ui, copy);

  return (
    <>
      <Panel kicker="/ SOCIAL MEDIA" tone="hero" className="page-hero" labelledBy="social-packages-title">
        <Parallax className="page-orb" distance={60}>
          <HeroOrb className="page-orb-body" />
        </Parallax>
        <div className="page-hero-body">
          <Reveal y={12}>
            <Link className="back-link" href={`${home}/pricing`}>
              <ArrowLeft size={14} />
              {lang === "id" ? "Kembali ke harga" : "Back to pricing"}
            </Link>
          </Reveal>
          <Reveal y={16}>
            <p className="eyebrow">/ {text.kicker}</p>
          </Reveal>
          <RevealText
            as="h1"
            id="social-packages-title"
            onMount
            delay={0.1}
            text={lang === "id" ? "Paket Manajemen" : "Social Media Management"}
            accent={lang === "id" ? "Media Sosial" : "Packages"}
            className="page-title"
          />
          <Reveal delay={0.3}>
            <p className="page-lead">{text.lead}</p>
          </Reveal>
        </div>
      </Panel>

      <Panel id="social-packages" kicker="/ 01 — PACKAGES" className="panel-auto">
        <div className="social-packages-wrap">
          <div className="social-package-grid">
            {text.packages.map((plan, index) => (
              <Reveal key={plan.id} delay={index * 0.08} className="social-package-cell">
                <article className={`social-package-card spot${"featured" in plan && plan.featured ? " is-featured" : ""}`}>
                  <div className="social-package-top">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {"featured" in plan && plan.featured ? <span className="social-package-badge">{text.popular}</span> : null}
                  </div>
                  <h2>{plan.name}</h2>
                  <p className="social-package-description">{plan.description}</p>
                  <div className="social-package-price">
                    <strong>{formatMoney(plan.price, lang)}</strong>
                    <span>{text.monthly}</span>
                  </div>
                  <ul className="social-package-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Magnetic>
                    <OrderButton
                      label={plan.cta}
                      className={`button ${"featured" in plan && plan.featured ? "button-primary" : "button-ghost"}`}
                      intro={`${content.ui.wa.planIntro} Social Media Management`}
                      lines={[{ name: `Social Media Management — ${plan.name}`, priceLabel: `${formatMoney(plan.price, lang)} ${text.monthly}` }]}
                      labels={orderLabels}
                      subject="Social Media Management Packages"
                    />
                  </Magnetic>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <section className="social-package-terms" aria-labelledby="social-package-terms-title">
              <div className="social-package-terms-heading">
                <span className="eyebrow">/ 02 — DETAILS</span>
                <SectionHeading
                  id="social-package-terms-title"
                  eyebrow={lang === "id" ? "KETENTUAN PAKET" : "PACKAGE DETAILS"}
                  title={text.termsTitle}
                />
              </div>
              <ul>
                {text.terms.map((term) => (
                  <li key={term}>
                    <Check size={16} aria-hidden="true" />
                    <span>{term}</span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>
      </Panel>
    </>
  );
}
