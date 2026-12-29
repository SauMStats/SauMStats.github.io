// import { Calendar, Clock, ArrowRight } from "lucide-react";
// import { Link } from "wouter";
// import { useEffect } from "react";
// import { getAllBlogPosts, type BlogPost } from "@/data/blog-posts";

// declare global {
//   interface Window {
//     MathJax: any;
//   }
// }

// export default function Blog() {
//   const posts = getAllBlogPosts();
//   const isLoading = false;
//   const error = null;

//   useEffect(() => {
//     // Re-render MathJax when posts load
//     if (posts && window.MathJax) {
//       window.MathJax.typesetPromise?.();
//     }
//   }, [posts]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-white py-16">
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-blog-heading">
//               Blog
//             </h1>
//             <p className="text-xl text-academic-gray" data-testid="text-blog-subtitle">
//               Thoughts on research, academia, and the future of AI
//             </p>
//           </div>
//           <div className="flex justify-center">
//             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-academic-blue" data-testid="loading-spinner"></div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-white py-16">
//         <div className="max-w-4xl mx-auto px-6">
//           <div className="text-center mb-16">
//             <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-blog-heading">
//               Blog
//             </h1>
//             <p className="text-xl text-academic-gray" data-testid="text-blog-subtitle">
//               Thoughts on research, academia, and the future of AI
//             </p>
//           </div>
//           <div className="text-center">
//             <p className="text-red-600 mb-4" data-testid="text-error-message">Failed to load blog posts</p>
//             <p className="text-gray-600" data-testid="text-error-details">Please try again later</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-white py-16">
//       <div className="max-w-4xl mx-auto px-6">
//         <div className="text-center mb-16">
//           <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6" data-testid="text-blog-heading">
//             Blog
//           </h1>
//           <p className="text-xl text-academic-gray" data-testid="text-blog-subtitle">
//             Thoughts on research, academia, and the future of AI
//           </p>
//         </div>

//         {!posts || posts.length === 0 ? (
//           <div className="text-center py-16">
//             <p className="text-gray-600 text-lg" data-testid="text-no-posts">
//               No blog posts available yet. Check back soon for updates!
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-12">
//             {posts.map((post, index) => (
//               <article 
//                 key={post.id} 
//                 className={`bg-white rounded-xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow duration-200 ${
//                   index === 0 ? 'bg-academic-light border-l-4 border-academic-blue' : ''
//                 }`}
//                 data-testid={`blog-post-${post.slug}`}
//               >
//                 <div className="flex items-center text-sm text-gray-500 mb-4" data-testid={`blog-meta-${post.slug}`}>
//                   <Calendar className="w-4 h-4 mr-2" />
//                   <time dateTime={new Date(post.publishedAt).toISOString()}>
//                     {new Date(post.publishedAt).toLocaleDateString('en-US', {
//                       year: 'numeric',
//                       month: 'long',
//                       day: 'numeric'
//                     })}
//                   </time>
//                   <span className="mx-2">•</span>
//                   <Clock className="w-4 h-4 mr-1" />
//                   <span>{post.readTime}</span>
//                 </div>

//                 <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 hover:text-academic-blue transition-colors duration-200" data-testid={`blog-title-${post.slug}`}>
//                   <Link href={`/blog/${post.slug}`}>
//                     {post.title}
//                   </Link>
//                 </h2>

//                 <p className="text-gray-600 leading-relaxed mb-6 text-lg" data-testid={`blog-excerpt-${post.slug}`}>
//                   {post.excerpt}
//                 </p>

//                 {/* Math Preview for first post if it contains math */}
//                 {index === 0 && post.content.includes('$$') && (
//                   <div className="bg-gray-50 p-4 rounded-lg mb-6 text-center" data-testid={`blog-math-preview-${post.slug}`}>
//                     <p className="text-sm text-gray-600 mb-2">Mathematical formulation:</p>
//                     <div className="text-base" dangerouslySetInnerHTML={{
//                       __html: '$$\\alpha^* = \\arg\\min_{\\alpha} \\mathcal{L}_{val}(w^*(\\alpha), \\alpha)$$'
//                     }}>
//                     </div>
//                   </div>
//                 )}

//                 <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-academic-blue font-medium hover:text-blue-700 transition-colors duration-200" data-testid={`blog-read-more-${post.slug}`}>
//                   Read more
//                   <ArrowRight className="ml-2 w-4 h-4" />
//                 </Link>
//               </article>
//             ))}
//           </div>
//         )}

//         {/* Blog Info */}
//         <section className="mt-16 bg-academic-light rounded-xl p-8" data-testid="section-blog-info">
//           <h2 className="text-2xl font-semibold text-gray-900 mb-4">About This Blog</h2>
//           <p className="text-gray-600 leading-relaxed mb-4">
//             This blog explores the intersection of artificial intelligence, ethics, and society. I share insights from my research, 
//             thoughts on current developments in machine learning, and reflections on the responsible development and deployment of AI systems.
//           </p>
//           <p className="text-gray-600 leading-relaxed">
//             Topics include neural architecture search, fairness in machine learning, climate informatics, and the broader implications 
//             of AI technology for healthcare and environmental science. Mathematical formulations and code examples are included where relevant.
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// }




// REDESIGNED (29 Dec 2026, home-redesign): minimal list of posts.
// Search and tag filters appear automatically once there are SHOW_FILTERS_FROM posts or more.
// Fallback: commit 11c64c5 (git checkout 11c64c5 -- client/src/pages/Blog.tsx)
import { Search, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { useState, useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getAllBlogPosts } from "@/data/blog-posts";

const SHOW_FILTERS_FROM = 5;

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function Blog() {
  const posts = getAllBlogPosts();
  const reduce = useReducedMotion();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const showFilters = posts.length >= SHOW_FILTERS_FROM;

  const allTags = useMemo(() => {
    const s = new Set<string>();
    posts.forEach((p) => p.tags?.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, [posts]);

  const filtered = useMemo(() => {
    let out = posts;
    if (selectedTag) out = out.filter((p) => p.tags?.includes(selectedTag));
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      out = out.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    return out;
  }, [posts, selectedTag, searchQuery]);

  return (
    <div className="min-h-[70vh] bg-white dark:bg-gray-900 py-16 md:py-20">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-900 dark:text-gray-50 tracking-tight">
          Blog
        </h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400" data-testid="text-blog-subtitle">
          Notes on statistical genetics and statistics in practice.
        </p>
        <p className="mt-3 text-sm italic text-gray-400 dark:text-gray-500">
          “Assumptions are innocent until proven unrealistic. Models are guilty until proven useful.”
        </p>

        {/* Search + tags (only once there are enough posts) */}
        {showFilters && (
          <div className="mt-10 space-y-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search posts"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#003366]/30 dark:focus:ring-sky-400/30"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {[null, ...allTags].map((t) => (
                <button
                  key={t ?? "all"}
                  onClick={() => setSelectedTag(t === selectedTag ? null : t)}
                  className={
                    "px-3 py-1 rounded-full text-xs transition-colors " +
                    (selectedTag === t
                      ? "bg-[#003366] text-white dark:bg-sky-400 dark:text-gray-900"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700")
                  }
                >
                  {t ?? "All"}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="mt-12 border-t border-gray-200 dark:border-gray-800">
          {filtered.length === 0 ? (
            <p className="py-12 text-gray-500 dark:text-gray-400" data-testid="text-no-posts">
              {posts.length === 0 ? "No posts yet." : "No posts match your search."}
            </p>
          ) : (
            <ul>
              {filtered.map((post, i) => (
                <motion.li
                  key={post.id}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
                  className="border-b border-gray-200 dark:border-gray-800"
                  data-testid={`blog-post-${post.slug}`}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group grid sm:grid-cols-[7.5rem_1fr] gap-1 sm:gap-6 py-7 -mx-4 px-4 rounded-xl transition-colors hover:bg-slate-50 dark:hover:bg-gray-800/50"
                  >
                    <time
                      dateTime={new Date(post.publishedAt).toISOString()}
                      className="text-sm text-gray-400 dark:text-gray-500 sm:pt-1 tabular-nums"
                    >
                      {formatDate(post.publishedAt)}
                    </time>
                    <div>
                      <h2
                        className="font-display text-xl md:text-2xl font-semibold leading-snug text-gray-900 dark:text-gray-100 group-hover:text-[#003366] dark:group-hover:text-sky-300 transition-colors"
                        data-testid={`blog-title-${post.slug}`}
                      >
                        {post.title}
                      </h2>
                      <p className="mt-2 text-[0.97rem] leading-7 text-gray-600 dark:text-gray-400" data-testid={`blog-excerpt-${post.slug}`}>
                        {post.excerpt}
                      </p>
                      <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-gray-500">
                        {post.readTime}
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[#003366] dark:text-sky-300" />
                      </p>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}




// import { Calendar, Clock, ArrowRight, Tag, Search } from "lucide-react";
// import { Link } from "wouter";
// import { useState, useMemo } from "react";
// import { getAllBlogPosts } from "../data/blog-posts";

// export default function Blog() {
//   const posts = getAllBlogPosts();
//   const [selectedTag, setSelectedTag] = useState<string | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");

//   // Extract all unique tags
//   const allTags = useMemo(() => {
//     const tagSet = new Set<string>();
//     posts.forEach(post => {
//       post.tags?.forEach(tag => tagSet.add(tag));
//     });
//     return Array.from(tagSet).sort();
//   }, [posts]);

//   // Filter posts
//   const filteredPosts = useMemo(() => {
//     let filtered = posts;

//     if (selectedTag) {
//       filtered = filtered.filter(post =>
//         post.tags?.includes(selectedTag)
//       );
//     }

//     if (searchQuery) {
//       const q = searchQuery.toLowerCase();
//       filtered = filtered.filter(post =>
//         post.title.toLowerCase().includes(q) ||
//         post.excerpt.toLowerCase().includes(q) ||
//         post.tags?.some(tag => tag.toLowerCase().includes(q))
//       );
//     }

//     return filtered;
//   }, [posts, selectedTag, searchQuery]);

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16">
//       <div className="max-w-5xl mx-auto px-6">

//         {/* Header */}
//         <div className="text-center mb-16">
//           <h1 className="text-3xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
//             Blog
//           </h1>
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//             Exploring statistical genetics, GWAS methodology, and gene–environment interactions
//           </p>
//         </div>

//         {/* Search */}
//         <div className="relative max-w-2xl mx-auto mb-6">
//           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
//           <input
//             type="text"
//             placeholder="Search blog posts..."
//             value={searchQuery}
//             onChange={e => setSearchQuery(e.target.value)}
//             className="w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
//           />
//         </div>

//         {/* Tags */}
//         {allTags.length > 0 && (
//           <div className="flex flex-wrap gap-2 justify-center mb-12">
//             <button
//               onClick={() => setSelectedTag(null)}
//               className={`px-4 py-2 rounded-full text-sm font-medium ${
//                 selectedTag === null
//                   ? "bg-blue-600 text-white"
//                   : "bg-white border text-gray-700"
//               }`}
//             >
//               All Posts
//             </button>

//             {allTags.map(tag => (
//               <button
//                 key={tag}
//                 onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium ${
//                   selectedTag === tag
//                     ? "bg-blue-600 text-white"
//                     : "bg-white border text-gray-700"
//                 }`}
//               >
//                 <Tag className="w-3 h-3 inline mr-1" />
//                 {tag}
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Posts */}
//         <div className="space-y-8">
//           {filteredPosts.map(post => (
//             <article
//               key={post.id}
//               className={`bg-white rounded-xl border shadow-sm p-8 transition ${
//                 post.featured ? "ring-2 ring-blue-500" : ""
//               }`}
//             >
//               {post.featured && (
//                 <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold bg-blue-600 text-white rounded-full">
//                   Featured
//                 </span>
//               )}

//               <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
//                 <Calendar className="w-4 h-4" />
//                 {new Date(post.publishedAt).toLocaleDateString()}
//                 <Clock className="w-4 h-4 ml-4" />
//                 {post.readTime}
//               </div>

//               <Link href={`/blog/${post.slug}`}>
//                 <a>
//                   <h2 className="text-2xl font-bold text-gray-900 hover:text-blue-600 mb-4">
//                     {post.title}
//                   </h2>
//                 </a>
//               </Link>

//               <p className="text-gray-600 mb-6 text-lg">{post.excerpt}</p>

//               {post.tags && (
//                 <div className="flex gap-2 mb-6 flex-wrap">
//                   {post.tags.map(tag => (
//                     <span
//                       key={tag}
//                       onClick={() => setSelectedTag(tag)}
//                       className="cursor-pointer px-3 py-1 bg-gray-100 rounded-full text-xs"
//                     >
//                       <Tag className="w-3 h-3 inline mr-1" />
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               )}

//               <Link href={`/blog/${post.slug}`}>
//                 <a className="inline-flex items-center text-blue-600 font-medium">
//                   Read full article
//                   <ArrowRight className="w-4 h-4 ml-2" />
//                 </a>
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
