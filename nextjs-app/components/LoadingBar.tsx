"use client";
interface Loading {
  progress: number;
  loadingBar: React.ReactHTMLElement<HTMLDivElement>;
}
class LoadingManager<Loading> {
  constructor() {
    this.progress = 0;
    this.loadingBar = document.getElementById("loading-bar");
    this.initialize();
  }

  initialize() {
    this.setupLinkInterception();
    this.setupBrowserEvents();
  }

  setupLinkInterception() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a");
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

  shouldIntercept(link) {
    return (
      link.href &&
      !link.target &&
      link.href.startsWith(window.location.origin) &&
      !link.href.includes("#")
    );
  }

  startLoading() {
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
    this.loadingBar.style.width = `${this.progress}%`;
  }

  completeLoading() {
    clearInterval(this.interval);
    this.progress = 100;
    this.updateProgress();

    setTimeout(() => {
      this.loadingBar.classList.add("hidden");
      this.progress = 0;
      this.updateProgress();
    }, 300);
  }
}

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
  new LoadingManager();
});
