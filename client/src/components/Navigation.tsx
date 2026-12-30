import { Link, useLocation } from "wouter";
import { useState } from "react";
import { ChevronDown, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

// CHANGED (30 Dec 2026): menu is now driven by the NAV list below.
// A section with a single page shows as a direct link; add a second page to its
// `children` and it becomes a dropdown again automatically (e.g. Movies, Books, Travel
// under Activities, or Courses under Teaching).
type NavItem = { label: string; href: string; testId: string };
type NavSection = { label: string; href?: string; section?: string; testId: string; children?: NavItem[] };

const NAV: NavSection[] = [
  { label: "Home", href: "/", testId: "home" },
  { label: "About", href: "/bio", testId: "bio" }, // CHANGED (30 Dec 2026): label matches the page title
  {
    label: "Research",
    section: "research",
    testId: "research",
    children: [
      { label: "Publications", href: "/research/publications", testId: "research-publications" },
      { label: "Talks", href: "/research/talks", testId: "research-talks" },
      { label: "Software & Code", href: "/research/software", testId: "research-software" },
    ],
  },
  {
    label: "Teaching",
    section: "teaching",
    testId: "teaching",
    children: [
      // { label: "Courses", href: "/teaching/courses", testId: "teaching-courses" },
      { label: "Teaching Assistant", href: "/teaching/ta", testId: "teaching-ta" },
    ],
  },
  {
    label: "Activities",
    section: "activities",
    testId: "activities",
    children: [
      { label: "Fitness & Sports", href: "/activities/sports", testId: "activities-sports" },
      // { label: "Movies", href: "/activities/movies", testId: "activities-movies" },
      // { label: "Books", href: "/activities/books", testId: "activities-books" },
      // { label: "Travel", href: "/activities/travel", testId: "activities-travel" },
    ],
  },
  { label: "Blog", href: "/blog", testId: "blog" },
  { label: "Contact", href: "/contact", testId: "contact" },
];

const ACTIVE = "text-[#003366] dark:text-sky-300";
const mobileLink =
  "block px-3 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-[#003366] dark:hover:text-sky-300 hover:bg-gray-50 dark:hover:bg-gray-800";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenSection(null);
  };

  const isActive = (path: string) => (path === "/" ? location === "/" : location.startsWith(path));

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="font-display text-xl font-semibold tracking-tight text-gray-900 dark:text-white hover:text-[#003366] dark:hover:text-sky-300 transition-colors duration-200"
              data-testid="link-logo"
            >
              {/* CHANGED (30 Dec 2026): back to Devanagari logo; was "Saurabh Mishra" */}
              सौरभ
            </Link>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-6">
            {NAV.map((s) => {
              const kids = s.children ?? [];
              if (kids.length > 1) {
                return (
                  <div key={s.label} className="relative group">
                    <button
                      className={`nav-link flex items-center ${isActive(`/${s.section}`) ? ACTIVE : ""}`}
                      data-testid={`button-${s.testId}-dropdown`}
                    >
                      {s.label}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    <div className="dropdown-menu absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
                      {kids.map((k) => (
                        <Link key={k.href} href={k.href} className="nav-dropdown-item" data-testid={`link-${k.testId}`}>
                          {k.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              const href = kids.length === 1 ? kids[0].href : s.href!;
              return (
                <Link
                  key={s.label}
                  href={href}
                  className={`nav-link ${isActive(s.section ? `/${s.section}` : href) ? ACTIVE : ""}`}
                  data-testid={`link-${s.testId}`}
                >
                  {s.label}
                </Link>
              );
            })}

            <button
              onClick={toggleTheme}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#003366] dark:hover:text-sky-300 transition-colors duration-200"
              data-testid="button-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-700 dark:text-gray-300 hover:text-[#003366] transition-colors duration-200"
              data-testid="button-mobile-theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <button
              className="text-gray-700 dark:text-gray-300 hover:text-[#003366] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800" data-testid="mobile-menu">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {NAV.map((s) => {
                const kids = s.children ?? [];
                if (kids.length > 1) {
                  const open = openSection === s.label;
                  return (
                    <div key={s.label}>
                      <button
                        className="w-full px-3 py-2 text-left text-gray-700 dark:text-gray-300 hover:text-[#003366] dark:hover:text-sky-300 flex items-center"
                        onClick={() => setOpenSection(open ? null : s.label)}
                        data-testid={`mobile-button-${s.testId}`}
                      >
                        {s.label}
                        <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                      {open && (
                        <div className="ml-4 space-y-1">
                          {kids.map((k) => (
                            <Link key={k.href} href={k.href} onClick={closeMobileMenu} className={mobileLink + " text-sm"}>
                              {k.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                const href = kids.length === 1 ? kids[0].href : s.href!;
                return (
                  <Link key={s.label} href={href} onClick={closeMobileMenu} className={mobileLink} data-testid={`mobile-link-${s.testId}`}>
                    {s.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// ===== PREVIOUS VERSION (before 30 Dec 2026), kept for reference =====
// import { Link, useLocation } from "wouter";
// import { useState } from "react";
// import { ChevronDown, Menu, X, Sun, Moon } from "lucide-react";
// import { useTheme } from "@/hooks/use-theme";
//
// export default function Navigation() {
//   const [location] = useLocation();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const { theme, toggleTheme } = useTheme();
//   const [mobileDropdowns, setMobileDropdowns] = useState({
//     research: false,
//     teaching: false,
//     activities: false
//   });
//
//   const toggleMobileDropdown = (dropdown: keyof typeof mobileDropdowns) => {
//     setMobileDropdowns(prev => ({
//       ...prev,
//       [dropdown]: !prev[dropdown]
//     }));
//   };
//
//   // ADDED: Function to close mobile menu
//   const closeMobileMenu = () => {
//     setMobileMenuOpen(false);
//     setMobileDropdowns({
//       research: false,
//       teaching: false,
//       activities: false
//     });
//   };
//
//   const isActive = (path: string) => location === path;
//   const isActiveSection = (section: string) => location.startsWith(`/${section}`);
//
//   return (
//     <nav className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
//       <div className="max-w-6xl mx-auto px-6">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo/Name */}
//           <div className="flex-shrink-0">
//             <Link 
//               href="/" 
//               className="text-xl font-semibold text-gray-900 dark:text-white hover:text-academic-blue transition-colors duration-200"
//               data-testid="link-logo"
//             >
//               {/* Saurabh Mishra */}
//               सौरभ
//             </Link>
//           </div>
//
//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-6">
//             <Link 
//               href="/" 
//               className={`nav-link ${isActive('/') ? 'text-academic-blue' : ''}`}
//               data-testid="link-home"
//             >
//               Home
//             </Link>
//             <Link 
//               href="/bio" 
//               className={`nav-link ${isActive('/bio') ? 'text-academic-blue' : ''}`}
//               data-testid="link-bio"
//             >
//               Bio
//             </Link>
//
//             {/* Research Dropdown */}
//             <div className="relative group">
//               <button 
//                 className={`nav-link flex items-center ${isActiveSection('research') ? 'text-academic-blue' : ''}`}
//                 data-testid="button-research-dropdown"
//               >
//                 Research
//                 <ChevronDown className="ml-1 h-4 w-4" />
//               </button>
//               <div className="dropdown-menu absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
//                 {/* <Link href="/research/group" className="nav-dropdown-item" data-testid="link-research-group">
//                   Research Group
//                 </Link> */}
//                 <Link href="/research/talks" className="nav-dropdown-item" data-testid="link-research-talks">
//                   Talks
//                 </Link>
//                 <Link href="/research/publications" className="nav-dropdown-item" data-testid="link-research-publications">
//                   Publications
//                 </Link>
//                 {/* ADDED: Software & Code link */}
//                 <Link href="/research/software" className="nav-dropdown-item" data-testid="link-research-software">
//                   Software & Code
//                 </Link>
//                 {/* <Link href="/research/collaborators" className="nav-dropdown-item" data-testid="link-research-collaborators">
//                   Collaborators
//                 </Link> */}
//               </div>
//             </div>
//
//             {/* Teaching Dropdown */}
//             <div className="relative group">
//               <button 
//                 className={`nav-link flex items-center ${isActiveSection('teaching') ? 'text-academic-blue' : ''}`}
//                 data-testid="button-teaching-dropdown"
//               >
//                 Teaching
//                 <ChevronDown className="ml-1 h-4 w-4" />
//               </button>
//               <div className="dropdown-menu absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
//                 {/* <Link href="/teaching/courses" className="nav-dropdown-item" data-testid="link-teaching-courses">
//                   Courses
//                 </Link> */}
//                 <Link href="/teaching/ta" className="nav-dropdown-item" data-testid="link-teaching-ta">
//                   Teaching Assistant
//                 </Link>
//               </div>
//             </div>
//
//             {/* Activities Dropdown */}
//             <div className="relative group">
//               <button 
//                 className={`nav-link flex items-center ${isActiveSection('activities') ? 'text-academic-blue' : ''}`}
//                 data-testid="button-activities-dropdown"
//               >
//                 Activities
//                 <ChevronDown className="ml-1 h-4 w-4" />
//               </button>
//               <div className="dropdown-menu absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700">
//                 <Link href="/activities/sports" className="nav-dropdown-item" data-testid="link-activities-sports">
//                   Fitness & Sports
//                 </Link>
//                 {/* <Link href="/activities/movies" className="nav-dropdown-item" data-testid="link-activities-movies">
//                   Movies
//                 </Link> */}
//                 {/* <Link href="/activities/books" className="nav-dropdown-item" data-testid="link-activities-books">
//                   Books
//                 </Link> */}
//                 {/* <Link href="/activities/exercise" className="nav-dropdown-item" data-testid="link-activities-exercise">
//                   Exercise
//                 </Link> */}
//                 {/* <Link href="/activities/gallery" className="nav-dropdown-item" data-testid="link-activities-gallery">
//                   Photos
//                 </Link> */}
//               </div>
//             </div>
//
//             {/* RESTORED (29 Dec 2026): first real post (G×E introduction) added */}
//             <Link
//               href="/blog"
//               className={`nav-link ${isActive('/blog') ? 'text-academic-blue' : ''}`}
//               data-testid="link-blog"
//             >
//               Blog
//             </Link>
//             <Link 
//               href="/contact" 
//               className={`nav-link ${isActive('/contact') ? 'text-academic-blue' : ''}`}
//               data-testid="link-contact"
//             >
//               Contact
//             </Link>
//
//             {/* Theme Toggle */}
//             <button
//               onClick={toggleTheme}
//               className="p-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue dark:hover:text-academic-blue transition-colors duration-200"
//               data-testid="button-theme-toggle"
//               aria-label="Toggle theme"
//             >
//               {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
//             </button>
//           </div>
//
//           {/* Mobile menu and theme toggle */}
//           <div className="md:hidden flex items-center space-x-2">
//             <button
//               onClick={toggleTheme}
//               className="p-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue transition-colors duration-200"
//               data-testid="button-mobile-theme-toggle"
//               aria-label="Toggle theme"
//             >
//               {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
//             </button>
//             <button 
//               className="text-gray-700 dark:text-gray-300 hover:text-academic-blue p-2" 
//               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//               data-testid="button-mobile-menu"
//             >
//               {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//
//         {/* Mobile Navigation Menu */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800" data-testid="mobile-menu">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {/* CHANGED: Added onClick={closeMobileMenu} to all links */}
//               <Link href="/" onClick={closeMobileMenu} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-200" data-testid="mobile-link-home">
//                 Home
//               </Link>
//               <Link href="/bio" onClick={closeMobileMenu} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-200" data-testid="mobile-link-bio">
//                 Bio
//               </Link>
//
//               {/* Mobile Research Dropdown */}
//               <div className="px-3 py-2">
//                 <button 
//                   className="w-full text-left text-gray-700 dark:text-gray-300 hover:text-academic-blue font-medium flex items-center" 
//                   onClick={() => toggleMobileDropdown('research')}
//                   data-testid="mobile-button-research"
//                 >
//                   Research
//                   <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${mobileDropdowns.research ? 'rotate-180' : ''}`} />
//                 </button>
//                 {mobileDropdowns.research && (
//                   <div className="mt-2 ml-4 space-y-1">
//                     {/* <Link href="/research/group" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-research-group">
//                       Research Group
//                     </Link> */}
//                     <Link href="/research/talks" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-research-talks">
//                       Talks
//                     </Link>
//                     <Link href="/research/publications" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-research-publications">
//                       Publications
//                     </Link>
//                     {/* ADDED: Software & Code link */}
//                     <Link href="/research/software" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-research-software">
//                       Software & Code
//                     </Link>
//                     {/* <Link href="/research/collaborators" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-research-collaborators">
//                       Collaborators
//                     </Link> */}
//                   </div>
//                 )}
//               </div>
//
//               {/* Mobile Teaching Dropdown */}
//               <div className="px-3 py-2">
//                 <button 
//                   className="w-full text-left text-gray-700 dark:text-gray-300 hover:text-academic-blue font-medium flex items-center" 
//                   onClick={() => toggleMobileDropdown('teaching')}
//                   data-testid="mobile-button-teaching"
//                 >
//                   Teaching
//                   <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${mobileDropdowns.teaching ? 'rotate-180' : ''}`} />
//                 </button>
//                 {mobileDropdowns.teaching && (
//                   <div className="mt-2 ml-4 space-y-1">
//                     {/* <Link href="/teaching/courses" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-teaching-courses">
//                       Courses
//                     </Link> */}
//                     <Link href="/teaching/ta" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-teaching-ta">
//                       Teaching Assistant
//                     </Link>
//                   </div>
//                 )}
//               </div>
//
//               {/* Mobile Activities Dropdown */}
//               <div className="px-3 py-2">
//                 <button 
//                   className="w-full text-left text-gray-700 dark:text-gray-300 hover:text-academic-blue font-medium flex items-center" 
//                   onClick={() => toggleMobileDropdown('activities')}
//                   data-testid="mobile-button-activities"
//                 >
//                   Activities
//                   <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${mobileDropdowns.activities ? 'rotate-180' : ''}`} />
//                 </button>
//                 {mobileDropdowns.activities && (
//                   <div className="mt-2 ml-4 space-y-1">
//                     <Link href="/activities/sports" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-activities-sports">
//                       Fitness & Sports
//                     </Link>
//                     {/* <Link href="/activities/movies" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-activities-movies">
//                       Movies
//                     </Link> */}
//                     {/* <Link href="/activities/books" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-activities-books">
//                       Books
//                     </Link> */}
//                     {/* <Link href="/activities/exercise" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-activities-exercise">
//                       Exercise
//                     </Link> */}
//                     {/* <Link href="/activities/gallery" onClick={closeMobileMenu} className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-academic-blue" data-testid="mobile-link-activities-gallery">
//                       Photos
//                     </Link> */}
//                   </div>
//                 )}
//               </div>
//
//               {/* RESTORED (29 Dec 2026): first real post (G×E introduction) added */}
//               <Link href="/blog" onClick={closeMobileMenu} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-200" data-testid="mobile-link-blog">
//                 Blog
//               </Link>
//               <Link href="/contact" onClick={closeMobileMenu} className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:text-academic-blue hover:bg-gray-50 dark:hover:bg-gray-800 rounded-md transition-colors duration-200" data-testid="mobile-link-contact">
//                 Contact
//               </Link>
//             </div>
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }
