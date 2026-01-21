"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-black text-white pt-16 md:pt-20">
            {/* Background Decor */}
            <div className="absolute inset-0 bg-linear-to-b from-transparent to-black z-10" />
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-purple-900 via-transparent to-transparent" />

            {/* Content */}
            <div className="z-20 text-center max-w-4xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h2 className="text-sm md:text-base font-mono text-purple-400 tracking-[0.5em] mb-6 uppercase">
                        Private Intelligence Network
                    </h2>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
                    className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-linear-to-b from-white to-white/60"
                >
                    SILENT <br className="md:hidden" /> OPERATOR
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
                >
                    Access the capabilities that established markets can't provide.
                    <br />
                    <span className="text-white/80">Restricted to invite-only partners.</span>
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.a
                href="#capabilities"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 flex flex-col items-center gap-2 z-20 cursor-pointer"
            >
                <span className="text-[10px] uppercase tracking-widest text-white/30">Initiate Sequence</span>
                <div className="w-px h-12 bg-linear-to-b from-purple-500 to-transparent animate-pulse" />
            </motion.a>

        </section>
    );
}
