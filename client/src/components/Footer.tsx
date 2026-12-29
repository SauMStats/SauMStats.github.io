// CHANGED (29 Dec 2026, home-redesign): slim one-line footer.
// The large "Connect with me" block was removed (links are in the home hero and on the Contact page).
import { SiOrcid, SiGooglescholar, SiLinkedin, SiGithub } from "react-icons/si";

const LINKS = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en", Icon: SiGooglescholar },
  { label: "ORCID", href: "https://orcid.org/0009-0001-3832-4305", Icon: SiOrcid },
  { label: "GitHub", href: "https://github.com/SauMStats", Icon: SiGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/saurabh-mishra-814970240/", Icon: SiLinkedin },
];

export default function Footer() {
  const updated = new Date(__LAST_UPDATED__).toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-left" data-testid="text-copyright">
          © {new Date().getFullYear()} Saurabh Mishra
          <span className="mx-2 text-gray-300 dark:text-gray-600">·</span>
          <span data-testid="text-updated">Last updated {updated}</span>
        </p>

        <div className="flex items-center gap-1">
          {LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="p-2 rounded-md text-gray-400 hover:text-[#003366] dark:text-gray-500 dark:hover:text-sky-300 transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
