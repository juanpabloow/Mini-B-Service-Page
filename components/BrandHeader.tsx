"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function BrandHeader() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 pointer-events-none">
            <div className="p-4 md:p-6 flex items-center">
                <Link
                    href="/"
                    className="group flex items-center gap-3 pointer-events-auto outline-none transition-all focus-visible:ring-2 focus-visible:ring-purple-500 rounded-md p-1"
                    aria-label="Mini-B Home"
                >
                    {/* Logo Container */}
                    <div className="relative w-[28px] h-[28px] md:w-[34px] md:h-[34px] transition-transform duration-300 group-hover:scale-105">
                        <Image
                            src="/logo.png"
                            alt="Mini-B Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Branding Text */}
                    <div className="flex flex-col relative">
                        <span className="font-space-grotesk text-base md:text-lg font-medium tracking-[0.02em] text-white/90 group-hover:text-white transition-colors duration-300">
                            Mini-B
                        </span>

                        {/* Animated Underline */}
                        <motion.div
                            className="absolute -bottom-1 left-0 h-px bg-purple-500"
                            initial={{ width: 0, opacity: 0 }}
                            whileHover={{ width: "100%", opacity: 1 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        />

                        {/* Toxic Green Hover Indicator (Dot) */}
                        <motion.div
                            className="absolute -right-2 top-1.5 w-1 h-1 bg-[#39FF14] rounded-full shadow-[0_0_8px_#39FF14]"
                            initial={{ opacity: 0, scale: 0 }}
                            whileHover={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2 }}
                        />
                    </div>
                </Link>
            </div>
        </header>
    );
}
