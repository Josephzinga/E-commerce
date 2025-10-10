"use client";

/*class LoadingManager {
  progress: number;
  loadingBar: HTMLElement | null;
  interval: NodeJS.Timeout | null = null;
  constructor() {
    this.progress = 0;
    this.loadingBar = document.getElementById("loading-bar");
    console.log(this.loadingBar);
    this.initialize();
  }

  initialize() {
    this.setupLinkInterception();
    this.setupBrowserEvents();
  }

  setupLinkInterception() {
    document.addEventListener("click", (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a");
      if (link && this.shouldIntercept(link)) {
        e.preventDefault();
        this.startLoading();
        setTimeout(() => {
          window.location.href = link.href;
        }, 600);
      }
    });
  }

  setupBrowserEvents() {
    // Démarrer le loading quand la page se décharge
    window.addEventListener("beforeunload", () => {
      this.startLoading();
    });

    // Arrêter le loading quand la page est chargée
    window.addEventListener("load", () => {
      this.completeLoading();
    });
  }

  shouldIntercept(link: HTMLAnchorElement) {
    return (
      link.href &&
      !link.target &&
      link.href.startsWith(window.location.origin) &&
      !link.href.includes("#")
    );
  }

  startLoading() {
    if (!this.loadingBar) return;
    this.loadingBar.classList.remove("hidden");
    this.progress = 10;
    this.updateProgress();

    // Simulation de progression
    this.interval = setInterval(() => {
      if (this.progress < 90) {
        this.progress += Math.random() * 10;
        this.updateProgress();
      }
    }, 200);
  }

  updateProgress() {
    if (!this.loadingBar) return;
    this.loadingBar.style.width = `${this.progress}%`;
  }

  completeLoading() {
    if (!this.loadingBar) return;
    if (this.interval) clearInterval(this.interval);
    this.progress = 100;
    this.updateProgress();

    setTimeout(() => {
      if (!this.loadingBar) return;
      this.loadingBar.classList.add("hidden");
      this.progress = 0;
      this.updateProgress();
    }, 300);
  }
}

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
  new LoadingManager();
  retç
});
*/

import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

interface Props {
  children?: React.ReactNode;
}
const ProgressBarProvider = ({ children }: Props) => (
  <>
    {children}
    <ProgressBar
      height="5px"
      color="#3460e6ff"
      options={{ showSpinner: false }}
      shallowRouting
    />
  </>
);

export default ProgressBarProvider;
