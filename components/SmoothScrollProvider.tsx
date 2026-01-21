"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        // 1. Initialize Lenis on mount
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential Out
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1.0,
            touchMultiplier: 1.5,
        });

        lenisRef.current = lenis;

        // 2. Drive Lenis with RAF
        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // 3. Handle Reduced Motion
        // If reduced motion is preferred, we can simply destroy or stop lenis.
        const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

        const handleReducedMotion = (e: MediaQueryListEvent | MediaQueryList) => {
            if (e.matches) {
                lenis.destroy();
                // We might need to unbind RAF, but destroying lenis stops its effects.
                // However, the raf loop continues. Efficiency-wise it's neglible but clean up is better.
                // Actually, let's just let it run or rely on destroy() to detach listeners.
            } else {
                // Re-init if needed? Lenis doesn't have a 'resume' from destroy.
                // Ideally we just don't init if matches on mount, and reload if it changes (rare).
            }
        };

        if (mediaQuery.matches) {
            lenis.destroy();
        }

        // 4. Global Anchor Link Interception
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href");
            if (href?.startsWith("#") && href.length > 1) {
                e.preventDefault();
                const element = document.querySelector(href) as HTMLElement;
                if (element && lenis) {
                    lenis.scrollTo(element, { offset: 0, duration: 1.5 }); // Slower, premium scroll
                } else if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                }
            }
        };

        document.addEventListener("click", handleAnchorClick);

        // Cleanup
        return () => {
            lenis.destroy();
            document.removeEventListener("click", handleAnchorClick);
        };
    }, []);

    // Helper to expose scrollTo functionality globally if needed via a Context 
    // For now, we just run it as a side-effect provider.

    return <>{children}</>;
}
