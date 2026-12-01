"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BellRing,
  Building2,
  FileText,
  KeyRound,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";

type DemoTabId = "mapping" | "leases" | "operations" | "analytics";

interface DemoTab {
  id: DemoTabId;
  index: string;
  label: string;
  caption: string;
}

const DEMO_TABS: DemoTab[] = [
  {
    id: "mapping",
    index: "01",
    label: "Asset Mapping",
    caption: "Spatial inventory & utilisation layers",
  },
  {
    id: "leases",
    index: "02",
    label: "Lease & Alerts",
    caption: "Contract tracking & expiry monitoring",
  },
  {
    id: "operations",
    index: "03",
    label: "Access & Community",
    caption: "Occupancy, gates & service coordination",
  },
  {
    id: "analytics",
    index: "04",
    label: "Energy & AI",
    caption: "Resource telemetry & performance insights",
  },
];

const MAP_ZONES = [
  {
    id: "north",
    code: "Z-01",
    name: "North Retail Concourse",
    category: "Retail & F&B",
    status: "Active Anchor",
    metric: "94% Occupied",
    x: 24,
    y: 30,
  },
  {
    id: "east",
    code: "Z-02",
    name: "East Commercial Block",
    category: "Flexible Workspace",
    status: "Repositioning",
    metric: "78% Occupied",
    x: 68,
    y: 34,
  },
  {
    id: "roof",
    code: "Z-03",
    name: "Central Rooftop Deck",
    category: "Solar & Activation",
    status: "Monetisation Opportunity",
    metric: "Unused 4,200 sqm",
    x: 46,
    y: 56,
  },
  {
    id: "south",
    code: "Z-04",
    name: "South Transit Forecourt",
    category: "Outdoor Media & Parking",
    status: "Concession Active",
    metric: "6 Displays + EV Bays",
    x: 72,
    y: 74,
  },
];

const SAMPLE_LEASES = [
  {
    unit: "Atrium Pavilion A-04",
    category: "Specialty F&B",
    expiry: "45 Days",
    state: "alert",
    action: "Renewal terms under review",
  },
  {
    unit: "Tower Floor 06–07",
    category: "GCC Workspace",
    expiry: "34 Months",
    state: "active",
    action: "Escalation schedule active",
  },
  {
    unit: "South Plaza Kiosk Band",
    category: "Outdoor Concession",
    expiry: "18 Days",
    state: "alert",
    action: "Expiry alert triggered",
  },
  {
    unit: "Logistics Annex B-02",
    category: "Urban Fulfilment",
    expiry: "22 Months",
    state: "active",
    action: "Fit-out & SLA compliant",
  },
];

const BUILDING_LAYERS = [
  {
    name: "Retail & Public Concourse",
    occupancy: "92%",
    gates: "14 / 14 Access Points Online",
    requests: "3 Active Vendor Tickets",
    community: "Weekend Pop-up Market Scheduled",
  },
  {
    name: "Commercial & Workspace Floors",
    occupancy: "86%",
    gates: "Biometric & QR Turnstiles Active",
    requests: "1 Preventive HVAC Check",
    community: "Tenant Portal Onboarding Live",
  },
  {
    name: "Parking & Service Bays",
    occupancy: "74%",
    gates: "ANPR Barrier Integration Online",
    requests: "0 Open Maintenance Alerts",
    community: "Dynamic Tariff Window Enabled",
  },
];

const ENERGY_SERIES = [38, 44, 41, 52, 49, 64, 71, 68, 79, 84, 82, 91];
const YIELD_SERIES = [42, 45, 50, 48, 57, 61, 65, 70, 74, 78, 83, 88];

