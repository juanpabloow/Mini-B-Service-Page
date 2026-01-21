"use client";

import { useScroll, useSpring, useTransform, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Custom hook to create a smoothed scroll progress value.
 * It uses a requestAnimationFrame loop to lerp a motion value towards the
 * actual scroll progress, ensuring that even instant scroll jumps result in
 * a visible animation (catch-up effect).
 * 
 * @param targetRef - The element to track scroll progress for
 * @param offset - Offset for useScroll (default: ["start start", "end end"])
 * @param smoothFactor - Lerp factor (default: 0.1)
 */
export function useSmoothScrollProgress(
    targetRef: React.RefObject<any>,
    offset: any = ["start start", "end end"],
    smoothFactor = 0.08
) {
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: offset,
    });

    const smoothProgress = useMotionValue(0);
    const scrollRef = useRef(0);

    // Sync scrollYProgress to a mutable ref for the loop to read
    useEffect(() => {
        return scrollYProgress.on("change", (v) => {
            scrollRef.current = v;
        });
    }, [scrollYProgress]);

    useEffect(() => {
        let animationFrameId: number;

        const loop = () => {
            const current = smoothProgress.get();
            const target = scrollRef.current;
            const diff = target - current;

            // If difference is small, snap to target to save CPU
            if (Math.abs(diff) < 0.0001) {
                if (current !== target) smoothProgress.set(target);
            } else {
                // Lerp
                const next = current + diff * smoothFactor;
                smoothProgress.set(next);
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        loop();

        return () => cancelAnimationFrame(animationFrameId);
    }, [smoothFactor, smoothProgress]);

    return { rawProgress: scrollYProgress, smoothProgress };
}
