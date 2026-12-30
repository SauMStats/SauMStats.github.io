import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github, BookOpen, Quote, Copy, Check, ChevronDown } from "lucide-react";

// CHANGED (29 Dec 2026): data-driven list in the new site style.
// To add a paper: add an entry to PAPERS (and its BibTeX to client/public/publications.bib).
type Status = "Published" | "Preprint" | "Under review" | "Under revision";
type Paper = {
  year: string;
  title: string;
  authors: string[]; // first entry that equals ME is shown in bold
  venue?: string;
  status: Status;
  keyResult: string;
  summary?: string;
  links: { label: string; href: string; kind: "doi" | "code" | "blog" }[];
  bibtex?: string;
};

const ME = "Saurabh Mishra";

const PAPERS: Paper[] = [
  {
    year: "2025",
    title: "A multi-phenotype approach to joint testing of main genetic and gene–environment interaction effects",
    authors: [ME, "Arunabha Majumdar"],
    venue: "Statistics in Medicine 44(20–22), e70253",
    status: "Published",
    keyResult:
      "Joint test of genetic main and G×E effects across correlated phenotypes; finds UK Biobank lipid loci missed by single-phenotype tests.",
    summary:
      "A framework for jointly testing genetic main effects and G×E interaction effects across multiple correlated phenotypes, using general linear hypothesis testing, GEE and seemingly unrelated regressions. Applied to UK Biobank lipid traits with sleep-related exposures, it identified loci not detected by single-phenotype or marginal tests. Implemented in the R package MvGGE.",
    links: [
      { label: "DOI", href: "https://doi.org/10.1002/sim.70253", kind: "doi" },
      { label: "Code", href: "https://github.com/saumstats/MvGGE", kind: "code" },
      { label: "Blog", href: "/blog/gene-environment-interaction-basics#two-directions-from-my-own-work", kind: "blog" },
    ],
    bibtex: `@article{mishra2025multiphenotype,
  author  = {Mishra, Saurabh and Majumdar, Arunabha},
  title   = {A Multi-Phenotype Approach to Joint Testing of Main Genetic and Gene--Environment Interaction Effects},
  journal = {Statistics in Medicine},
  year    = {2025},
  volume  = {44},
  number  = {20--22},
  pages   = {e70253},
  doi     = {10.1002/sim.70253}
}`,
  },
  {
    year: "2026",
    title: "Testing for gene–environment (G×E) interaction using p-value aggregation identifies many G×E loci",
    authors: [ME, "R. R. Patra", "A. S. Reddy", "Abhijit Mandal", "Arunabha Majumdar"],
    venue: "bioRxiv (2026), under review",
    status: "Preprint",
    keyResult: "82 G×E loci for HbA1c with smoking in UK Biobank, compared with 24 from the standard additive test.",
    summary:
      "GETAP is a genome-wide G×E test that combines tests under additive, dominant and recessive genetic models by Cauchy p-value aggregation, so that power is retained when the true genetic model is not additive. In UK Biobank, GETAP identified 82 independent G×E loci for HbA1c with cumulative smoking exposure at 5% FDR, compared with 24 loci for the standard additive-model test.",
    links: [
      { label: "bioRxiv", href: "https://doi.org/10.64898/2026.02.24.707798", kind: "doi" },
      { label: "Blog", href: "/blog/gene-environment-interaction-basics#two-directions-from-my-own-work", kind: "blog" },
    ],
    bibtex: `@article{mishra2026getap,
  author  = {Mishra, Saurabh and Patra, R. R. and Reddy, A. S. and Mandal, Abhijit and Majumdar, Arunabha},
  title   = {Testing for Gene--Environment ({G}$\\times\${E}) Interaction Using P-value Aggregation Identifies Many {G}$\\times\${E} Loci},
  journal = {bioRxiv},
  year    = {2026},
  doi     = {10.64898/2026.02.24.707798},
  note    = {Preprint}
}`,
  },
  {
    year: "2026",
    title: "Variance quantitative trait loci in human genetics: a framework for gene–environment interaction and phenotypic plasticity",
    authors: [ME, "Arunabha Majumdar"],
    status: "Under revision",
    keyResult: "A framework relating variance QTLs (vQTLs) to G×E interaction and phenotypic plasticity.",
    links: [],
  },
];

