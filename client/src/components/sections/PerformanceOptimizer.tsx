import { useEffect, useRef, useState } from "react";

export function PerformanceOptimizer() {
  useEffect(() => {
    // Preload critical resources
    const preloadResources = () => {
      const criticalImages = [
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600"
      ];

      criticalImages.forEach(src => {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = src;
        document.head.appendChild(link);
      });
    };

    // Lazy load non-critical images
    const lazyLoadImages = () => {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            img.src = img.dataset.src || "";
            img.classList.remove("lazy");
            observer.unobserve(img);
          }
        });
      });

      document.querySelectorAll("img[data-src]").forEach(img => {
        imageObserver.observe(img);
      });
    };

    // Optimize third-party scripts
    const optimizeScripts = () => {
      // Defer non-critical JavaScript
      const scripts = document.querySelectorAll("script:not([async]):not([defer])");
      scripts.forEach(script => {
        if (!script.src.includes("critical")) {
          script.setAttribute("defer", "");
        }
      });
    };

    // Service Worker for caching
    const registerServiceWorker = () => {
      if ("serviceWorker" in navigator && "caches" in window) {
        navigator.serviceWorker.register("/sw.js").catch(err => {
          console.log("SW registration failed");
        });
      }
    };

    // Cache critical resources
    const cacheResources = async () => {
      if ("caches" in window) {
        try {
          const cache = await caches.open("mit-programmer-v1");
          const resourcesToCache = [
            "/",
            "/api/team",
            "/api/blog",
            "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          ];
          
          await cache.addAll(resourcesToCache);
        } catch (error) {
          console.log("Caching failed");
        }
      }
    };

    // Performance monitoring
    const monitorPerformance = () => {
      // Monitor Core Web Vitals
      if (typeof PerformanceObserver !== "undefined") {
        try {
          const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (entry.entryType === "largest-contentful-paint") {
                console.log("LCP:", entry.startTime);
              }
              if (entry.entryType === "first-input") {
                const fidEntry = entry as any;
                console.log("FID:", fidEntry.processingStart - fidEntry.startTime);
              }
            }
          });

          observer.observe({ entryTypes: ["largest-contentful-paint", "first-input"] });
        } catch (error) {
          console.log("Performance monitoring not available");
        }
      }
    };

    // Initialize optimizations
    preloadResources();
    lazyLoadImages();
    optimizeScripts();
    registerServiceWorker();
    cacheResources();
    monitorPerformance();

    // Cleanup
    return () => {
      // Cleanup observers if needed
    };
  }, []);

  return null; // This component doesn't render anything
}

// Helper hook for image lazy loading
export function useLazyImage(src: string, placeholder?: string) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          img.src = src;
          img.onload = () => setLoaded(true);
          observer.unobserve(img);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(img);

    return () => observer.disconnect();
  }, [src]);

  return { imgRef, loaded, src: loaded ? src : placeholder };
}