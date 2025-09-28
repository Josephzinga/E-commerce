"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimateHeaderScrollProps {
  children: React.ReactNode;
}

const AnimateHeaderScroll = ({ children }: AnimateHeaderScrollProps) => {
  const isMobole = useIsMobile();
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollTimeOutRef = useRef<NodeJS.Timeout | null>(null);
  const isHiddenRef = useRef(false);
  const [showHeader, setShowHeader] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    setShowHeader(false);

    // État initial
    gsap.set(header, {
      opacity: 1,
      y: 0,
    });
    let lastScrolly = window.scrollY;

    const handleScroll = () => {
      const currentScrolly = window.scrollY;

      // Cacher le header pendant le scroll (dans n'importe quelle direction) après 100px
      if (currentScrolly > 100 && !isHiddenRef.current) {
        isHiddenRef.current = true;

        gsap.to(header, {
          y: -100,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
      }

      // Reset le timer à chaque mouvement de scroll
      if (scrollTimeOutRef.current) {
        clearTimeout(scrollTimeOutRef.current);
      }

      // Montrer le header seulement après l'arrêt du scroll
      scrollTimeOutRef.current = setTimeout(() => {
        if (isHiddenRef.current) {
          isHiddenRef.current = false;
          setShowHeader(true);
          gsap.to(header, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      }, 300); // Délai de 300ms après l'arrêt du scroll

      lastScrolly = currentScrolly;
    };

    // ScrollTrigger pour les transformations de style (rounded, shadow, etc.)
    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom top",
      scrub: 0.5,
      markers: false, // À désactiver en production
      onUpdate: (self) => {
        // Ne pas appliquer les transformations si le header est caché
        if (isHiddenRef.current) return;

        if (self.progress > 0.1) {
          setShowHeader(false);
          gsap.to(header, {
            /*  borderRadius: "50px",
            width: "calc(100% - 30px)",
            marginLeft: "15px",
            marginRight: "15px",
            marginTop: "10px",
            boxShadow: "0px 0px 10px 15px rgba(0,0,0,0.2)", */

            duration: 0.5,
          });
        } else {
          setShowHeader(false);
          // Revenir au style initial
          gsap.to(header, {
            borderRadius: "0px",
            width: "100%",
            margin: "0px",
            boxShadow: "none",
            duration: 0.3,
          });
        }
      },
      onEnterBack: () => {
        setShowHeader(false);
        gsap.to(header, {
          borderRadius: "0px",
          width: "100%",
          margin: "0px",
          boxShadow: "none",
          duration: 0.3,
        });
      },
    });

    // Forcer le refresh de ScrollTrigger
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollTimeOutRef.current) {
        clearTimeout(scrollTimeOutRef.current);
      }
      if (scrollTrigger) {
        scrollTrigger.kill();
      }
    };
  }, []);

  console.log("showHeader", showHeader);
  return (
    <div
      ref={headerRef}
      className={cn(
        " fixed top-0 z-50 left-0 w-full flex items-center bg-transparent backdrop-blur-2xl bg-gradient-to-r from-slate-400/50 to-slate-500/50 h-[4rem] md:h-[4.8rem] border-b border-border",
        showHeader &&
          "!mt-4 !w-[90%] !ml-[5%]  mr-[5%] !rounded-[3rem] !border !shadow-xl !px-1 sm:!px-2 lg:!px-4"
      )}>
      {children}
    </div>
  );
};

export default AnimateHeaderScroll;
