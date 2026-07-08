"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { PageId } from "@/lib/portfolio-data";
import { Header } from "./header";
import { Footer } from "./footer";
import { HomePage } from "./pages/home-page";
import { WorkPage } from "./pages/work-page";
import { AboutPage } from "./pages/about-page";
import { ContactPage } from "./pages/contact-page";

const PAGES: PageId[] = ["home", "work", "about", "contact"];

function initialPage(): PageId {
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.replace("#", "") as PageId;
  return PAGES.includes(hash) ? hash : "home";
}

export function PortfolioApp() {
  const [page, setPage] = useState<PageId>(initialPage);

  const navigate = useCallback((next: PageId) => {
    setPage(next);
    // jump to top on page change
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  // keep URL hash in sync (lightweight, no extra routes)
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${page}`);
    }
  }, [page]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header current={page} onNavigate={navigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {page === "home" && <HomePage onNavigate={navigate} />}
            {page === "work" && <WorkPage onNavigate={navigate} />}
            {page === "about" && <AboutPage onNavigate={navigate} />}
            {page === "contact" && <ContactPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