const STATUS_STYLE: Record<Status, { edge: string; pill: string }> = {
  Published: {
    edge: "border-l-blue-500 dark:border-l-blue-400",
    pill: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  },
  Preprint: {
    edge: "border-l-yellow-400 dark:border-l-yellow-500",
    pill: "bg-yellow-50 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
  "Under review": {
    edge: "border-l-yellow-400 dark:border-l-yellow-500",
    pill: "bg-yellow-50 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
  "Under revision": {
    edge: "border-l-yellow-400 dark:border-l-yellow-500",
    pill: "bg-yellow-50 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
  },
};

const LINK_ICON = { doi: ExternalLink, code: Github, blog: BookOpen };

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

const chip =
  "inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs font-medium " +
  "text-gray-700 dark:text-gray-300 transition-colors hover:border-[#003366]/40 hover:text-[#003366] dark:hover:border-sky-400/40 dark:hover:text-sky-300";

function PaperEntry({ paper }: { paper: Paper }) {
  const [open, setOpen] = useState<"summary" | "cite" | null>(null);
  const [copied, setCopied] = useState(false);
  const style = STATUS_STYLE[paper.status];

  const copy = async () => {
    if (!paper.bibtex) return;
    try {
      await navigator.clipboard.writeText(paper.bibtex);
    } catch {
      const t = document.createElement("textarea");
      t.value = paper.bibtex;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggle = (what: "summary" | "cite") => setOpen((o) => (o === what ? null : what));

  return (
    <div className="grid sm:grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 gap-y-1">
      <div className="pt-6 text-sm font-medium tabular-nums text-gray-400 dark:text-gray-500">{paper.year}</div>
      <article
        className={
          "rounded-2xl border border-gray-200 dark:border-gray-800 border-l-4 bg-white dark:bg-gray-900 p-6 md:p-7 " +
          "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg " +
          style.edge
        }
      >
        <span className={"inline-block rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold " + style.pill}>
          {paper.status}
        </span>
        <h2 className="font-display mt-3 text-lg md:text-xl font-semibold leading-snug text-gray-900 dark:text-gray-100">
          {paper.title}
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {paper.authors.map((a, i) => (
            <span key={a}>
              {i > 0 && ", "}
              {a === ME ? <span className="font-semibold text-gray-900 dark:text-gray-100">{a}</span> : a}
            </span>
          ))}
        </p>
        {paper.venue && <p className="mt-1 text-sm italic text-gray-500 dark:text-gray-500">{paper.venue}</p>}

        <p className="mt-4 text-[0.97rem] leading-relaxed text-gray-700 dark:text-gray-300">{paper.keyResult}</p>

        <div className={(paper.links.length || paper.bibtex || paper.summary ? "mt-5 " : "") + "flex flex-wrap gap-2"}>
          {paper.links.map((l) => {
            const Icon = LINK_ICON[l.kind];
            return l.href.startsWith("/") ? (
              <Link key={l.label} href={l.href} className={chip}>
                <Icon className="h-3.5 w-3.5" />
                {l.label}
              </Link>
            ) : (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={chip}>
                <Icon className="h-3.5 w-3.5" />
                {l.label}
              </a>
            );
          })}
          {paper.bibtex && (
            <button type="button" onClick={() => toggle("cite")} aria-expanded={open === "cite"} className={chip}>
              <Quote className="h-3.5 w-3.5" />
              Cite
            </button>
          )}
          {paper.summary && (
            <button type="button" onClick={() => toggle("summary")} aria-expanded={open === "summary"} className={chip}>
              Summary
              <ChevronDown className={"h-3.5 w-3.5 transition-transform " + (open === "summary" ? "rotate-180" : "")} />
            </button>
          )}
        </div>

        {open === "summary" && paper.summary && (
          <p className="mt-4 border-t border-gray-100 dark:border-gray-800 pt-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {paper.summary}
          </p>
        )}

        {open === "cite" && paper.bibtex && (
          <div className="mt-4 rounded-xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700">
              <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">BibTeX</span>
              <button
                type="button"
                onClick={copy}
                className={
                  "inline-flex items-center gap-1.5 text-xs font-medium transition-colors " +
                  (copied ? "text-green-600 dark:text-green-400" : "text-[#003366] dark:text-sky-300 hover:underline")
                }
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto px-4 py-3 text-xs leading-relaxed text-gray-700 dark:text-gray-300">
              {paper.bibtex}
            </pre>
          </div>
        )}
      </article>
    </div>
  );
}

export default function Publications() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            Publications
          </h1>
        </Reveal>

        <section className="mt-10 space-y-6">
          {PAPERS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <PaperEntry paper={p} />
            </Reveal>
          ))}
        </section>

        <Reveal>
          <p className="mt-12 text-sm text-gray-500 dark:text-gray-400">
            Full list on{" "}
            <a
              href="https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#003366] dark:text-sky-300 hover:underline"
            >
              Google Scholar
            </a>{" "}
            ·{" "}
            <a
              href="https://orcid.org/0009-0001-3832-4305"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#003366] dark:text-sky-300 hover:underline"
            >
              ORCID
            </a>{" "}
            ·{" "}
            <a href="/publications.bib" download className="font-medium text-[#003366] dark:text-sky-300 hover:underline">
              BibTeX (all)
            </a>
          </p>
        </Reveal>
      </div>
    </div>
  );
}

