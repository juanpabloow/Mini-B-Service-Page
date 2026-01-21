"use client";

import { useRef } from "react";
import { useSmoothScrollProgress } from "@/hooks/useSmoothScrollProgress";
import StickyNeuralLattice from "./StickyNeuralLattice";

export default function StickyScrollLayout({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Track scroll progress of the ENTIRE container
    // When container is 0% visible, progress 0
    // When container is fully scrolled, progress 1
    const { smoothProgress } = useSmoothScrollProgress(containerRef, ["start start", "end end"]);

    return (
        <div
            ref={containerRef}
            className="relative w-full min-h-[300vh] flex flex-col md:flex-row bg-black"
        >
            {/* 
        LEFT COLUMN (STICKY)
        - Height: 100vh
        - Sticky top-0
        - Contains the Logo
      */}
            <div className="md:w-1/2 h-[50vh] md:h-screen sticky top-0 flex items-center justify-center border-r border-white/5 bg-black z-10">
                <div className="relative w-full h-full flex items-center justify-center">
                    {/* Background elements for vibe */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-purple-900/20 via-black to-black opacity-50" />

                    <StickyNeuralLattice
                        progress={smoothProgress}
                        className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] z-20"
                    />

                    <div className="absolute bottom-10 left-10 text-xs font-mono text-white/30 tracking-[0.2em] hidden md:block">
                        SYSTEM_STATUS: ONLINE<br />
                        ENCRYPTION: AES-256<br />
                        NODE: TOKYO-03
                    </div>
                </div>
            </div>

            {/* 
        RIGHT COLUMN (SCROLLABLE CONTENT)
        - Pushes the height of the container
        - Contains the actual sections
      */}
            <div className="w-full md:w-1/2 flex flex-col relative z-20">
                {/* Spacing to start content a bit lower feels more editorial */}
                <div className="h-[20vh] md:h-[50vh] w-full" />

                <div className="px-6 md:px-12 pb-32">
                    {children}
                </div>

                {/* Extra space at bottom to allow full scroll through */}
                <div className="h-[50vh] w-full" />
            </div>
        </div>
    );
}
