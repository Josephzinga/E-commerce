"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "@/hooks/use-mobile";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimateHeaderScrollProps {
  children: React.ReactNode;
}

const AnimateHeaderScroll = ({ children }: AnimateHeaderScrollProps) => {
  const isMobole = useIsMobile();
  console.log(isMobole);
  const headerRef = useRef<HTMLDivElement>(null);
  const scrollTimeOutRef = useRef<NodeJS.Timeout | null>(null);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    const widthWindow = window.innerWidth;
    console.log(widthWindow);
    const header = headerRef.current;
    if (!header) return;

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
          gsap.to(header, {
            borderRadius: "20px",
            width: "calc(100% - 20px)",
            margin: "10px",
            boxShadow: "0px 0px 20px 30px rgba(0,0,0,0.1)",
            duration: 0.5,
          });
        } else {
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

  return (
    <div
      ref={headerRef}
      className={`fixed top-0 z-50 left-0 w-full flex items-center bg-transparent backdrop-blur-2xl bg-gradient-to-r from-slate-100/50 to-slate-300/50 h-[4.8rem]`}>
      {children}
    </div>
  );
};

export default AnimateHeaderScroll;
