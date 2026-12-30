import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { Github, ExternalLink, BookOpen, Copy, Check, Quote, ChevronDown } from "lucide-react";

// CHANGED (29 Dec 2026): single MvGGE section in the new site style.
// Install, example and citation taken from the MvGGE README (github.com/SauMStats/MvGGE).

const INSTALL = `# Install remotes if not already installed
if (!require("remotes")) install.packages("remotes")

remotes::install_github("SauMStats/MvGGE")
library(MvGGE)`;

const EXAMPLE = `set.seed(123)
sim <- simulate_data(n = 1000, maf = 0.25, f = 0.2, rho = 0.2,
                     beta_g = c(0.1, 0.1), beta_ge = c(0.2, 0.2))

# Joint test of main genetic and G×E effects on two phenotypes
fit <- test_MvGGE(sim$Y1, sim$Y2, sim$G, sim$E)
summary(fit)`;

const CITATION =
  "Mishra, S., & Majumdar, A. (2025). A multi-phenotype approach to joint testing of main genetic and gene–environment interaction effects. Statistics in Medicine, 44(20–22), e70253. https://doi.org/10.1002/sim.70253";

const BIBTEX = `@article{mishra2025multiphenotype,
  author  = {Mishra, Saurabh and Majumdar, Arunabha},
  title   = {A Multi-Phenotype Approach to Joint Testing of Main Genetic and Gene--Environment Interaction Effects},
  journal = {Statistics in Medicine},
  year    = {2025},
  volume  = {44},
  number  = {20--22},
  pages   = {e70253},
  doi     = {10.1002/sim.70253}
}`;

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

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const t = document.createElement("textarea");
    t.value = text;
    document.body.appendChild(t);
    t.select();
    document.execCommand("copy");
    document.body.removeChild(t);
  }
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await copyText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className={
        "inline-flex items-center gap-1.5 text-xs font-medium transition-colors " +
        (copied ? "text-green-600 dark:text-green-400" : "text-[#003366] dark:text-sky-300 hover:underline")
      }
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{label}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[0.8rem] leading-relaxed text-gray-800 dark:text-gray-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function SubTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">{children}</h3>
  );
}

const chip =
  "inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-gray-700 px-3 py-1 text-xs font-medium " +
  "text-gray-700 dark:text-gray-300 transition-colors hover:border-[#003366]/40 hover:text-[#003366] dark:hover:border-sky-400/40 dark:hover:text-sky-300";

export default function Software() {
  const [showBib, setShowBib] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
            Software
          </h1>
        </Reveal>

        <Reveal delay={0.05}>
          <section className="mt-10 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 md:p-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-display text-2xl md:text-[1.7rem] font-semibold text-gray-900 dark:text-gray-100">MvGGE</h2>
              <span className="text-xs text-gray-400 dark:text-gray-500">R package · v1.0.0 · GPL-3</span>
            </div>
            <p className="mt-3 text-[0.97rem] leading-relaxed text-gray-700 dark:text-gray-300">
              Joint testing of main genetic and gene–environment (G×E) interaction effects across correlated
              phenotypes. Continuous phenotypes use multivariate linear regression with Wilks’ lambda; binary or
              mixed phenotypes use GEE under seemingly unrelated regressions with a Wald test.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <a href="https://github.com/SauMStats/MvGGE" target="_blank" rel="noopener noreferrer" className={chip}>
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a href="https://doi.org/10.1002/sim.70253" target="_blank" rel="noopener noreferrer" className={chip}>
                <ExternalLink className="h-3.5 w-3.5" />
                Paper
              </a>
              <Link href="/blog/gene-environment-interaction-basics#two-directions-from-my-own-work" className={chip}>
                <BookOpen className="h-3.5 w-3.5" />
                Blog
              </Link>
            </div>

            <div className="mt-8">
              <SubTitle>Install</SubTitle>
              <CodeBlock label="R" code={INSTALL} />
            </div>

            {/* HIDDEN (30 Dec 2026): quick example commented out on request
            <div className="mt-8">
              <SubTitle>Quick example</SubTitle>
              <CodeBlock label="R" code={EXAMPLE} />
            </div> */}

            <div className="mt-8">
              <SubTitle>Cite</SubTitle>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{CITATION}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <CopyButton text={CITATION} />
                <button
                  type="button"
                  onClick={() => setShowBib((s) => !s)}
                  aria-expanded={showBib}
                  className={chip}
                >
                  <Quote className="h-3.5 w-3.5" />
                  BibTeX
                  <ChevronDown className={"h-3.5 w-3.5 transition-transform " + (showBib ? "rotate-180" : "")} />
                </button>
              </div>
              {showBib && (
                <div className="mt-3">
                  <CodeBlock label="BibTeX" code={BIBTEX} />
                </div>
              )}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}

