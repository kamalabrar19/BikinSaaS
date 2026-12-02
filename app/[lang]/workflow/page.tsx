import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HeroOrb } from "@/components/site/HeroOrb";
import { Magnetic, Parallax, Reveal, RevealText } from "@/components/site/Motion";
import { Panel, SectionHeading } from "@/components/site/Panel";
import { isLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

const WORKFLOW_COPY = {
  id: {
    title: "Alur kerja agensi kami",
    titleAccent: "terstruktur.",
    description:
      "Alur kerja terstruktur dari tahap onboarding hingga pelaporan akhir untuk memastikan setiap kampanye berjalan efektif.",
    introEyebrow: "DARI AWAL HINGGA AKHIR",
    introTitle: "Enam fase. Satu alur yang jelas.",
    introLead: "Setiap tahap menjaga strategi, produksi, dan hasil kampanye tetap selaras.",
    phases: [
      {
        title: "Onboarding & Deal",
        subtitle: "Menyepakati tujuan, lingkup, dan cara kerja sejak awal.",
        highlights: [
          "Penanganan lead masuk dari DM, WhatsApp, email, dan referral.",
          "Sesi discovery untuk membahas brand, target audiens, objektif, budget, dan timeline.",
          "Pengiriman proposal dan quotation yang jelas.",
          "Deal dimulai dengan DP 50%, kontrak, client brief, serta setup Google Drive dan workspace.",
        ],
      },
      {
        title: "Pre-Production & Strategy",
        subtitle: "Membangun fondasi kreatif sebelum hari produksi.",
        highlights: [
          "Riset kompetitor, tren, dan audiens.",
          "Pembuatan moodboard dan content direction.",
          "Penyusunan monthly content plan: content pillars, jadwal posting, dan approval klien.",
          "Scriptwriting dan persiapan produksi: talent, wardrobe, props, alat, serta shot list.",
        ],
      },
      {
        title: "Production & Asset Management",
        subtitle: "Merekam konten dan menjaga semua aset tetap aman serta teratur.",
        highlights: [
          "Eksekusi produksi konten foto, video, dan behind-the-scenes (BTS).",
          "Backup RAW photo, RAW video, audio, logo, dan brand assets secara terstruktur di Google Drive.",
        ],
      },
      {
        title: "Post-Production & QC",
        subtitle: "Mengolah konten hingga siap ditinjau dan dipublikasikan.",
        highlights: [
          "Editing dan export video maupun foto.",
          "Copywriting untuk hook, caption, CTA, dan hashtag.",
          "Internal quality control untuk grammar, brand guideline, warna, resolusi, audio, dan copyright.",
          "Revisi klien hingga maksimal dua putaran sesuai paket.",
        ],
      },
      {
        title: "Publishing & Delivery",
        subtitle: "Menjadwalkan konten dan menyerahkan hasil final.",
        highlights: [
          "Penjadwalan dan publikasi melalui Meta Business Suite, Google Calendar, atau manual posting.",
          "Penyerahan aset final: foto, video, thumbnail, caption, dan cover.",
        ],
      },
      {
        title: "Reporting & Closing",
        subtitle: "Meninjau performa dan menyiapkan langkah berikutnya.",
        highlights: [
          "Monthly performance report berisi reach, views, engagement, pertumbuhan followers, dan konten terbaik.",
          "Evaluasi bulanan dan ide untuk bulan berikutnya.",
          "Penagihan final invoice dan project closed.",
        ],
      },
    ],
    ctaEyebrow: "SIAP MEMULAI?",
    ctaTitle: "Mari bangun sesuatu yang berarti.",
    ctaBody: "Ceritakan tujuan brand Anda. Kami bantu menentukan langkah dan paket yang paling sesuai.",
    ctaContact: "Mulai proyek",
    ctaPackages: "Lihat paket",
    back: "Kembali ke beranda",
    phaseLabel: "Fase",
  },
  en: {
    title: "Our Agency",
    titleAccent: "Workflow.",
    description:
      "A structured workflow from onboarding to final reporting, ensuring every campaign runs effectively.",
    introEyebrow: "FROM START TO FINISH",
    introTitle: "Six phases. One clear process.",
    introLead: "Each stage keeps strategy, production, and campaign results aligned.",
    phases: [
      {
        title: "Onboarding & Deal",
        subtitle: "Aligning on goals, scope, and ways of working from day one.",
        highlights: [
          "Handling incoming leads from DMs, WhatsApp, email, and referrals.",
          "Discovery session covering brand overview, target audience, objectives, budget, and timeline.",
          "A clear proposal and quotation.",
          "Kickoff with a 50% deposit, contract, client brief, and Google Drive and workspace setup.",
        ],
      },
      {
        title: "Pre-Production & Strategy",
        subtitle: "Building the creative foundation before production day.",
        highlights: [
          "Competitor, trend, and audience research.",
          "Moodboard and content direction development.",
          "Monthly content plan: content pillars, posting schedule, and client approvals.",
          "Scriptwriting and production preparation: talent, wardrobe, props, equipment, and shot list.",
        ],
      },
      {
        title: "Production & Asset Management",
        subtitle: "Creating content while keeping every asset secure and organized.",
        highlights: [
          "Content production for photography, video, and behind-the-scenes (BTS).",
          "Structured Google Drive backups for RAW photos, RAW video, audio, logos, and brand assets.",
        ],
      },
      {
        title: "Post-Production & QC",
        subtitle: "Polishing every deliverable for review and publishing.",
        highlights: [
          "Photo and video editing and export.",
          "Copywriting for hooks, captions, CTAs, and hashtags.",
          "Internal quality control for grammar, brand guidelines, color, resolution, audio, and copyright.",
          "Client revisions, up to two rounds depending on the package.",
        ],
      },
      {
        title: "Publishing & Delivery",
        subtitle: "Scheduling content and handing over the final assets.",
        highlights: [
          "Scheduling and publishing through Meta Business Suite, Google Calendar, or manual posting.",
          "Delivery of final photos, videos, thumbnails, captions, and covers.",
        ],
      },
      {
        title: "Reporting & Closing",
        subtitle: "Reviewing performance and planning what comes next.",
        highlights: [
          "Monthly performance report covering reach, views, engagement, follower growth, and best-performing content.",
          "Monthly review and ideas for the month ahead.",
          "Final invoice and project closeout.",
        ],
      },
    ],
    ctaEyebrow: "READY TO GET STARTED?",
    ctaTitle: "Let’s build something meaningful.",
    ctaBody: "Tell us what your brand is working toward. We’ll help you choose the right next step and package.",
    ctaContact: "Start a project",
    ctaPackages: "Explore packages",
    back: "Back to home",
    phaseLabel: "Phase",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const page = WORKFLOW_COPY[lang];
  return pageMetadata(lang, "/workflow", `${page.title} ${page.titleAccent} · After Studio`, page.description);
}

export default async function WorkflowPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const page = WORKFLOW_COPY[lang];
  const home = `/${lang}`;

  return (
    <>
      <Panel
        kicker="/ AFTER STUDIO — AGENCY WORKFLOW"
        tone="hero"
        className="page-hero page-hero-long"
        labelledBy="workflow-title"
      >
        <Parallax className="page-orb" distance={80}>
          <HeroOrb className="page-orb-body" />
        </Parallax>
        <div className="page-hero-body">
          <Reveal y={12}>
            <Link className="back-link" href={home}>
              <ArrowLeft size={14} />
              {page.back}
            </Link>
          </Reveal>
          <Reveal y={16}>
            <p className="eyebrow">/ AGENCY WORKFLOW</p>
          </Reveal>
          <RevealText
            as="h1"
            id="workflow-title"
            onMount
            delay={0.1}
            text={page.title}
            accent={page.titleAccent}
            className="page-title"
          />
          <Reveal delay={0.3}>
            <p className="page-lead">{page.description}</p>
          </Reveal>
        </div>
      </Panel>

      <Panel id="workflow-content" kicker="/ 01 — THE PROCESS" className="panel-auto" labelledBy="workflow-phases-title">
        <div className="workflow-page">
          <SectionHeading
            id="workflow-phases-title"
            eyebrow={page.introEyebrow}
            title={page.introTitle}
            lead={page.introLead}
          />
          <ol className="workflow-grid" aria-label={lang === "id" ? "Enam fase alur kerja" : "Six workflow phases"}>
            {page.phases.map((step, index) => (
              <li key={step.title} className="workflow-grid-item">
                <article className="workflow-step">
                  <div className="workflow-step-top">
                    <span className="workflow-step-number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="workflow-step-label">
                      {page.phaseLabel} {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="workflow-step-title">{step.title}</h2>
                  <p className="workflow-step-subtitle">{step.subtitle}</p>
                  <ul className="workflow-step-highlights">
                    {step.highlights.map((highlight) => (
                      <li key={highlight} className="workflow-highlight">
                        <Check size={16} aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </Panel>

      <Panel id="workflow-cta" kicker="/ 02 — NEXT STEPS" tone="accent" labelledBy="workflow-cta-title">
        <div className="cta-block workflow-cta">
          <Reveal>
            <p className="eyebrow">{page.ctaEyebrow}</p>
          </Reveal>
          <RevealText id="workflow-cta-title" text={page.ctaTitle} className="cta-title" />
          <Reveal delay={0.15}>
            <p className="cta-body">{page.ctaBody}</p>
            <div className="cta-actions">
              <Magnetic>
                <Link className="button button-primary button-lg" href={`${home}/contact`}>
                  {page.ctaContact}
                  <ArrowRight size={16} />
                </Link>
              </Magnetic>
              <Link className="button button-ghost button-lg" href={`${home}/pricing/social-media`}>
                {page.ctaPackages}
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </Panel>
    </>
  );
}
