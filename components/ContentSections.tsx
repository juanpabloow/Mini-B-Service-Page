"use client";

import { motion } from "framer-motion";
import { Check, Terminal, Cpu, Network, Lock, Zap } from "lucide-react";

// Shared Section Wrapper
function Section({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`min-h-[60vh] flex flex-col justify-center py-24 border-b border-white/5 last:border-0 ${className}`}
        >
            <h3 className="text-xs font-mono text-purple-400 mb-8 uppercase tracking-[0.2em] flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-500 rounded-full" />
                {title}
            </h3>
            {children}
        </motion.div>
    );
}

// 1. Capabilities
export function Capabilities() {
    const items = ["Predictive Neural Networks", "Autonomous Agent Swarms", "Sentiment Decoding", "Market Pattern Recognition"];
    return (
        <div id="capabilities">
            <Section title="Capabilities">
                <ul className="space-y-6">
                    {items.map((item, i) => (
                        <li key={i} className="text-3xl md:text-5xl font-light tracking-tight text-white/90 hover:text-white transition-colors cursor-default group">
                            <span className="text-white/20 text-lg align-top mr-4 group-hover:text-purple-500 transition-colors">0{i + 1}</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </Section>
        </div>
    );
}

// 2. Automations
export function Automations() {
    return (
        <Section title="High-leverage Automations">
            <div className="grid gap-8">
                {[
                    { head: "Zero-Touch Scaling", desc: "Infrastructure that breathes with demand. No manual intervention." },
                    { head: "Recursive Self-Improvement", desc: "Models that retrain on edge cases automatically discovered in production." },
                    { head: "Synthetic Data Generation", desc: "Bypassing data scarcity with high-fidelity generated datasets." }
                ].map((item, i) => (
                    <div key={i} className="group border-l-2 border-white/10 pl-6 hover:border-[#39FF14] transition-colors duration-500">
                        <h4 className="text-xl text-white font-medium mb-2 group-hover:text-[#39FF14] transition-colors">{item.head}</h4>
                        <p className="text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
}

// 3. Model Ops / Agents
export function ModelOps() {
    return (
        <Section title="Model Ops / Agents">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                    { icon: Terminal, label: "Code Interpreter", status: "Active" },
                    { icon: Cpu, label: "Reasoning Core", status: "Standby" },
                    { icon: Network, label: "Swarm Coordinator", status: "Active" },
                    { icon: Lock, label: "Privacy Enclave", status: "Locked" }
                ].map((agent, i) => (
                    <div key={i} className="bg-white/5 p-6 rounded-lg border border-white/5 hover:border-purple-500/50 hover:bg-white/10 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <agent.icon className="w-6 h-6 text-white/50 group-hover:text-purple-400 transition-colors" />
                            <span className="text-[10px] uppercase font-mono border border-white/10 px-2 py-1 rounded text-white/40 group-hover:border-[#39FF14]/50 group-hover:text-[#39FF14] transition-colors">
                                {agent.status}
                            </span>
                        </div>
                        <div className="text-lg font-medium">{agent.label}</div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

// 4. Integrations
export function Integrations() {
    // Conceptual placeholder logos (just names for now to avoid svg bloat)
    return (
        <Section title="Native Integrations">
            <div className="flex flex-wrap gap-4 text-white/40 font-mono text-sm">
                {["OPENAI_ENTERPRISE", "ANTHROPIC_CLAUDE_V3", "HUGGING_FACE_HUB", "PINECONE_DB", "VERCEL_EGE", "AWS_BEDROCK"].map((tech, i) => (
                    <span key={i} className="border border-white/10 px-4 py-2 hover:bg-white hover:text-black hover:border-white transition-all cursor-crosshair">
                        {tech}
                    </span>
                ))}
            </div>
        </Section>
    )
}

// 5. Engagement
export function Engagement() {
    return (
        <Section title="Engagement Process">
            <div className="space-y-12 relative border-l border-white/10 ml-3 pl-8 md:pl-12">
                {[
                    { step: "Audit", text: "We deconstruct your current bottleneck." },
                    { step: "Inject", text: "We deploy the silent operator agents." },
                    { step: "Scale", text: "You passively accrue leverage." }
                ].map((item, i) => (
                    <div key={i} className="relative">
                        <div className="absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 bg-black border border-white/20 rounded-full flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
                        </div>
                        <h4 className="text-2xl text-white font-light mb-2">{item.step}</h4>
                        <p className="text-white/50">{item.text}</p>
                    </div>
                ))}
            </div>
        </Section>
    )
}

// 6. Access (CTA)
export function Access() {
    return (
        <Section title="Access" className="min-h-[40vh]!">
            <div className="p-8 md:p-12 border border-white/10 bg-linear-to-br from-white/5 to-transparent rounded-sm text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Ready to go dark?</h2>
                <p className="text-white/60 mb-8 max-w-md mx-auto">
                    Limited spots available for the Q3 cohort.
                    Encryption keys will be provided upon acceptance.
                </p>
                <button className="bg-white text-black px-8 py-4 font-mono uppercase tracking-widest text-sm hover:bg-[#39FF14] transition-colors duration-300">
                    Request Encrypted Link
                </button>
            </div>
        </Section>
    )
}
