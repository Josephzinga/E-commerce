Je vois les problèmes ! Voici la version corrigée avec des solutions pour chaque issue :

## Code corrigé avec explications détaillées :

```jsx
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimateHeaderScrollProps {
  children: React.ReactNode;
}

const AnimateHeaderScroll = ({ children }: AnimateHeaderScrollProps) => {
  const headerRef = useRef < HTMLDivElement > null;
  const scrollTimeOutRef = (useRef < NodeJS.Timeout) | (null > null);
  const isHiddenRef = useRef(false); // Utiliser useRef au lieu de variable let

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    console.log("Initialisation de l'animation");

    // État initial
    gsap.set(header, {
      opacity: 1,
      y: 0,
    });

    let lastScrolly = window.scrollY;

    const handleScroll = () => {
      const currentScrolly = window.scrollY;
      const scrollDirection = currentScrolly > lastScrolly ? "down" : "up";

      console.log(
        `Scroll: ${currentScrolly}, Direction: ${scrollDirection}, Hidden: ${isHiddenRef.current}`
      );

      // **CORRECTION 1: Gestion dans les deux sens**
      if (scrollDirection === "down" && currentScrolly > 100) {
        // Cacher seulement si on descend et qu'on est assez bas
        if (!isHiddenRef.current) {
          console.log("Cacher le header");
          isHiddenRef.current = true;
          gsap.to(header, {
            y: -100,
            opacity: 0,
            duration: 0.3,
            ease: "power2.inOut",
          });
        }
      } else if (scrollDirection === "up") {
        // **MONTRER immédiatement quand on remonte**
        if (isHiddenRef.current) {
          console.log("Montrer le header (remontée)");
          isHiddenRef.current = false;
          gsap.to(header, {
            y: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power2.out",
          });
        }
      }

      // Timer pour le cas où on s'arrête de scroller en descente
      if (scrollTimeOutRef.current) {
        clearTimeout(scrollTimeOutRef.current);
      }

      scrollTimeOutRef.current = setTimeout(() => {
        // **CORRECTION 2: Vérifier si on est toujours caché ET en descente**
        if (isHiddenRef.current && scrollDirection === "down") {
          console.log("Timer: Montrer après arrêt du scroll");
          isHiddenRef.current = false;
          gsap.to(header, {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
          });
        }
      }, 300);

      lastScrolly = currentScrolly;
    };

    // **CORRECTION 3: ScrollTrigger corrigé**
    console.log("Configuration de ScrollTrigger...");

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement, // Utiliser documentElement au lieu de body
      start: "top top",
      end: "bottom top", // Changer -=150 par bottom top
      scrub: 0.5, // Utiliser une valeur numérique
      markers: true, // Activer pour debug
      onUpdate: (self) => {
        console.log("ScrollTrigger onUpdate:", self.progress);

        // **CORRECTION 4: Vérifier si le header est visible**
        if (isHiddenRef.current) return; // Ne pas animer si header caché

        if (self.progress > 0.1) {
          gsap.to(header, {
            borderRadius: "20px",
            width: "calc(100% - 20px)",
            margin: "10px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)", // Correction: 3Opx -> 30px
            duration: 0.5,
          });
        } else {
          // Revenir au style initial si progress < 0.1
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
        console.log("ScrollTrigger: onEnterBack");
        gsap.to(header, {
          borderRadius: "0px",
          width: "100%",
          margin: "0px",
          boxShadow: "none",
          duration: 0.3,
        });
      },
    });

    // **CORRECTION 5: Forcer le refresh de ScrollTrigger**
    setTimeout(() => {
      ScrollTrigger.refresh();
      console.log("ScrollTrigger refresh effectué");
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
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); // Nettoyage complet
    };
  }, []);

  return (
    <div
      ref={headerRef}
      className="fixed top-0 z-50 left-0 w-full bg-blue-500" // Ajouter une bg-color pour voir
    >
      {children}
    </div>
  );
};

export default AnimateHeaderScroll;
```

## **Explications des corrections :**

### **Problème 1: ScrollTrigger ne s'exécute pas**

- **Cause**: Mauvaise configuration des paramètres `trigger` et `end`
- **Solution**:
  - `trigger: document.documentElement` au lieu de `document.body`
  - `end: "bottom top"` au lieu de `"-=150"`
  - `scrub: 0.5` (valeur numérique) au lieu de `true`

### **Problème 2: Le header ne réapparaît pas à la remontée**

- **Cause**: La logique ne gérait que la descente
- **Solution**: Ajouter une condition pour la remontée :

```jsx
else if (scrollDirection === 'up') {
  if (isHiddenRef.current) {
    // Montrer immédiatement
  }
}
```

### **Problème 3: `isHidden` ne se mettait pas à jour correctement**

- **Cause**: Utilisation d'une variable `let` qui crée des fermetures (closures)
- **Solution**: Utiliser `useRef` pour un état mutable :

```jsx
const isHiddenRef = useRef(false);
```

### **Problème 4: ScrollTrigger ne se déclenchait pas**

- **Solution**: Appeler `ScrollTrigger.refresh()` après le rendu

## **Test de debug :**

1. **Ouvrez la console** et vérifiez les logs
2. **Les markers ScrollTrigger** doivent apparaître (lignes colorées)
3. **Testez le scroll** dans les deux sens

Les logs devraient afficher :

- `"Initialisation de l'animation"`
- `"Configuration de ScrollTrigger..."`
- `"ScrollTrigger refresh effectué"`
- Les logs de scroll à chaque mouvement

Cette version devrait résoudre tous vos problèmes ! 🚀