// ===== PREVIOUS VERSION (before 29 Dec 2026 redesign), kept for reference =====
// import { ExternalLink, Code } from "lucide-react";
//
// export default function Publications() {
//   return (
//     /* CHANGED: Added dark:bg-gray-900 */
//     <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
//       <div className="max-w-4xl mx-auto px-6">
//
//         {/* Header */}
//         <div className="text-center mb-16">
//           {/* CHANGED: Added dark:text-gray-100 */}
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
//             Publications
//           </h1>
//           {/* CHANGED: Added dark:text-gray-400 */}
//           <p className="text-xl text-academic-gray dark:text-gray-400">
//             Journal articles, preprints and manuscripts
//           </p>
//         </div>
//
//         {/* Publications */}
//         <section className="space-y-8">
//
//           {/* Published Paper */}
//           {/* CHANGED: Added dark:bg-gray-800 dark:border-gray-700 */}
//           <div className="bg-academic-light dark:bg-gray-800 border-l-4 border-academic-blue dark:border-gray-700 p-8 rounded-r-lg">
//
//             {/* CHANGED: Added dark:text-gray-100 */}
//             <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
//               A Multi-Phenotype Approach to Joint Testing of Main Genetic and
//               Gene–Environment Interaction Effects
//             </h2>
//
//             {/* CHANGED: Added dark:text-gray-400 */}
//             <p className="text-academic-gray dark:text-gray-400 mb-2">
//               <span className="font-medium">Saurabh Mishra</span>, Arunabha Majumdar
//             </p>
//
//             {/* CHANGED: Added dark:text-gray-500 */}
//             <p className="text-sm text-gray-500 dark:text-gray-500 mb-1">
//               <em>
//                 Statistics in Medicine, Volume 44, Issues 20–22 (2025), e70253
//               </em>
//             </p>
//
//             {/* Journal badge */}
//             <span className="inline-block px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full mb-4">
//               Published
//             </span>
//
//             {/* CHANGED: Added dark:text-gray-300 */}
//             <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
//               {/* CHANGED (29 Dec 2026): description aligned with CV wording */}
//               A framework for jointly testing genetic main effects and G×E interaction
//               effects across multiple correlated phenotypes, using general linear
//               hypothesis testing, GEE and seemingly unrelated regressions. Applied to
//               UK Biobank lipid traits with sleep-related exposures, it identified loci
//               not detected by single-phenotype or marginal tests. Implemented in the
//               R package MvGGE.
//             </p>
//
//             {/* Links */}
//             <div className="flex flex-wrap gap-6 text-sm">
//               <a
//                 href="https://doi.org/10.1002/sim.70253"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200"
//               >
//                 <ExternalLink className="w-4 h-4 mr-1" />
//                 DOI
//               </a>
//
//               <a
//                 href="https://scholar.googleusercontent.com/scholar.bib?q=info:oGwl1mZ_SM0J:scholar.google.com/&output=citation&scisdr=Cn1nDsW2EJWSxRaAc1c:AHkA5jQAAAAAaYSGa1eNsS9e-idGyLnvssJzybE&scisig=AHkA5jQAAAAAaYSGa4F-P4rCtnWNt4xsjUq0zGQ&scisf=4&ct=citation&cd=-1&hl=en"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200"
//               >
//                 <Code className="w-4 h-4 mr-1" />
//                 BibTeX
//               </a>
//             </div>
//           </div>
//
//           {/* Preprint - GETAP */}
//           <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-400 dark:border-yellow-600 p-8 rounded-r-lg">
//
//             {/* CHANGED (29 Dec 2026): title and full author list corrected to match the preprint / CV */}
//             <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
//               Testing for Gene–Environment (G×E) Interaction Using P-value Aggregation
//               Identifies Many G×E Loci
//             </h2>
//
//             <p className="text-academic-gray dark:text-gray-400 mb-2">
//               <span className="font-medium">Saurabh Mishra</span>, R. R. Patra, A. S. Reddy,
//               Abhijit Mandal, Arunabha Majumdar
//             </p>
//
//             <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
//               <em>bioRxiv (2026), under review</em>
//             </p>
//
//             {/* Preprint badge */}
//             <span className="inline-block px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 text-xs rounded-full mb-4">
//               Preprint
//             </span>
//
//             <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
//               GETAP is a genome-wide G×E test that combines tests under additive, dominant
//               and recessive genetic models by Cauchy p-value aggregation, so that power is
//               retained when the true genetic model is not additive. In UK Biobank, GETAP
//               identified 82 independent G×E loci for HbA1c with cumulative smoking exposure
//               at 5% FDR, compared with 24 loci for the standard additive-model test.
//             </p>
//
//             {/* Links */}
//             <div className="flex flex-wrap gap-6 text-sm">
//               <a
//                 href="https://doi.org/10.64898/2026.02.24.707798"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200"
//               >
//                 <ExternalLink className="w-4 h-4 mr-1" />
//                 bioRxiv
//               </a>
//             </div>
//           </div>
//
//           {/* ADDED (29 Dec 2026): vQTL manuscript (under revision, from CV) */}
//           <div className="bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-yellow-400 dark:border-yellow-600 p-8 rounded-r-lg">
//
//             <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
//               Variance Quantitative Trait Loci in Human Genetics: A Framework for
//               Gene–Environment Interaction and Phenotypic Plasticity
//             </h2>
//
//             <p className="text-academic-gray dark:text-gray-400 mb-2">
//               <span className="font-medium">Saurabh Mishra</span>, Arunabha Majumdar
//             </p>
//
//             <span className="inline-block px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 text-xs rounded-full mb-4">
//               Under revision
//             </span>
//
//             <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
//               A framework paper on variance QTLs (vQTLs) in human genetics, relating them to
//               G×E interaction and phenotypic plasticity.
//             </p>
//           </div>
//
//         </section>
//
//         {/* External Profiles */}
//         {/* CHANGED: Added dark:bg-gray-800 */}
//         <section className="mt-16 bg-academic-light dark:bg-gray-800 rounded-xl p-8">
//           {/* CHANGED: Added dark:text-gray-100 */}
//           <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
//             Academic Profiles
//           </h2>
//
//           <div className="grid md:grid-cols-2 gap-6">
//             {/* CHANGED: Added dark:bg-gray-700 dark:border-gray-600 */}
//             <a
//               href="https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center p-4 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow duration-200"
//             >
//               <ExternalLink className="w-6 h-6 text-blue-600 mr-4" />
//               <div>
//                 {/* CHANGED: Added dark:text-gray-100 */}
//                 <h3 className="font-semibold text-gray-900 dark:text-gray-100">Google Scholar</h3>
//                 {/* CHANGED: Added dark:text-gray-300 */}
//                 <p className="text-gray-600 dark:text-gray-300 text-sm">
//                   Citation metrics and publications
//                 </p>
//               </div>
//             </a>
//
//             <a
//               href="https://orcid.org/0009-0001-3832-4305"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center p-4 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow duration-200"
//             >
//               <ExternalLink className="w-6 h-6 text-green-600 mr-4" />
//               <div>
//                 <h3 className="font-semibold text-gray-900 dark:text-gray-100">ORCID</h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-sm">
//                   Persistent researcher identifier
//                 </p>
//               </div>
//             </a>
//           </div>
//         </section>
//
//       </div>
//     </div>
//   );
// }