function AssetMappingDemo() {
  const [selectedId, setSelectedId] = useState(MAP_ZONES[0].id);
  const selected = MAP_ZONES.find((z) => z.id === selectedId) ?? MAP_ZONES[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-5 lg:col-span-7">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="relative flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">
          <span>Site & Parcel Grid</span>
          <span className="text-[#FFE100]">4 Mapped Zones</span>
        </div>

        {/* Architectural zone outlines */}
        <svg viewBox="0 0 400 220" className="relative mt-4 h-52 w-full" aria-hidden="true">
          <rect x="24" y="24" width="140" height="84" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          <rect x="196" y="24" width="176" height="84" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
          <rect x="92" y="122" width="170" height="72" rx="14" fill="rgba(255,225,0,0.04)" stroke="rgba(255,225,0,0.28)" strokeDasharray="4 4" />
          <rect x="278" y="126" width="94" height="68" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
        </svg>

        {/* Interactive pins */}
        {MAP_ZONES.map((zone) => {
          const isActive = zone.id === selected.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => setSelectedId(zone.id)}
              style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
                isActive
                  ? "z-10 border-[#FFE100] bg-[#FFE100] text-black shadow-lg shadow-[#FFE100]/20"
                  : "border-white/20 bg-black/85 text-white/80 hover:border-white/50"
              }`}
            >
              <MapPin className="h-3 w-3" />
              <span>{zone.code}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[#FFE100]">{selected.code}</span>
            <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              {selected.status}
            </span>
          </div>
          <h4 className="mt-4 text-xl font-light uppercase tracking-[0.04em] text-white">
            {selected.name}
          </h4>
          <p className="mt-2 text-sm text-white/60">{selected.category}</p>
        </div>

        <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.15em]">
            <span className="text-white/45">Utilisation Snapshot</span>
            <span className="font-bold text-[#FFE100]">{selected.metric}</span>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {MAP_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setSelectedId(z.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  z.id === selected.id
                    ? "bg-white text-black"
                    : "border border-white/15 text-white/60 hover:text-white"
                }`}
              >
                {z.code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaseAlertsDemo() {
  const [filter, setFilter] = useState<"all" | "alert">("all");
  const visible = filter === "all" ? SAMPLE_LEASES : SAMPLE_LEASES.filter((l) => l.state === "alert");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
          <FileText className="h-4 w-4 text-[#FFE100]" />
          <span>Lease, Concession & Renewal Registry</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              filter === "all" ? "bg-[#FFE100] text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            All Contracts
          </button>
          <button
            type="button"
            onClick={() => setFilter("alert")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              filter === "alert" ? "bg-[#FFE100] text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            Expiry Alerts
          </button>
        </div>
      </div>

      <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#080808]">
        {visible.map((row) => (
          <div
            key={row.unit}
            className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 sm:items-center"
          >
            <div className="sm:col-span-4">
              <p className="text-sm font-medium text-white">{row.unit}</p>
              <p className="text-xs text-white/50">{row.category}</p>
            </div>
            <div className="sm:col-span-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${
                  row.state === "alert"
                    ? "bg-[#FFE100]/15 text-[#FFE100]"
                    : "bg-white/10 text-white/75"
                }`}
              >
                <BellRing className="h-3 w-3" />
                {row.expiry}
              </span>
            </div>
            <p className="text-xs text-white/65 sm:col-span-5 sm:text-right">{row.action}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function OperationsAccessDemo() {
  const [layerIdx, setLayerIdx] = useState(0);
  const layer = BUILDING_LAYERS[layerIdx];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col gap-2.5 lg:col-span-5">
        {BUILDING_LAYERS.map((item, idx) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setLayerIdx(idx)}
            className={`rounded-2xl border p-4 text-left transition-colors ${
              idx === layerIdx
                ? "border-[#FFE100]/60 bg-[#FFE100]/10 text-white"
                : "border-white/10 bg-[#080808] text-white/65 hover:border-white/25 hover:text-white"
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#FFE100]">
              Layer 0{idx + 1}
            </p>
            <p className="mt-1.5 text-sm font-medium">{item.name}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#080808] p-6 sm:grid-cols-2 lg:col-span-7">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <Building2 className="h-3.5 w-3.5 text-[#FFE100]" />
            <span>Occupancy</span>
          </div>
          <p className="mt-3 text-3xl font-extralight text-white">{layer.occupancy}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <KeyRound className="h-3.5 w-3.5 text-[#FFE100]" />
            <span>Access Control</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.gates}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <Activity className="h-3.5 w-3.5 text-[#FFE100]" />
            <span>Service Queue</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.requests}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <Sparkles className="h-3.5 w-3.5 text-[#FFE100]" />
            <span>Community & Activation</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.community}</p>
        </div>
      </div>
    </div>
  );
}

function EnergyAnalyticsDemo() {
  const [mode, setMode] = useState<"energy" | "yield">("energy");
  const series = mode === "energy" ? ENERGY_SERIES : YIELD_SERIES;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
          <Zap className="h-4 w-4 text-[#FFE100]" />
          <span>
            {mode === "energy"
              ? "Energy & Resource Utilisation Telemetry"
              : "Commercial Yield & AI Insights"}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("energy")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              mode === "energy" ? "bg-[#FFE100] text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            Energy Systems
          </button>
          <button
            type="button"
            onClick={() => setMode("yield")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              mode === "yield" ? "bg-[#FFE100] text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            AI Performance
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#080808] p-6">
        <div className="flex h-36 items-end gap-2 sm:gap-3">
          {series.map((val, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center gap-2">
              <div className="flex w-full flex-1 items-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 0.45, delay: i * 0.03 }}
                  className={`w-full rounded-t-md ${
                    i >= 9 ? "bg-[#FFE100]" : "bg-white/20"
                  }`}
                />
              </div>
              <span className="font-mono text-[10px] text-white/40">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <span>
            {mode === "energy"
              ? "AI Advisory: Shift chillers off-peak and evaluate South Block solar array integration."
              : "AI Advisory: Re-tier underutilised atrium kiosks ahead of upcoming Q3 renewal cycle."}
          </span>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFE100]">
            Live Telemetry Pattern
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive product demonstration showcase representing ByRoice's
 * Software & AI modules for Real Estate Digital Asset Management.
 */
export default function DigitalAssetShowcase() {
  const [activeTab, setActiveTab] = useState<DemoTabId>("mapping");

  return (
    <div className="overflow-hidden rounded-[28px] rounded-tr-[72px] border border-black/15 bg-[#050505] text-white shadow-2xl shadow-black/25">
      {/* Window chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/50 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFE100]" />
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-white/75">
            ByRoice Digital Asset Suite
          </span>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
          Interactive Product Demonstration
        </span>
      </div>

      {/* Module switcher */}
      <div
        role="tablist"
        aria-label="Digital asset management product modules"
        className="grid grid-cols-2 border-b border-white/10 lg:grid-cols-4"
      >
        {DEMO_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`relative border-b border-r border-white/10 px-5 py-4 text-left transition-colors last:border-r-0 lg:border-b-0 ${
                isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.02]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="re-demo-tab-bar"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#FFE100]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span
                className={`block font-mono text-[11px] font-bold tracking-[0.18em] ${
                  isActive ? "text-[#FFE100]" : "text-white/35"
                }`}
              >
                {tab.index}
              </span>
              <span
                className={`mt-1 block text-xs font-bold uppercase tracking-[0.14em] ${
                  isActive ? "text-white" : "text-white/60"
                }`}
              >
                {tab.label}
              </span>
              <span className="mt-1 hidden text-[11px] text-white/45 sm:block">
                {tab.caption}
              </span>
            </button>
          );
        })}
      </div>

      {/* Screen body */}
      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {activeTab === "mapping" && <AssetMappingDemo />}
            {activeTab === "leases" && <LeaseAlertsDemo />}
            {activeTab === "operations" && <OperationsAccessDemo />}
            {activeTab === "analytics" && <EnergyAnalyticsDemo />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
