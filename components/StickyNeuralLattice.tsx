"use client";

import { motion, MotionValue, useTransform, Easing, cubicBezier } from "framer-motion";
import { useMemo } from "react";

interface LatticeProps {
    progress: MotionValue<number>;
    className?: string; // e.g. w-[360px] h-[360px]
}

interface NodeData {
    id: number;
    cx: number;
    cy: number;
    ex: number;
    ey: number;
    r: number;
}

interface EdgeData {
    source: number;
    target: number;
    dashOffsetStart: number;
}

// --- CONFIG ---
const NODE_COUNT = 38;
const SVG_SIZE = 400; // coordinate space
const K_NEIGHBORS = 3;
// Milestones for green pings (approx scroll percentages)
const MILESTONES = [0.05, 0.25, 0.45, 0.65, 0.85];

// --- HELPERS ---
// Simple PRNG for deterministic layout
function sfc32(a: number, b: number, c: number, d: number) {
    return function () {
        a >>>= 0; b >>>= 0; c >>>= 0; d >>>= 0;
        var t = (a + b) | 0;
        a = b ^ b >>> 9;
        b = c + (c << 3) | 0;
        c = (c << 21) | 0;
        d = d + 1 | 0;
        t = t + d | 0;
        c = c + t | 0;
        return (t >>> 0) / 4294967296;
    }
}

// Easing function for the expansion
const transformEase = cubicBezier(0.4, 0, 0.2, 1);

export default function StickyNeuralLattice({ progress, className = "" }: LatticeProps) {
    // Pre-calculate Lattice Data ONCE
    const latticeData = useMemo(() => {
        const rand = sfc32(1337, 8888, 9999, 1234); // Seed

        // 1. Generate Nodes
        const nodes: NodeData[] = [];
        for (let i = 0; i < NODE_COUNT; i++) {
            // Compact Position (Start): Clustered near center
            // Center is 200,200. Range: 150-250
            const cx = 200 + (rand() - 0.5) * 80;
            const cy = 200 + (rand() - 0.5) * 80;

            // Expanded Position (End): Spread out
            // Range: 20-380
            const ex = 200 + (rand() - 0.5) * 360;
            const ey = 200 + (rand() - 0.5) * 360;

            // Ensure we don't go too crazy on edges (clamp)
            const clamp = (v: number) => Math.max(20, Math.min(380, v));

            nodes.push({
                id: i,
                cx, cy,
                ex: clamp(ex), ey: clamp(ey),
                r: 1.5 + rand() * 1.5 // size variance
            });
        }

        // 2. Generate Edges (k-nearest)
        const edges: EdgeData[] = [];
        for (let i = 0; i < nodes.length; i++) {
            // Find distances to all other nodes
            const dists = nodes.map((n, idx) => {
                if (idx === i) return { idx, d: Infinity };

                // Use expanded distance for topological clean-ness.
                const ex_dx = n.ex - nodes[i].ex;
                const ex_dy = n.ey - nodes[i].ey;
                return { idx, d: Math.sqrt(ex_dx * ex_dx + ex_dy * ex_dy) };
            });

            // Sort and pick K
            dists.sort((a, b) => a.d - b.d);
            for (let k = 0; k < K_NEIGHBORS; k++) {
                const potentialNeighbor = dists[k];
                // Store unique edge (min-max) to avoid duplication
                if (potentialNeighbor.idx > i) {
                    edges.push({
                        source: i,
                        target: potentialNeighbor.idx,
                        // Random dash offset for pulse variation
                        dashOffsetStart: rand() * 100
                    });
                }
            }
        }

        return { nodes, edges };
    }, []);

    // --- TRANSFORMS (MAPPED PER NODE/EDGE) ---
    // Note: We can't call useTransform inside a loop nicely if array size varies, 
    // but here size is constant. We will render components that use useTransform inside them.

    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            {/* Container for the SVG */}
            <svg
                viewBox="0 0 400 400"
                className="w-full h-full overflow-visible"
            >
                <defs>
                    {/* Glow Filter */}
                    <filter id="glow-purple" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <filter id="glow-toxic" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* EDGES LAYER */}
                {latticeData.edges.map((edge, i) => (
                    <EdgeItem
                        key={`edge-${i}`}
                        edge={edge}
                        nodes={latticeData.nodes}
                        progress={progress}
                    />
                ))}

                {/* NODES LAYER */}
                {latticeData.nodes.map((node, i) => (
                    <NodeItem
                        key={`node-${i}`}
                        node={node}
                        progress={progress}
                        index={i}
                    />
                ))}

            </svg>
        </div>
    );
}

// --- SUB COMPONENTS FOR MEMOIZED TRANSFORMS ---

function NodeItem({ node, progress, index }: { node: NodeData, progress: MotionValue<number>, index: number }) {
    // Interpolate position
    const x = useTransform(progress, [0, 1], [node.cx, node.ex], { ease: transformEase });
    const y = useTransform(progress, [0, 1], [node.cy, node.ey], { ease: transformEase });

    // Milestones Ping Logic
    const isActiveNode = index % 5 === 0; // ~20% of nodes logic

    // Color Transform
    // Base: White. Active Ping: Toxic Green (#39FF14)
    const inputs = [0];
    const colors = ["#ffffff"];
    const opacities = [0.6];

    MILESTONES.forEach(m => {
        if (isActiveNode) {
            inputs.push(m - 0.03, m, m + 0.03);
            colors.push("#ffffff", "#39FF14", "#ffffff");
            opacities.push(0.6, 1, 0.6); // Flash brighter
        }
    });
    inputs.push(1);
    colors.push("#ffffff");
    opacities.push(0.6);

    const fill = useTransform(progress, inputs, colors);
    const opacity = useTransform(progress, inputs, opacities);

    return (
        <motion.circle
            cx={x}
            cy={y}
            r={node.r}
            fill={fill}
            opacity={opacity}
            style={{ x: 0, y: 0 }}
        />
    )
}

function EdgeItem({ edge, nodes, progress }: { edge: EdgeData, nodes: NodeData[], progress: MotionValue<number> }) {
    const source = nodes[edge.source];
    const target = nodes[edge.target];

    const x1 = useTransform(progress, [0, 1], [source.cx, source.ex], { ease: transformEase });
    const y1 = useTransform(progress, [0, 1], [source.cy, source.ey], { ease: transformEase });
    const x2 = useTransform(progress, [0, 1], [target.cx, target.ex], { ease: transformEase });
    const y2 = useTransform(progress, [0, 1], [target.cy, target.ey], { ease: transformEase });

    // Map progress 0 -> 1 to an opacity curve for this edge.
    const baseOpacity = useTransform(progress, [0, 1], [0.15, 0.4]);

    return (
        <motion.line
            x1={x1} y1={y1}
            x2={x2} y2={y2}
            stroke="#8B5CF6" // Purple
            strokeWidth="1"
            strokeOpacity={baseOpacity}
            style={{ x: 0, y: 0 }}
        />
    )
}