// import { ExternalLink, Download, Code, Database } from "lucide-react";

// export default function Publications() {
//   return (
//     <div className="min-h-screen bg-white py-16">
//       <div className="max-w-4xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-publications-heading">
//             Publications
//           </h1>
//           <p className="text-xl text-academic-gray" data-testid="text-publications-subtitle">
//             Peer-reviewed papers, preprints, and research contributions
//           </p>
//         </div>

//         {/* Publication Statistics */}
//         <section className="mb-16" data-testid="section-stats">
//           <div className="bg-academic-light rounded-xl p-8">
//             <div className="grid md:grid-cols-4 gap-8 text-center">
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">24</div>
//                 <div className="text-gray-600">Total Papers</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">1,247</div>
//                 <div className="text-gray-600">Citations</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">18</div>
//                 <div className="text-gray-600">h-index</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">12</div>
//                 <div className="text-gray-600">Collaborators</div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Recent Publications */}
//         <section className="mb-16" data-testid="section-recent">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Recent Publications (2023-2024)</h2>
//           <div className="space-y-8">
//             {/* Publication 1 - Featured */}
//             <div className="bg-academic-light border-l-4 border-academic-blue p-8 rounded-r-lg">
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                     Interpretable Neural Architecture Search for Medical Image Analysis
//                   </h3>
//                   <p className="text-academic-gray mb-2">
//                     <span className="font-medium">Sarah Chen</span>, Michael Johnson, Lisa Wang
//                   </p>
//                   <p className="text-sm text-gray-500 mb-3">
//                     <em>Advances in Neural Information Processing Systems (NeurIPS 2023)</em>
//                   </p>
//                 </div>
//                 <div className="flex flex-col space-y-2 ml-4">
//                   <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full text-center">Outstanding Paper</span>
//                   <span className="px-3 py-1 bg-academic-blue text-white text-xs rounded-full text-center">Top Venue</span>
//                 </div>
//               </div>
//               <p className="text-gray-600 leading-relaxed mb-4">
//                 We present a novel approach to neural architecture search that provides interpretable explanations for architectural choices while maintaining competitive performance on medical imaging tasks. Our method introduces interpretability constraints into the search process, enabling healthcare professionals to understand and trust automated network design decisions.
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-pdf">
//                   <Download className="w-4 h-4 mr-1" />
//                   PDF
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-code">
//                   <Code className="w-4 h-4 mr-1" />
//                   Code
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-data">
//                   <Database className="w-4 h-4 mr-1" />
//                   Dataset
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-bibtex">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   BibTeX
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* External Links */}
//         <section className="mt-16 bg-academic-light rounded-xl p-8" data-testid="section-profiles">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Academic Profiles</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             <a href="https://scholar.google.com" className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow duration-200" data-testid="link-google-scholar">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
//                 <ExternalLink className="w-6 h-6 text-blue-600" />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900">Google Scholar</h3>
//                 <p className="text-gray-600 text-sm">Citation metrics & papers</p>
//               </div>
//             </a>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }













// import { ExternalLink, Code } from "lucide-react";

// export default function Publications() {
//   return (
//     /* CHANGED: Added dark:bg-gray-900 */
//     <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
//       <div className="max-w-4xl mx-auto px-6">

//         {/* Header */}
//         <div className="text-center mb-16">
//           {/* CHANGED: Added dark:text-gray-100 */}
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4">
//             Publications
//           </h1>
//           {/* CHANGED: Added dark:text-gray-400 */}
//           <p className="text-xl text-academic-gray dark:text-gray-400">
//             Peer-reviewed journal articles
//           </p>
//         </div>

//         {/* Publication */}
//         <section>
//           {/* CHANGED: Added dark:bg-gray-800 dark:border-gray-700 */}
//           <div className="bg-academic-light dark:bg-gray-800 border-l-4 border-academic-blue dark:border-gray-700 p-8 rounded-r-lg">

//             {/* CHANGED: Added dark:text-gray-100 */}
//             <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
//               A Multi-Phenotype Approach to Joint Testing of Main Genetic and
//               Gene–Environment Interaction Effects
//             </h2>

//             {/* CHANGED: Added dark:text-gray-400 */}
//             <p className="text-academic-gray dark:text-gray-400 mb-2">
//               <span className="font-medium">Saurabh Mishra</span>, Arunabha Majumdar
//             </p>

