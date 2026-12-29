// CHANGED (29 Dec 2026, home-redesign): interactive contact cards —
// email (copy / send), office (room MA410, map link), profiles. Previous versions are in git history.
import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, Link as LinkIcon, Copy, Check, Send, ExternalLink } from "lucide-react";
import { SiGooglescholar, SiOrcid, SiGithub, SiLinkedin } from "react-icons/si";

const EMAIL = "saurabh.iith.stats@gmail.com";
const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Department+of+Mathematics+IIT+Hyderabad";

const PROFILES = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en", Icon: SiGooglescholar },
  { label: "ORCID", href: "https://orcid.org/0009-0001-3832-4305", Icon: SiOrcid },
  { label: "GitHub", href: "https://github.com/SauMStats", Icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-mishra-814970240/", Icon: SiLinkedin },
];

function Card({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
      className={
        "rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 md:p-7 " +
        "transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#003366]/30 dark:hover:border-sky-400/30 " +
        className
      }
    >
      {children}
    </motion.div>
  );
}

function CardLabel({ Icon, children }: { Icon: typeof Mail; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#003366]/[0.07] dark:bg-sky-400/10">
        <Icon className="w-4 h-4 text-[#003366] dark:text-sky-300" />
      </span>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">{children}</h2>
    </div>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Fallback for browsers without clipboard access
      const t = document.createElement("textarea");
      t.value = EMAIL;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      document.body.removeChild(t);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-[70vh] bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-900 py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1
          className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight"
          data-testid="text-contact-heading"
        >
          Contact
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400">
          The best way to reach me is by email.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {/* Email — full width */}
          <Card className="md:col-span-2" delay={0.05}>
            <div data-testid="contact-email">
              <CardLabel Icon={Mail}>Email</CardLabel>
              <a
                href={`mailto:${EMAIL}`}
                className="text-lg md:text-xl text-gray-900 dark:text-gray-100 hover:text-[#003366] dark:hover:text-sky-300 break-all"
              >
                {EMAIL}
              </a>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#003366] hover:bg-[#00264d] dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-gray-900 text-white px-4 py-2 text-sm font-medium shadow-sm transition-colors"
                >
                  <Send className="w-4 h-4" /> Send email
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-live="polite"
                  className={
                    "inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors " +
                    (copied
                      ? "border-emerald-300 text-emerald-700 bg-emerald-50 dark:border-emerald-700 dark:text-emerald-300 dark:bg-emerald-900/20"
                      : "border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 hover:border-[#003366] dark:hover:border-sky-400")
                  }
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copied" : "Copy address"}
                </button>
              </div>
            </div>
          </Card>

          {/* Office */}
          <Card delay={0.12}>
            <div data-testid="contact-office">
              <CardLabel Icon={MapPin}>Office</CardLabel>
              <p className="leading-7 text-gray-700 dark:text-gray-300">
                <span className="font-medium text-gray-900 dark:text-gray-100">Room MA410</span><br />
                Department of Mathematics<br />
                IIT Hyderabad<br />
                Kandi, Sangareddy 502285<br />
                Telangana, India
              </p>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#003366] dark:text-sky-300 hover:underline underline-offset-4"
              >
                Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </Card>

          {/* Profiles */}
          <Card delay={0.19}>
            <div data-testid="contact-profiles">
              <CardLabel Icon={LinkIcon}>Profiles</CardLabel>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
                {PROFILES.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/60 hover:bg-[#003366]/[0.07] hover:text-[#003366] dark:hover:bg-sky-400/10 dark:hover:text-sky-300 transition-colors"
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