// ===== PREVIOUS VERSION (before 29 Dec 2026 redesign), kept for reference =====
// import { Github, Package } from "lucide-react";
//
// export default function Software() {
//   return (
//     <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
//       <div className="max-w-4xl mx-auto px-6">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
//             Software & Code
//           </h1>
//           <p className="text-xl text-academic-gray dark:text-gray-400">
//             Open-source software, R packages, and code repositories
//              {/* for statistical genetics */}
//           </p>
//         </div>
//
//         {/* Software Packages */}
//         <section className="mb-10">
//           <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-8">
//             R Packages
//           </h2>
//
//           <div className="space-y-6">
//             {/* Example Package 1 */}
//             <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-lg transition-shadow">
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex items-center">
//                   <Package className="w-6 h-6 text-blue-600 mr-3" />
//                   <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
//                     MvGGE
//                   </h3>
//                 </div>
//                 <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-sm rounded-full">
//                   R Package
//                 </span>
//               </div>
//
//               <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
//                 R package for multi-phenotype joint testing of genetic main and G×E interaction effects.
//               </p>
//
//               <div className="flex flex-wrap gap-2 mb-4">
//                 <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
//                   GWAS
//                 </span>
//                 <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
//                   Gene-Environment Interactions
//                 </span>
//                 <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
//                   Joint Testing
//                 </span>
//               </div>
//
//               <div className="flex flex-wrap gap-4 text-sm">
//                 <a
//                   href="https://github.com/SauMStats/MvGGE"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
//                 >
//                   <Github className="w-4 h-4 mr-1" />
//                   GitHub
//                 </a>
//                 {/* <a
//                   href="#"
//                   className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
//                 >
//                   <ExternalLink className="w-4 h-4 mr-1" />
//                   Documentation
//                 </a> */}
//                 {/* <a
//                   href="#"
//                   className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
//                 >
//                   <Download className="w-4 h-4 mr-1" />
//                   Install
//                 </a> */}
//               </div>
//             </div>
//
//             {/* Add more packages here */}
//           </div>
//         </section>
//
//         {/* Installation Instructions */}
//         <section className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
//           {/* <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
//             Installation
//           </h2> */}
//
//           <div className="space-y-6">
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
//                 Installing MvGGE
//               </h3>
//               <pre className="bg-gray-100 border border-gray-300 text-gray-900 p-4 rounded-lg overflow-x-auto text-sm leading-relaxed font-mono">
//                 <code>{`# Install remotes if not already installed
// if (!require("remotes")) install.packages("remotes")
//
// remotes::install_github("SauMStats/MvGGE")
//
// # Load the package
// library(MvGGE)`}</code>
//               </pre>
//             </div>
//
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
//                 Citation
//               </h3>
//               <p className="text-gray-600 dark:text-gray-300 text-sm">
//                 If you use this software in your research, please cite:
//               </p>
//               <div className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 mt-3">
//                 <p className="text-gray-700 dark:text-gray-300 text-sm font-mono">
//                   Mishra S, Majumdar A (2025). "A Multi-Phenotype Approach to Joint Testing of Main 
//                   Genetic and Gene–Environment Interaction Effects." Statistics in Medicine, 44(20–22), 
//                   e70253. doi: 10.1002/sim.70253
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>
//
//
//         {/* REMOVED (29 Dec 2026): placeholder "GWAS-Pipeline" and "TWAS-Tools" cards — links did not go to GitHub.
//             Add real repositories here when they are public. */}
//         <div className="mb-16" />
//
//         {/* Contributing Section */}
//         {/* <section className="mt-16 text-center">
//           <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
//             Contributions Welcome
//           </h2>
//           <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
//             These tools are open-source and community-driven. Contributions, bug reports, 
//             and feature requests are welcome on GitHub.
//           </p>
//           <a
//             href="https://github.com/SauMStats"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
//           >
//             <Github className="w-5 h-5 mr-2" />
//             Visit GitHub Profile
//           </a>
//         </section> */}
//       </div>
//     </div>
//   );
// }
