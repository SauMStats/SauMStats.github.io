// REDESIGNED (29 Dec 2026, branch home-redesign): readable, job-market home page.
// The previous version is on the `main` branch (and tag backup-before-redesign).

import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, FileText, ArrowRight, ExternalLink } from "lucide-react";
import { SiGooglescholar, SiOrcid, SiGithub, SiLinkedin } from "react-icons/si";
import type { ReactNode } from "react";
import ManhattanHero from "@/components/ManhattanHero";
import { getAllBlogPosts } from "@/data/blog-posts";

// Latest blog posts shown on the home page (newest first)
const latestPosts = getAllBlogPosts().slice(0, 2);

// ---------- Content (edit here) ----------
const CV_URL =
  "https://drive.google.com/file/d/1t7nO_QstDtx6oqECeS6pbrfT-PowkZOY/view?usp=sharing";
const EMAIL = "saurabh.iith.stats@gmail.com";

const PROFILES = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en", Icon: SiGooglescholar },
  { label: "ORCID", href: "https://orcid.org/0009-0001-3832-4305", Icon: SiOrcid },
  { label: "GitHub", href: "https://github.com/SauMStats", Icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-mishra-814970240/", Icon: SiLinkedin },
];

const THEMES = [
  {
    n: "01",
    title: "Multi-phenotype G×E",
    text: "Joint tests of genetic main and G×E effects across correlated traits (R package MvGGE).",
  },
  {
    n: "02",
    title: "Robust G×E testing",
    text: "GETAP aggregates additive, dominant and recessive tests, keeping power when the genetic model is unknown.",
  },
  {
    n: "03",
    title: "Variance QTLs",
    text: "Variants that change trait variability, as a route to G×E and phenotypic plasticity.",
  },
  {
    n: "04",
    // CHANGED (30 Dec 2026): "Multi-ancestry TWAS" -> "TWAS"
    title: "TWAS",
    text: "Improving methods for transcriptome-wide association studies, which link genetically predicted gene expression to complex traits.",
  },
];

type Pub = {
  year: string;
  title: string;
  authors: string; // your name is highlighted automatically
  venue: string;
  status: "Published" | "Preprint" | "Under revision"; // CHANGED (30 Dec 2026): labels/colours match the Publications page
  links?: { label: string; href: string }[];
};

const PUBLICATIONS: Pub[] = [
  {
    year: "2025",
    title: "A multi-phenotype approach to joint testing of main genetic and gene–environment interaction effects",
    authors: "Mishra S, Majumdar A",
    venue: "Statistics in Medicine 44(20–22): e70253",
    status: "Published",
    links: [
      { label: "DOI", href: "https://doi.org/10.1002/sim.70253" },
      { label: "Code", href: "https://github.com/SauMStats/MvGGE" },
    ],
  },
  {
    year: "2026",
    title: "Testing for gene–environment (G×E) interaction using p-value aggregation identifies many G×E loci",
    authors: "Mishra S, Patra RR, Reddy AS, Mandal A, Majumdar A",
    venue: "bioRxiv, under review",
    status: "Preprint",
    links: [{ label: "bioRxiv", href: "https://doi.org/10.64898/2026.02.24.707798" }],
  },
  {
    year: "2026",
    title: "Variance quantitative trait loci in human genetics: a framework for gene–environment interaction and phenotypic plasticity",
    authors: "Mishra S, Majumdar A",
    venue: "Manuscript",
    status: "Under revision",
  },
];

const NEWS = [
  { date: "Jun 2026", text: "Poster at the European Society of Human Genetics (ESHG), Gothenburg." },
  // CHANGED (30 Dec 2026): talk was not delivered (travel disruption), so state the invitation only
  { date: "May 2026", text: "Invited to speak at STATGEN 2026, Emory University, Atlanta." },
  { date: "Feb 2026", text: "GETAP preprint posted on bioRxiv." },
  { date: "2025", text: "MvGGE paper published in Statistics in Medicine." },
  { date: "Dec 2024", text: "Contributed talk at the IISA Annual Conference." },
];
// -----------------------------------------

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-[1.7rem] font-semibold text-gray-900 dark:text-gray-100 mb-6 flex items-center gap-4">
      {children}
      <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </h2>
  );
}