//             {/* CHANGED: Added dark:text-gray-500 */}
//             <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
//               <em>
//                 Statistics in Medicine, Volume 44, Issues 20–22 (2025), e70253
//               </em>
//             </p>

//             {/* CHANGED: Added dark:text-gray-300 */}
//             <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
//               This paper proposes a unified multivariate framework for joint
//               testing of main genetic effects and gene–environment interactions
//               across multiple correlated phenotypes. The proposed approach
//               improves power and interpretability in large-scale genetic studies,
//               particularly in settings involving complex traits and
//               gene–environment interplay.
//             </p>

//             {/* Links */}
//             <div className="flex flex-wrap gap-6 text-sm">
//               <a
//                 href="https://doi.org/10.1002/sim.70253"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200"
//               >
//                 <ExternalLink className="w-4 h-4 mr-1" />
//                 DOI
//               </a>

//               <a
//                 href="https://scholar.googleusercontent.com/scholar.bib?q=info:oGwl1mZ_SM0J:scholar.google.com/&output=citation&scisdr=Cn1nDsW2EJWSxRaAc1c:AHkA5jQAAAAAaYSGa1eNsS9e-idGyLnvssJzybE&scisig=AHkA5jQAAAAAaYSGa4F-P4rCtnWNt4xsjUq0zGQ&scisf=4&ct=citation&cd=-1&hl=en"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200"
//               >
//                 <Code className="w-4 h-4 mr-1" />
//                 BibTeX
//               </a>
//             </div>
//           </div>
//         </section>

//         {/* External Profiles */}
//         {/* CHANGED: Added dark:bg-gray-800 */}
//         <section className="mt-16 bg-academic-light dark:bg-gray-800 rounded-xl p-8">
//           {/* CHANGED: Added dark:text-gray-100 */}
//           <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
//             Academic Profiles
//           </h2>

//           <div className="grid md:grid-cols-2 gap-6">
//             {/* CHANGED: Added dark:bg-gray-700 dark:border-gray-600 */}
//             <a
//               href="https://scholar.google.com"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center p-4 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow duration-200"
//             >
//               <ExternalLink className="w-6 h-6 text-blue-600 mr-4" />
//               <div>
//                 {/* CHANGED: Added dark:text-gray-100 */}
//                 <h3 className="font-semibold text-gray-900 dark:text-gray-100">Google Scholar</h3>
//                 {/* CHANGED: Added dark:text-gray-300 */}
//                 <p className="text-gray-600 dark:text-gray-300 text-sm">
//                   Citation metrics and publications
//                 </p>
//               </div>
//             </a>

//             <a
//               href="https://orcid.org"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center p-4 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow duration-200"
//             >
//               <ExternalLink className="w-6 h-6 text-green-600 mr-4" />
//               <div>
//                 <h3 className="font-semibold text-gray-900 dark:text-gray-100">ORCID</h3>
//                 <p className="text-gray-600 dark:text-gray-300 text-sm">
//                   Persistent researcher identifier
//                 </p>
//               </div>
//             </a>
//           </div>
//         </section>

//       </div>
//     </div>
//   );
// }






// import { ExternalLink, Download, Code, Database } from "lucide-react";

// export default function Publications() {
//   return (
//     <div className="min-h-screen bg-white py-16">
//       <div className="max-w-4xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-publications-heading">
//             Publications
//           </h1>
//           <p className="text-xl text-academic-gray" data-testid="text-publications-subtitle">
//             Peer-reviewed papers, preprints, and research contributions
//           </p>
//         </div>

