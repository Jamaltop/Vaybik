"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import Footer from "@/components/footer/footer";
import Header from "@/components/header/header";
import { WelcomeIntro } from "@/components/intro/welcome-intro";
import { AmbientBackground } from "@/components/ui/ambient-background";
import { BackToTop } from "@/components/ui/back-to-top";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { LanguageProvider } from "@/context/language-context";

export default function Wrapper({ children }: { children: React.ReactNode }) {
  const [showIntro, setShowIntro] = useState(true);
  const [hasEnteredOnce, setHasEnteredOnce] = useState(false);

  // Lock page scrolling while the full-screen Welcome Intro is active
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showIntro]);

  const handleContinue = () => {
    setShowIntro(false);
    setHasEnteredOnce(true);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setShowIntro(true);
  };

  return (
    <LanguageProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#FAF7F2] text-[#231A13]">
        <WelcomeIntro isOpen={showIntro} onContinue={handleContinue} />

        <AmbientBackground />
        <CustomCursor />

        <div
          aria-hidden={showIntro}
          className={showIntro ? "pointer-events-none" : undefined}
        >
          <Header onReplayIntro={handleReplayIntro} />
        </div>

        <motion.div
          aria-hidden={showIntro}
          initial={false}
          animate={
            showIntro
              ? { opacity: 0.12, scale: 0.965, filter: "blur(6px)" }
              : { opacity: 1, scale: 1, filter: "blur(0px)" }
          }
          transition={{
            duration: hasEnteredOnce ? 0.78 : 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={
            showIntro
              ? "pointer-events-none relative z-10 flex min-h-screen flex-col select-none"
              : "relative z-10 flex min-h-screen flex-col"
          }
        >
          <main className="flex-1">{children}</main>
          <Footer />
        </motion.div>

        {!showIntro && <BackToTop />}

        <Toaster
          theme="light"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#231A13",
              border: "1px solid rgba(176, 137, 104, 0.45)",
              boxShadow: "0 16px 40px -10px rgba(93, 75, 61, 0.2)",
            },
          }}
        />
      </div>
    </LanguageProvider>
  );
}
