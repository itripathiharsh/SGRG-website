"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { MapPin, Navigation, Radio, Truck, Layers, Building, ShieldCheck } from "lucide-react";

interface NodePoint {
  id: string;
  name: string;
  shortLabel: string;
  category: "Headquarters" | "Corporate Hub" | "Fly Ash Sourcing" | "Quarry Corridor" | "Mega Project Site" | "Freight Corridor";
  x: number; // Percentage on map (0-100)
  y: number;
  labelPosition: "top" | "bottom";
  icon: typeof MapPin;
  description: string;
  stat: string;
  secondaryStat: string;
}

const strategicNodes: NodePoint[] = [
  {
    id: "ncr_hub",
    name: "Western UP & NCR Freight Gateway",
    shortLabel: "NCR / Western Corridor",
    category: "Freight Corridor",
    x: 18,
    y: 26,
    labelPosition: "bottom",
    icon: Truck,
    description: "High-density transit corridor connecting heavy materials logistics from NCR manufacturing terminals to central infrastructure routes.",
    stat: "Multi-Region Connectivity",
    secondaryStat: "1000+ Affiliated Network",
  },
  {
    id: "bundelkhand_quarry",
    name: "Bundelkhand Stone Quarries",
    shortLabel: "Bundelkhand Quarries",
    category: "Quarry Corridor",
    x: 22,
    y: 72,
    labelPosition: "top",
    icon: Layers,
    description: "Verified stone aggregate extraction and mechanical grading hubs supplying raw stone material, ballast, and GSB across North India.",
    stat: "Multi-Grade Stone Aggregates",
    secondaryStat: "Direct Quarry Extraction",
  },
  {
    id: "kanpur",
    name: "Kanpur Registered Head Office",
    shortLabel: "Kanpur Head Office",
    category: "Headquarters",
    x: 44,
    y: 50,
    labelPosition: "bottom",
    icon: Building,
    description: "Central dispatch commands, fleet administrative headquarters, and trading operations base operating continuously since 1997.",
    stat: "500+ Owned Tippers Command",
    secondaryStat: "Kidwai Nagar, Kanpur",
  },
  {
    id: "lucknow",
    name: "Lucknow Corporate Headquarters",
    shortLabel: "Lucknow Corporate Hub",
    category: "Corporate Hub",
    x: 58,
    y: 22,
    labelPosition: "top",
    icon: ShieldCheck,
    description: "Shalimar Iridium Corporate Suite overseeing group governance, technology innovation, and mega contractor partnerships.",
    stat: "Offices 903–904 Shalimar Iridium",
    secondaryStat: "Vibhuti Khand, Gomti Nagar",
  },
  {
    id: "ntpc_flyash",
    name: "Thermal Power Station Corridor",
    shortLabel: "Thermal Fly Ash Hub",
    category: "Fly Ash Sourcing",
    x: 66,
    y: 74,
    labelPosition: "bottom",
    icon: Layers,
    description: "Major industrial fly ash extraction and specialized bulk transport pipeline feeding ready-mix concrete and highway embankments.",
    stat: "High-Grade Fly Ash Supply",
    secondaryStat: "Direct Thermal Plant Link",
  },
  {
    id: "expressway_pnc",
    name: "Purvanchal & Bundelkhand Expressways",
    shortLabel: "Expressway Mega-Projects",
    category: "Mega Project Site",
    x: 84,
    y: 44,
    labelPosition: "top",
    icon: Navigation,
    description: "Primary material supply corridors for PNC Infratech, Apco Infratech, Vishal Infrastructure, and KEC International scopes.",
    stat: "₹25,000+ Cr Cumulative Scope",
    secondaryStat: "Active Expressway Logistics",
  },
];

export function CorridorMap() {
  const [selectedNode, setSelectedNode] = useState<NodePoint>(strategicNodes[2]); // Default to Kanpur

  return (
    <section className="section-pad bg-[var(--color-ink-900)] text-white relative overflow-hidden grid-overlay">
      <div className="container relative z-10">
        <Reveal>
          <SectionHeading
            eyebrow="Strategic Footprint"
            title="Uttar Pradesh Logistics & Supply Corridors"
            description="Explore our expansive operational network connecting verified quarries, thermal energy plants, corporate command hubs, and mega expressway sites."
            dark
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 items-center mt-6">
          {/* Interactive Stretched Map Canvas */}
          <div className="lg:col-span-8">
            <Reveal>
              <div className="relative aspect-[16/10] bg-[var(--color-brand-navy)]/80 rounded-3xl border border-white/10 p-6 md:p-8 overflow-hidden shadow-2xl">
                {/* Visual Map Grid Lines */}
                <div className="absolute inset-0 bg-[radial-gradient(#FCA311_1px,transparent_1px)] [background-size:28px_28px] opacity-15" />

                {/* Animated Connecting Corridor Lines across the whole canvas */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <defs>
                    <linearGradient id="corridorGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FCA311" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#FF631B" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>

                  {/* NCR <-> Kanpur */}
                  <line x1="18%" y1="26%" x2="44%" y2="50%" stroke="url(#corridorGradient)" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
                  {/* Bundelkhand <-> Kanpur */}
                  <line x1="22%" y1="72%" x2="44%" y2="50%" stroke="url(#corridorGradient)" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.7" />
                  {/* Kanpur <-> Lucknow */}
                  <line x1="44%" y1="50%" x2="58%" y2="22%" stroke="url(#corridorGradient)" strokeWidth="3" opacity="0.9" />
                  {/* Kanpur <-> Thermal Fly Ash */}
                  <line x1="44%" y1="50%" x2="66%" y2="74%" stroke="url(#corridorGradient)" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.7" />
                  {/* Lucknow <-> Expressway Mega Sites */}
                  <line x1="58%" y1="22%" x2="84%" y2="44%" stroke="url(#corridorGradient)" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
                  {/* Thermal Fly Ash <-> Expressway Mega Sites */}
                  <line x1="66%" y1="74%" x2="84%" y2="44%" stroke="url(#corridorGradient)" strokeWidth="2" strokeDasharray="6 4" opacity="0.6" />
                </svg>

                {/* Stretched Interactive Nodes */}
                {strategicNodes.map((node) => {
                  const isSelected = selectedNode.id === node.id;
                  const Icon = node.icon;
                  return (
                    <div
                      key={node.id}
                      style={{ left: `${node.x}%`, top: `${node.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      {/* Node Trigger Button */}
                      <button
                        onClick={() => setSelectedNode(node)}
                        className="relative flex items-center justify-center p-2 group cursor-pointer focus:outline-none"
                      >
                        {/* Pulse Waves */}
                        {isSelected && (
                          <>
                            <span className="absolute w-12 h-12 rounded-full bg-[var(--color-brand-amber)]/25 animate-ping" />
                            <span className="absolute w-8 h-8 rounded-full bg-[var(--color-brand-orange)]/40 animate-pulse" />
                          </>
                        )}
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
                            isSelected
                              ? "bg-[var(--color-brand-orange)] scale-125 ring-4 ring-white/30 text-white"
                              : "bg-[var(--color-brand-amber)] hover:scale-115 text-[var(--color-ink-900)]"
                          }`}
                        >
                          <Radio className="w-3.5 h-3.5" />
                        </span>
                      </button>

                      {/* Stretched Distinct Label Pill */}
                      <button
                        onClick={() => setSelectedNode(node)}
                        className={`absolute left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg text-[12px] font-bold whitespace-nowrap transition-all duration-300 shadow-md ${
                          node.labelPosition === "top" ? "bottom-7" : "top-7"
                        } ${
                          isSelected
                            ? "bg-[var(--color-brand-orange)] text-white shadow-black/50 scale-105"
                            : "bg-[var(--color-ink-900)]/90 text-white/90 border border-white/20 hover:border-white/50 hover:text-white"
                        }`}
                      >
                        {node.shortLabel}
                      </button>
                    </div>
                  );
                })}

                {/* Map Bottom Legend */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[12px] text-white/60 bg-[var(--color-ink-900)]/90 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10">
                  <div className="flex items-center gap-2">
                    <Navigation className="w-3.5 h-3.5 text-[var(--color-brand-amber)]" />
                    <span>Active Freight & Material Pipelines</span>
                  </div>
                  <span className="text-[var(--color-brand-amber)] font-semibold">Click any hub to view live telemetry</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Detailed Node Information Card */}
          <div className="lg:col-span-4">
            <Reveal direction="right">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white/5 border border-white/15 rounded-3xl p-7 backdrop-blur-md shadow-xl"
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-brand-amber)]/15 border border-[var(--color-brand-amber)]/30 text-[var(--color-brand-amber)] text-[12px] font-semibold uppercase tracking-wider mb-4">
                    <MapPin className="w-3.5 h-3.5" /> {selectedNode.category}
                  </span>

                  <h3 className="text-h4 text-white font-bold mb-3">
                    {selectedNode.name}
                  </h3>

                  <p className="text-white/75 text-[14px] leading-relaxed mb-6">
                    {selectedNode.description}
                  </p>

                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-[11px] text-white/40 uppercase tracking-wider font-semibold mb-1">
                        Operational Scope
                      </div>
                      <div className="text-[15px] font-bold text-white">
                        {selectedNode.stat}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <span className="text-[12px] text-white/50">Location / Route:</span>
                      <span className="text-[13px] font-semibold text-[var(--color-brand-amber)]">
                        {selectedNode.secondaryStat}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