//         {/* Publication Statistics */}
//         <section className="mb-16" data-testid="section-stats">
//           <div className="bg-academic-light rounded-xl p-8">
//             <div className="grid md:grid-cols-4 gap-8 text-center">
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">24</div>
//                 <div className="text-gray-600">Total Papers</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">1,247</div>
//                 <div className="text-gray-600">Citations</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">18</div>
//                 <div className="text-gray-600">h-index</div>
//               </div>
//               <div>
//                 <div className="text-3xl font-bold text-academic-blue mb-2">12</div>
//                 <div className="text-gray-600">Collaborators</div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Recent Publications */}
//         <section className="mb-16" data-testid="section-recent">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Recent Publications (2023-2024)</h2>
//           <div className="space-y-8">
//             {/* Publication 1 - Featured */}
//             <div className="bg-academic-light border-l-4 border-academic-blue p-8 rounded-r-lg">
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex-1">
//                   <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                     Interpretable Neural Architecture Search for Medical Image Analysis
//                   </h3>
//                   <p className="text-academic-gray mb-2">
//                     <span className="font-medium">Sarah Chen</span>, Michael Johnson, Lisa Wang
//                   </p>
//                   <p className="text-sm text-gray-500 mb-3">
//                     <em>Advances in Neural Information Processing Systems (NeurIPS 2023)</em>
//                   </p>
//                 </div>
//                 <div className="flex flex-col space-y-2 ml-4">
//                   <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full text-center">Outstanding Paper</span>
//                   <span className="px-3 py-1 bg-academic-blue text-white text-xs rounded-full text-center">Top Venue</span>
//                 </div>
//               </div>
//               <p className="text-gray-600 leading-relaxed mb-4">
//                 We present a novel approach to neural architecture search that provides interpretable explanations for architectural choices while maintaining competitive performance on medical imaging tasks. Our method introduces interpretability constraints into the search process, enabling healthcare professionals to understand and trust automated network design decisions.
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-pdf">
//                   <Download className="w-4 h-4 mr-1" />
//                   PDF
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-code">
//                   <Code className="w-4 h-4 mr-1" />
//                   Code
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-data">
//                   <Database className="w-4 h-4 mr-1" />
//                   Dataset
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub1-bibtex">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   BibTeX
//                 </a>
//               </div>
//             </div>

//             {/* Publication 2 */}
//             <div className="border-l-4 border-gray-300 pl-6 py-4">
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                 Fairness-Aware Deep Learning for Healthcare Applications
//               </h3>
//               <p className="text-academic-gray mb-3">
//                 <span className="font-medium">Sarah Chen</span>, David Rodriguez, Emily Zhang
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>Journal of Medical Internet Research (JMIR 2023)</em> • Impact Factor: 7.076
//               </p>
//               <p className="text-gray-600 leading-relaxed mb-4">
//                 This work addresses algorithmic bias in healthcare AI systems by developing fairness-aware training methods that ensure equitable outcomes across demographic groups. We propose novel fairness metrics specifically designed for medical applications and demonstrate their effectiveness across multiple healthcare datasets.
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub2-pdf">
//                   <Download className="w-4 h-4 mr-1" />
//                   PDF
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub2-supplementary">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   Supplementary
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub2-bibtex">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   BibTeX
//                 </a>
//               </div>
//             </div>

