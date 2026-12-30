import { type ReactNode } from "react";
import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { FileText, Mail, ArrowRight } from "lucide-react";
import { SiGooglescholar, SiOrcid, SiGithub, SiLinkedin } from "react-icons/si";

// CHANGED (30 Dec 2026): Bio redesigned in the new site style: sticky profile column,
// shorter background, education timeline, interests as tags, awards from the CV,
// methods & tools line and a "Beyond research" note.

const CV_URL = "https://drive.google.com/file/d/1t7nO_QstDtx6oqECeS6pbrfT-PowkZOY/view?usp=sharing";
const EMAIL = "saurabh.iith.stats@gmail.com";

const PROFILES = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en", Icon: SiGooglescholar },
  { label: "ORCID", href: "https://orcid.org/0009-0001-3832-4305", Icon: SiOrcid },
  { label: "GitHub", href: "https://github.com/SauMStats", Icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-mishra-814970240/", Icon: SiLinkedin },
];

const EDUCATION = [
  {
    years: "2021 – present",
    degree: "PhD in Statistical Genetics",
    school: "Indian Institute of Technology Hyderabad",
    extra: (
      <>
        Thesis: <em>Statistical Methods for Detecting Gene–Environment Interactions: Multi-Phenotype, Robust and Variance-Based Approaches</em>
        <br />
        Advisor: Dr. Arunabha Majumdar
      </>
    ),
  },
  { years: "2018 – 2020", degree: "M.Sc. in Mathematical Statistics", school: "University of Lucknow" },
  { years: "2015 – 2018", degree: "B.Sc. in Mathematics & Statistics", school: "University of Lucknow" },
];

const INTERESTS = [
  "Statistical genetics of complex traits",
  "Gene–environment (G×E) interaction",
  "Multi-phenotype association testing",
  "vQTLs and phenotypic plasticity",
  "Robust genome-wide testing",
  "TWAS", // CHANGED (30 Dec 2026): was "Multi-ancestry TWAS"
  "Biobank-scale genetic analysis",
];

const AWARDS = [
  "PhD Fellowship, Ministry of Education, Government of India",
  "GATE (Statistics), All India Rank 28",
  "CSIR-UGC NET (Mathematical Sciences), All India Rank 105",
];

// CHANGED (30 Dec 2026): split into three short lines; added statistical learning and AI tools
const TOOLS: [string, string][] = [
  ["Computing", "R, Python, PLINK, REGENIE, GCTA, UK Biobank Research Analysis Platform (DNAnexus), HPC"],
  ["Statistical learning", "Penalized regression, cross-validation"],
  ["AI tools", "Claude Code, GitHub Copilot and agentic AI workflows for R/Python development"], // CHANGED (30 Dec 2026): shortened
];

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

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-2xl md:text-[1.7rem] font-semibold text-gray-900 dark:text-gray-100 mb-5 flex items-center gap-4">
      {children}
      <span className="h-px flex-1 bg-gray-200 dark:bg-gray-800" />
    </h2>
  );
}

const tag =
  "rounded-full border border-gray-200 dark:border-gray-700 px-3.5 py-1.5 text-sm text-gray-700 dark:text-gray-300 " +
  "transition-colors hover:border-[#003366]/40 hover:text-[#003366] dark:hover:border-sky-400/40 dark:hover:text-sky-300";

export default function Bio() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <h1
            className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 dark:text-gray-50"
            data-testid="text-bio-heading"
          >
            About
          </h1>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          {/* Profile column (sticky on desktop) */}
          <aside className="md:sticky md:top-24 self-start">
            <Reveal>
              <img
                src="./bio-photo.jpg"
                alt="Saurabh Mishra"
                className="w-40 md:w-full aspect-square rounded-2xl object-cover shadow-sm ring-1 ring-gray-200 dark:ring-gray-800"
                data-testid="img-bio-profile"
              />
              <p className="font-display mt-5 text-xl font-semibold text-gray-900 dark:text-gray-100">Saurabh Mishra</p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">PhD Candidate in Statistical Genetics</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">Department of Mathematics · <span className="whitespace-nowrap">IIT Hyderabad</span></p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#003366] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#00264d] dark:bg-sky-400/20 dark:text-sky-100 dark:hover:bg-sky-400/30"
                  data-testid="button-download-cv"
                >
                  <FileText className="h-4 w-4" />
                  CV
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-medium text-gray-800 dark:text-gray-200 transition-colors hover:border-[#003366]/50 hover:text-[#003366] dark:hover:border-sky-400/50 dark:hover:text-sky-300"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </div>

              <div className="mt-4 flex items-center gap-4">
                {PROFILES.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="text-gray-400 transition-colors hover:text-[#003366] dark:text-gray-500 dark:hover:text-sky-300"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </Reveal>
          </aside>

          {/* Main column */}
          <div className="space-y-14">
            <section data-testid="section-background">
              <Reveal>
                <SectionTitle>Background</SectionTitle>
                <div className="space-y-4 text-[1.02rem] leading-relaxed text-gray-700 dark:text-gray-300">
                  <p>
                    I trained in mathematics and statistics at the University of Lucknow and joined IIT Hyderabad in
                    2021 for a PhD in statistical genetics with Dr. Arunabha Majumdar. I expect to submit my thesis by
                    March 2027.
                  </p>
                  <p>
                    My work starts from a simple question with a hard statistical answer: when does the effect of a gene
                    depend on the environment? I develop tests for gene–environment (G×E) interaction that borrow
                    strength across correlated traits (MvGGE, <em>Statistics in Medicine</em>, 2025) or stay powerful
                    when the genetic model is unknown (GETAP, bioRxiv), and apply them to UK Biobank data.
                  </p>
                  <p>I am seeking postdoctoral positions in statistical genetics from 2027.</p>
                </div>
              </Reveal>
            </section>

            <section data-testid="section-education">
              <Reveal>
                <SectionTitle>Education</SectionTitle>
              </Reveal>
              <ol className="relative border-l border-gray-200 dark:border-gray-800 ml-1.5">
                {EDUCATION.map((e, i) => (
                  <li key={e.degree} className="relative pl-7 pb-8 last:pb-0">
                    <span
                      className={
                        "absolute -left-[6.5px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white dark:ring-gray-900 " +
                        (i === 0 ? "bg-[#003366] dark:bg-sky-400" : "bg-gray-300 dark:bg-gray-600")
                      }
                    />
                    <Reveal delay={i * 0.05}>
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-400 dark:text-gray-500">{e.years}</p>
                      <h3 className="font-display mt-1 text-lg font-semibold text-gray-900 dark:text-gray-100">{e.degree}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{e.school}</p>
                      {e.extra && <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{e.extra}</p>}
                    </Reveal>
                  </li>
                ))}
              </ol>
            </section>

            <section data-testid="section-interests">
              <Reveal>
                <SectionTitle>Research interests</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((t) => (
                    <span key={t} className={tag}>
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </section>

            <section data-testid="section-awards">
              <Reveal>
                <SectionTitle>Fellowships &amp; honours</SectionTitle>
                <ul className="space-y-3">
                  {AWARDS.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[0.97rem] text-gray-700 dark:text-gray-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#003366] dark:bg-sky-400" />
                      {a}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </section>

            <section>
              <Reveal>
                <SectionTitle>Methods &amp; tools</SectionTitle>
                <dl className="space-y-3 text-[0.97rem] leading-relaxed">
                  {TOOLS.map(([k, v]) => (
                    <div key={k} className="grid sm:grid-cols-[10rem_minmax(0,1fr)] gap-x-4">
                      <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 sm:pt-0.5">{k}</dt>
                      <dd className="text-gray-700 dark:text-gray-300">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </section>

            <section>
              <Reveal>
                <SectionTitle>Beyond research</SectionTitle>
                <p className="text-[0.97rem] leading-relaxed text-gray-700 dark:text-gray-300">
                  {/* CHANGED (30 Dec 2026): simpler wording */}
                  Outside research, I spend most evenings in the gym or on the table-tennis and badminton courts.
                  I also run and am learning to swim.
                </p>
                <Link
                  href="/activities/sports"
                  className="group mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#003366] dark:text-sky-300 hover:underline"
                >
                  Fitness &amp; sports
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Reveal>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== PREVIOUS VERSION (before 30 Dec 2026 redesign), kept for reference =====
// import { GraduationCap, Award, MapPin, Calendar, Download } from "lucide-react";
//
// export default function Bio() {
//   return (
//     /* CHANGED: Added dark:bg-gray-900 */
//     <div className="min-h-screen bg-white dark:bg-gray-900 py-16">
//       <div className="max-w-4xl mx-auto px-6">
//         <div className="text-center mb-16">
//           {/* CHANGED: Added dark:text-gray-100 */}
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6" data-testid="text-bio-heading">
//             About Me
//           </h1>
//           {/* CHANGED: Added dark:text-gray-400 */}
//           <p className="text-xl text-academic-gray dark:text-gray-400" data-testid="text-bio-subtitle">
//             My academic journey and research background
//           </p>
//         </div>
//
//         <div className="grid md:grid-cols-3 gap-12">
//           {/* Profile Image */}
//           <div className="md:col-span-1 mb-6 md:mb-0 flex flex-col items-center">
//             <img 
//               src="./bio-photo.jpg" /* CHANGED (29 Dec 2026): compressed crop of DP_Acad_Web.png (52 KB) */
//               alt="Saurabh Mishra" 
//               className="w-48 md:w-56 rounded-lg shadow-md object-cover mx-auto md:mx-0"
//               data-testid="img-bio-profile"
//             />
//
//             {/* CV Download Button */}
//             <div className="mt-4 text-center">
//               <a 
//                 href="https://drive.google.com/file/d/1t7nO_QstDtx6oqECeS6pbrfT-PowkZOY/view?usp=sharing" 
//                 className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-md bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700 hover:to-blue-600 transition-all duration-200"
//                 data-testid="button-download-cv"
//               >
//                 <Download className="w-2 h-3" />
//                 CV
//               </a>
//             </div>
//           </div>
//
//           {/* Bio Content */}
//           <div className="md:col-span-2 space-y-8">
//             <div data-testid="section-background">
//               {/* CHANGED: Added dark:text-gray-100 */}
//               <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Background</h2>
//               {/* CHANGED: Added dark:text-gray-300 */}
//               {/* CHANGED (29 Dec 2026): rewritten from the CV Research Profile; degree = PhD in Statistical Genetics */}
//               <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
//                 I am a PhD candidate in Statistical Genetics at IIT Hyderabad, advised by Dr. Arunabha Majumdar; thesis submission is expected by March 2027. My doctoral work develops statistical methods for detecting gene–environment (G×E) interaction: a multi-phenotype joint test of genetic main and G×E effects (<em>Statistics in Medicine</em>, 2025; R package MvGGE), and GETAP, a G×E test that combines p-values across genetic models (bioRxiv, under review).
//               </p>
//               <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
//                 The methods are evaluated by simulation and applied to UK Biobank data on the DNAnexus Research Analysis Platform. Current work includes extending MvGGE to multiple environmental exposures and improving methods for multi-ancestry transcriptome-wide association studies (TWAS); a framework paper on variance QTLs (vQTLs) is under revision.
//               </p>
//             </div>
//
//             <div data-testid="section-education">
//               {/* CHANGED: Added dark:text-gray-100 */}
//               <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Education</h2>
//               <div className="space-y-6">
//                 <div className="flex items-start space-x-4">
//                   <GraduationCap className="w-6 h-6 text-academic-blue mt-1" />
//                   <div>
//                     {/* CHANGED: Added dark:text-gray-100 */}
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">PhD in Statistical Genetics</h3>
//                     {/* CHANGED: Added dark:text-gray-400 */}
//                     <p className="text-academic-gray dark:text-gray-400">Indian Institute of Technology Hyderabad (IIT Hyderabad)</p>
//                     {/* CHANGED: Added dark:text-gray-500 */}
//                     <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mt-1">
//                       <Calendar className="w-4 h-4 mr-1" />
//                       <span>2021 - Present</span>
//                     </div>
//                     {/* CHANGED: Added dark:text-gray-300 */}
//                     <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
//                       {/* Dissertation: "Advanced Statistical Methods for Genome-Wide Association Studies and Gene-Environment Interactions" */}
//                       Thesis: <em>Statistical Methods for Detecting Gene–Environment Interactions: Multi-Phenotype, Robust and Variance-Based Approaches</em>
//                       <br />
//                       Advisor: Dr. Arunabha Majumdar
//                     </p>
//                   </div>
//                 </div>
//
//                 <div className="flex items-start space-x-4">
//                   <GraduationCap className="w-6 h-6 text-academic-blue mt-1" />
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">M.Sc. in Mathematical Statistics</h3>
//                     <p className="text-academic-gray dark:text-gray-400">University of Lucknow</p>
//                     <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mt-1">
//                       <Calendar className="w-4 h-4 mr-1" />
//                       <span>2018 - 2020</span>
//                     </div>
//                   </div>
//                 </div>
//
//                 <div className="flex items-start space-x-4">
//                   <GraduationCap className="w-6 h-6 text-academic-blue mt-1" />
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">B.Sc. in Mathematics &amp; Statistics</h3>
//                     <p className="text-academic-gray dark:text-gray-400">University of Lucknow</p>
//                     <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mt-1">
//                       <Calendar className="w-4 h-4 mr-1" />
//                       <span>2015 - 2018</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//
//             <div data-testid="section-interests">
//               {/* CHANGED: Added dark:text-gray-100 */}
//               <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Research Interests</h2>
//               <div className="grid md:grid-cols-2 gap-4">
//                 {/* CHANGED: Added dark:bg-gray-800 to all interest cards */}
//                 <div className="bg-academic-light dark:bg-gray-800 p-4 rounded-lg">
//                   {/* CHANGED: Added dark:text-gray-100 */}
//                   <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Statistical Genetics</h3>
//                   {/* CHANGED: Added dark:text-gray-300 */}
//                   <p className="text-gray-600 dark:text-gray-300 text-sm">
//                     Developing novel statistical methods for genome-wide association studies and genetic mapping
//                   </p>
//                 </div>
//                 <div className="bg-academic-light dark:bg-gray-800 p-4 rounded-lg">
//                   <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Gene-Environment Interactions</h3>
//                   <p className="text-gray-600 dark:text-gray-300 text-sm">
//                     Investigating how genetic variants interact with environmental factors in complex traits
//                   </p>
//                 </div>
//                 <div className="bg-academic-light dark:bg-gray-800 p-4 rounded-lg">
//                   <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">TWAS Methodology</h3>
//                   <p className="text-gray-600 dark:text-gray-300 text-sm">
//                     Transcriptome-wide association studies to understand gene expression and disease susceptibility
//                   </p>
//                 </div>
//                 <div className="bg-academic-light dark:bg-gray-800 p-4 rounded-lg">
//                   <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Computational Biology</h3>
//                   <p className="text-gray-600 dark:text-gray-300 text-sm">
//                     Applying advanced computational methods to large-scale biological and genomic datasets
//                   </p>
//                 </div>
//               </div>
//             </div>
//
//             <div data-testid="section-awards">
//               {/* CHANGED: Added dark:text-gray-100 */}
//               <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Awards & Honors</h2>
//               <div className="space-y-4">
//                 <div className="flex items-start space-x-4">
//                   <Award className="w-5 h-5 text-yellow-500 mt-1" />
//                   <div>
//                     {/* CHANGED: Added dark:text-gray-100 */}
//                     <h3 className="font-semibold text-gray-900 dark:text-gray-100">GATE (Statistics) Fellowship</h3>
//                     {/* CHANGED: Added dark:text-gray-300 */}
//                     <p className="text-gray-600 dark:text-gray-300 text-sm">Ministry of Education, GoI</p>
//                   </div>
//                 </div>
//                 <div className="flex items-start space-x-4">
//                   <Award className="w-5 h-5 text-yellow-500 mt-1" />
//                   <div>
//                     <h3 className="font-semibold text-gray-900 dark:text-gray-100">CSIR-NET (Mathematical Science)</h3>
//                     <p className="text-gray-600 dark:text-gray-300 text-sm">Council of Scientific and Industrial Research, 2022</p>
//                   </div>
//                 </div>
//                 {/* <div className="flex items-start space-x-4">
//                   <Award className="w-5 h-5 text-yellow-500 mt-1" />
//                   <div>
//                     <h3 className="font-semibold text-gray-900">Best Student Paper Award</h3>
//                     <p className="text-gray-600 text-sm">Indian Society for Medical Statistics, 2023</p>
//                   </div>
//                 </div>
//                 <div className="flex items-start space-x-4">
//                   <Award className="w-5 h-5 text-yellow-500 mt-1" />
//                   <div>
//                     <h3 className="font-semibold text-gray-900">University Gold Medal</h3>
//                     <p className="text-gray-600 text-sm">University of Delhi, 2020</p>
//                   </div>
//                 </div> */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
