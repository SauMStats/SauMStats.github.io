import { SiOrcid, SiGooglescholar, SiLinkedin, SiGithub } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6" data-testid="text-connect-heading">
            Connect with me
          </h3>
          
          {/* Social Media Icons */}
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href="https://orcid.org/0009-0001-3832-4305"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-green-600 dark:hover:text-green-400 transition-colors duration-200" 
              aria-label="ORCID"
              data-testid="link-orcid"
            >
              <SiOrcid className="w-6 h-6" />
            </a>
            
            <a 
              href="https://scholar.google.com/citations?user=QgB8MKAAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200" 
              aria-label="Google Scholar"
              data-testid="link-google-scholar"
            >
              <SiGooglescholar className="w-6 h-6" />
            </a>
            
            <a 
              href="https://www.linkedin.com/in/saurabh-mishra-814970240/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-blue-700 dark:hover:text-blue-400 transition-colors duration-200" 
              aria-label="LinkedIn"
              data-testid="link-linkedin"
            >
              <SiLinkedin className="w-6 h-6" />
            </a>
            
            <a 
              href="https://github.com/SauMStats"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors duration-200"
              aria-label="GitHub"
              data-testid="link-github"
            >
              <SiGithub className="w-6 h-6" />
            </a>
            {/* REMOVED (29 Dec 2026): X and Instagram icons — they pointed to a non-existent page */}
          </div>

          {/* Copyright and Additional Info */}
          <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
            <p className="text-gray-500 dark:text-gray-400 text-sm" data-testid="text-copyright">
              © {new Date().getFullYear()} Saurabh Mishra. All rights reserved.
            </p>
            <p className="text-gray-400 dark:text-gray-500 text-xs mt-2" data-testid="text-updated">
              {/* Built with GitHub Pages • Last updated November 2023 */}
              {/* CHANGED (29 Dec 2026): shows the date of the last commit, not today's date */}
              Last updated {new Date(__LAST_UPDATED__).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}