//             {/* Publication 3 */}
//             <div className="border-l-4 border-gray-300 pl-6 py-4">
//               <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                 Climate Pattern Recognition Using Transformer Networks
//               </h3>
//               <p className="text-academic-gray mb-3">
//                 Robert Kim, <span className="font-medium">Sarah Chen</span>, Maria Gonzalez
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>Nature Climate Change (2023)</em> • Impact Factor: 29.3
//               </p>
//               <p className="text-gray-600 leading-relaxed mb-4">
//                 We demonstrate how transformer architectures can be adapted for climate data analysis, achieving state-of-the-art performance in weather pattern recognition tasks. Our approach enables better long-term climate predictions and supports climate change impact assessment.
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub3-pdf">
//                   <Download className="w-4 h-4 mr-1" />
//                   PDF
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub3-data">
//                   <Database className="w-4 h-4 mr-1" />
//                   Dataset
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-pub3-bibtex">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   BibTeX
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Preprints */}
//         <section className="mb-16" data-testid="section-preprints">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Preprints & Under Review</h2>
//           <div className="space-y-6">
//             <div className="bg-yellow-50 border-l-4 border-yellow-400 pl-6 py-4">
//               <div className="flex items-center justify-between mb-2">
//                 <h3 className="text-xl font-semibold text-gray-900">
//                   Automated Fairness Testing for Machine Learning Systems
//                 </h3>
//                 <span className="px-3 py-1 bg-yellow-200 text-yellow-800 text-xs rounded-full">Under Review</span>
//               </div>
//               <p className="text-academic-gray mb-3">
//                 <span className="font-medium">Sarah Chen</span>, Alex Rodriguez, Jennifer Liu
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>Submitted to International Conference on Machine Learning (ICML 2024)</em>
//               </p>
//               <p className="text-gray-600 leading-relaxed mb-4">
//                 We propose an automated testing framework for evaluating fairness in machine learning systems across multiple demographic attributes and fairness definitions. Our approach provides comprehensive bias detection with minimal human intervention.
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-preprint1-arxiv">
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   arXiv
//                 </a>
//                 <a href="#" className="flex items-center text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-preprint1-code">
//                   <Code className="w-4 h-4 mr-1" />
//                   Code
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Earlier Publications */}
//         <section data-testid="section-earlier">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-8">Selected Earlier Publications (2020-2022)</h2>
//           <div className="space-y-6">
//             <div className="border-l-4 border-gray-300 pl-6 py-3">
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                 Efficient Neural Architecture Search via Parameter Sharing
//               </h3>
//               <p className="text-academic-gray mb-2">
//                 <span className="font-medium">Sarah Chen</span>, David Park
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>International Conference on Machine Learning (ICML 2022)</em>
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-icml2022-pdf">PDF</a>
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-icml2022-code">Code</a>
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-icml2022-bibtex">BibTeX</a>
//               </div>
//             </div>

//             <div className="border-l-4 border-gray-300 pl-6 py-3">
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                 Understanding Bias in Medical AI: A Comprehensive Survey
//               </h3>
//               <p className="text-academic-gray mb-2">
//                 Michael Brown, <span className="font-medium">Sarah Chen</span>, Lisa Thompson
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>AI in Medicine (2021)</em>
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-survey-pdf">PDF</a>
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-survey-bibtex">BibTeX</a>
//               </div>
//             </div>

//             <div className="border-l-4 border-gray-300 pl-6 py-3">
//               <h3 className="text-lg font-semibold text-gray-900 mb-2">
//                 Deep Learning for Climate Data Analysis: Challenges and Opportunities
//               </h3>
//               <p className="text-academic-gray mb-2">
//                 <span className="font-medium">Sarah Chen</span>, Robert Kim, Maria Gonzalez
//               </p>
//               <p className="text-sm text-gray-500 mb-3">
//                 <em>Environmental Data Science (2020)</em>
//               </p>
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-climate-pdf">PDF</a>
//                 <a href="#" className="text-academic-blue hover:text-blue-700 transition-colors duration-200" data-testid="link-climate-bibtex">BibTeX</a>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* External Links */}
//         <section className="mt-16 bg-academic-light rounded-xl p-8" data-testid="section-profiles">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-6">Academic Profiles</h2>
//           <div className="grid md:grid-cols-3 gap-6">
//             <a href="https://scholar.google.com" className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow duration-200" data-testid="link-google-scholar">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
//                 <ExternalLink className="w-6 h-6 text-blue-600" />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900">Google Scholar</h3>
//                 <p className="text-gray-600 text-sm">Citation metrics & papers</p>
//               </div>
//             </a>
            
//             <a href="https://orcid.org" className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow duration-200" data-testid="link-orcid">
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
//                 <ExternalLink className="w-6 h-6 text-green-600" />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900">ORCID</h3>
//                 <p className="text-gray-600 text-sm">Research identifier</p>
//               </div>
//             </a>
            
//             <a href="https://dblp.org" className="flex items-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow duration-200" data-testid="link-dblp">
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
//                 <ExternalLink className="w-6 h-6 text-purple-600" />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-gray-900">DBLP</h3>
//                 <p className="text-gray-600 text-sm">Computer science bibliography</p>
//               </div>
//             </a>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }
