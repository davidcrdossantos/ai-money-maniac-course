"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState, useEffect } from "react";
import { Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Main navigation: Start Here, Verdicts, Free Kit (highlighted button), Course, About.
// Tools, Sponsors, Contact and the legal pages live in the footer.
const PUBLIC_LINKS = [
  { href: "/start-here", label: "Start Here" },
  { href: "/verdicts", label: "Verdicts" },
];
const PUBLIC_LINKS_AFTER_KIT = [
  { href: "/course", label: "Course" },
  { href: "/about", label: "About" },
];

const MEMBER_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/course", label: "Course" },
  { href: "/verdicts", label: "Verdicts" },
  { href: "/about", label: "About" },
];

export function Header() {
  const { data: session, status } = useSession() || {};
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [pathname]);

  const isAuthenticated = status === "authenticated" && !!session?.user;
  const links = isAuthenticated ? MEMBER_LINKS : PUBLIC_LINKS;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  const linkClass = (href: string) =>
    `px-3 py-2 rounded-lg transition-colors ${
      isActive(href) ? "text-white bg-gray-800" : "text-gray-300 hover:text-white hover:bg-gray-800"
    }`;

  const kitButton = (extra = "", label = "Free Kit") => (
    <Link
      href="/free-kit"
      className={`px-4 py-2 whitespace-nowrap bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-colors shadow-lg shadow-green-500/20 ${extra}`}
    >
      {label}
    </Link>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isMenuOpen ? "bg-gray-950/95 backdrop-blur-md shadow-lg border-b border-gray-800" : "bg-gray-950/60 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
              <Image src="/logo.jpg" alt="" width={40} height={40} className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-lg sm:text-xl whitespace-nowrap text-white group-hover:text-green-400 transition-colors">
              AI Money <span className="text-green-400">Maniac</span>
            </span>
          </Link>

          {/* Desktop */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1 text-sm">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            {!isAuthenticated && (
              <>
                {kitButton("mx-2")}
                {PUBLIC_LINKS_AFTER_KIT.map(l => (
                  <Link key={l.href} href={l.href} className={linkClass(l.href)} aria-current={isActive(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                ))}
              </>
            )}
            {isAuthenticated ? (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-2 px-3 py-2 ml-2 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </button>
            ) : (
              <Link href="/login" className="px-3 py-2 text-gray-400 hover:text-white transition-colors">
                Log in
              </Link>
            )}
          </nav>

          {/* Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            {!isAuthenticated && kitButton("text-sm px-3")}
            <button
              className="p-2 text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(o => !o)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-gray-950/95 backdrop-blur-md border-t border-gray-800"
          >
            <nav aria-label="Mobile" className="px-4 py-4 space-y-1">
              {(isAuthenticated ? links : [...links, ...PUBLIC_LINKS_AFTER_KIT]).map(l => (
                <Link key={l.href} href={l.href} className={`block ${linkClass(l.href)} py-3`}>
                  {l.label}
                </Link>
              ))}
              {isAuthenticated ? (
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="flex items-center gap-2 w-full px-3 py-3 bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded-lg transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  Log out
                </button>
              ) : (
                <>
                  <Link href="/login" className="block px-3 py-3 text-gray-400 hover:text-white rounded-lg">
                    Log in
                  </Link>
                  {kitButton("block text-center py-3", "Get the free kit")}
                </>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
