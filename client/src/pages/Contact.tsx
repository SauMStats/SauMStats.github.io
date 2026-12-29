// CHANGED (29 Dec 2026, home-redesign): simplified contact page —
// email first, office address, profiles as one line. Research-interests box removed
// (covered on Home and Bio). Previous version is in git history.
import { Mail, MapPin, Link as LinkIcon } from "lucide-react";

const EMAIL = "saurabh.iith.stats@gmail.com";

const PROFILES = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en" },
  { label: "ORCID", href: "https://orcid.org/0009-0001-3832-4305" },
  { label: "GitHub", href: "https://github.com/SauMStats" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-mishra-814970240/" },
];

export default function Contact() {
  return (
    <div className="min-h-[70vh] bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-6">
        <h1
          className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight"
          data-testid="text-contact-heading"
        >
          Contact
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400">
          The best way to reach me is by email.
        </p>

        <div className="mt-10 space-y-8">
          {/* Email */}
          <div className="flex items-start gap-4" data-testid="contact-email">
            <Mail className="w-5 h-5 mt-1 text-[#003366] dark:text-sky-300 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Email</h2>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-1 inline-block text-lg text-[#003366] dark:text-sky-300 hover:underline underline-offset-4 break-all"
              >
                {EMAIL}
              </a>
            </div>
          </div>

          {/* Office */}
          <div className="flex items-start gap-4" data-testid="contact-office">
            <MapPin className="w-5 h-5 mt-1 text-[#003366] dark:text-sky-300 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Office</h2>
              <p className="mt-1 leading-7 text-gray-700 dark:text-gray-300">
                Department of Mathematics<br />
                IIT Hyderabad<br />
                Kandi, Sangareddy 502285<br />
                Telangana, India
              </p>
            </div>
          </div>

          {/* Profiles — one line */}
          <div className="flex items-start gap-4" data-testid="contact-profiles">
            <LinkIcon className="w-5 h-5 mt-1 text-[#003366] dark:text-sky-300 shrink-0" />
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">Profiles</h2>
              <p className="mt-1 text-gray-700 dark:text-gray-300">
                {PROFILES.map((p, i) => (
                  <span key={p.label}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#003366] dark:text-sky-300 hover:underline underline-offset-4"
                    >
                      {p.label}
                    </a>
                    {i < PROFILES.length - 1 && <span className="mx-2 text-gray-300 dark:text-gray-600">·</span>}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