function Authors({ text }: { text: string }) {
  const parts = text.split("Mishra S");
  return (
    <>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <strong className="font-semibold text-gray-800 dark:text-gray-200">Mishra S</strong>}
        </span>
      ))}
    </>
  );
}

const STATUS_STYLE: Record<Pub["status"], string> = {
  Published: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-800",
  Preprint: "bg-yellow-50 text-yellow-800 ring-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:ring-yellow-800",
  "Under revision": "bg-yellow-50 text-yellow-800 ring-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:ring-yellow-800",
};

export default function Home() {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-900">
        <div className="max-w-5xl mx-auto px-6 pt-8 md:pt-10 pb-10">
          {/* Cover banner with the animated Manhattan plot (LinkedIn-style background) */}
          <div
            className="relative h-32 sm:h-40 md:h-52 rounded-2xl overflow-hidden bg-gradient-to-br from-[#e8f0fa] via-[#f3f7fc] to-white dark:from-gray-800 dark:via-gray-800/70 dark:to-gray-900 ring-1 ring-[#003366]/10 dark:ring-white/5"
            title="Illustrative genome-wide scan: each point is a genetic variant; points above the dashed line reach genome-wide significance."
          >
            <div className="absolute inset-x-4 md:inset-x-8 top-3 bottom-0 opacity-90">
              <ManhattanHero variant="cover" />
            </div>
          </div>

          <Reveal>
            <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-10 px-2 md:px-6">
              <img
                src="./PhotoForWebsite.jpg"
                alt="Saurabh Mishra"
                className="relative z-10 -mt-14 sm:-mt-16 md:-mt-24 w-28 h-28 sm:w-32 sm:h-32 md:w-[184px] md:h-[184px] rounded-full object-cover shadow-lg ring-4 ring-white dark:ring-gray-900"
                data-testid="img-profile"
              />

              <div className="md:pt-6">
                <h1 className="font-display text-[2rem] leading-tight sm:text-4xl md:text-5xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight" data-testid="text-name">
                  Saurabh Mishra
                </h1>
                <p className="mt-2 text-lg md:text-xl text-gray-700 dark:text-gray-300" data-testid="text-title">
                  PhD Candidate in Statistical Genetics
                </p>
                <p className="mt-1 text-sm md:text-base text-gray-500 dark:text-gray-400">
                  Department of Mathematics · IIT Hyderabad
                </p>

                <p className="mt-5 text-base md:text-[1.05rem] leading-7 md:leading-8 max-w-2xl" data-testid="text-bio">
                  {/* CHANGED (30 Dec 2026): new wording from user */}
                  I am a PhD candidate in Statistical Genetics in the Department of Mathematics at IIT Hyderabad.
                  My research focuses on developing statistical methods to detect{" "}
                  <span className="text-gray-900 dark:text-gray-100 font-medium">gene–environment (G×E) interactions</span>{" "}
                  in complex traits, including joint tests across correlated phenotypes and methods that are robust
                  to different modes of genetic inheritance. I apply these methods to data from the UK Biobank. My
                  broader research interests also include G×E interactions involving multiple environmental
                  exposures, variance QTLs (vQTLs), and transcriptome-wide association studies (TWAS).
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#003366]/[0.06] dark:bg-sky-400/10 px-3.5 py-1.5 text-sm text-[#003366] dark:text-sky-300 ring-1 ring-[#003366]/15 dark:ring-sky-400/20">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Seeking postdoctoral positions from 2027
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#003366] hover:bg-[#00264d] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-gray-900 text-white px-4 py-2.5 text-sm font-medium shadow-sm transition-all hover:-translate-y-0.5"
                  >
                    <FileText className="w-4 h-4" /> CV
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-gray-300 dark:border-gray-700 hover:border-[#003366] dark:hover:border-sky-400 px-4 py-2.5 text-sm font-medium text-gray-800 dark:text-gray-200 transition-all hover:-translate-y-0.5"
                  >
                    <Mail className="w-4 h-4" /> Email
                  </a>
                  <span className="hidden sm:block w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1" />
                  {PROFILES.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="p-2 rounded-lg text-gray-500 hover:text-[#003366] dark:text-gray-400 dark:hover:text-sky-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= RESEARCH THEMES ================= */}
      <section className="max-w-5xl mx-auto px-6 py-14">
        <Reveal>
          <SectionTitle>Research</SectionTitle>
        </Reveal>
        {/* CHANGED (29 Dec 2026): 4 cards — one row on desktop, 2×2 on tablet, stacked on phone */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEMES.map((t, i) => (
            <Reveal key={t.n} delay={i * 0.07}>
              <div className="h-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#003366]/30 dark:hover:border-sky-400/30">
                <div className="font-display text-sm text-[#003366]/60 dark:text-sky-300/60 mb-2">{t.n}</div>
                <h3 className="font-display text-[1.05rem] font-semibold leading-snug text-gray-900 dark:text-gray-100 mb-2">{t.title}</h3>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= PUBLICATIONS + NEWS ================= */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Selected publications */}
          <div className="lg:col-span-2">
            <Reveal>
              <SectionTitle>Selected publications</SectionTitle>
            </Reveal>
            <ol className="space-y-7">
              {PUBLICATIONS.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06}>
                  <li className="grid grid-cols-[3.25rem_1fr] gap-4">
                    <span className="font-display text-sm text-gray-400 dark:text-gray-500 pt-0.5">{p.year}</span>
                    <div>
                      <h3 className="text-[1.02rem] font-medium leading-snug text-gray-900 dark:text-gray-100">{p.title}</h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400"><Authors text={p.authors} /></p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                        <em className="text-gray-500 dark:text-gray-400">{p.venue}</em>
                        <span className={`rounded-full px-2 py-0.5 text-xs ring-1 ${STATUS_STYLE[p.status]}`}>{p.status}</span>
                        {p.links?.map((l) => (
                          <a
                            key={l.label}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#003366] dark:text-sky-300 hover:underline underline-offset-4"
                          >
                            {l.label} <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal>
              <Link
                href="/research/publications"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-[#003366] dark:text-sky-300 group"
              >
                All publications
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          {/* News */}
          <div>
            <Reveal>
              <SectionTitle>News</SectionTitle>
            </Reveal>
            <ul className="relative border-l border-gray-200 dark:border-gray-800 ml-1.5 space-y-5">
              {NEWS.map((n, i) => (
                <Reveal key={n.text} delay={i * 0.05}>
                  <li className="pl-5 relative">
                    <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-white dark:bg-gray-900 ring-2 ring-[#003366] dark:ring-sky-300" />
                    <div className="text-xs font-semibold uppercase tracking-wide text-gray-400 dark:text-gray-500">{n.date}</div>
                    <p className="mt-0.5 text-sm leading-6 text-gray-700 dark:text-gray-300">{n.text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= FROM THE BLOG ================= */}
      {/* CHANGED (29 Dec 2026): sober list of the latest posts (updates automatically) */}
      {latestPosts.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 pb-20">
          <Reveal>
            <div className="flex items-center gap-4 mb-2">
              <h2 className="font-display text-2xl md:text-[1.7rem] font-semibold text-gray-900 dark:text-gray-100">
                From the blog
              </h2>
              <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#003366] dark:text-sky-300 group"
              >
                All posts <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <ul>
            {latestPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <li className="border-b border-gray-200 dark:border-gray-800 last:border-b-0">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid sm:grid-cols-[7.5rem_1fr_auto] items-start gap-1 sm:gap-6 py-5 -mx-4 px-4 rounded-xl transition-colors hover:bg-slate-50 dark:hover:bg-gray-800/50"
                  >
                    <time className="text-sm text-gray-400 dark:text-gray-500 sm:pt-0.5 tabular-nums">
                      {new Date(post.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </time>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100 group-hover:text-[#003366] dark:group-hover:text-sky-300 transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{post.excerpt}</p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500 whitespace-nowrap pt-0.5">
                      {post.readTime}
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#003366] dark:text-sky-300" />
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
