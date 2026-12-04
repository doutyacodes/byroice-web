"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, KeyRound, MapPin, ShieldCheck, Users } from "lucide-react";

type DemoTabId = "mapping" | "opsonmap" | "zuppgate";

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
    id: "opsonmap",
    index: "02",
    label: "OpsOnMap",
    caption: "Live field operations & issue monitoring",
  },
  {
    id: "zuppgate",
    index: "03",
    label: "Zuppgate",
    caption: "Digital access & visitor management",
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

const OPS_PINS = [
  {
    id: "ops-1",
    code: "OPS-01",
    zone: "North Concourse",
    staff: "Facility Engineering Unit · 2 On-Site",
    issue: "Chiller Plant Preventive Check",
    status: "In Progress",
    kind: "issue" as const,
    x: 26,
    y: 28,
  },
  {
    id: "ops-2",
    code: "OPS-02",
    zone: "East Commercial Block",
    staff: "Field Supervisor · Floor 04",
    issue: "Routine Floor Walkthrough Complete",
    status: "Verified",
    kind: "active" as const,
    x: 68,
    y: 32,
  },
  {
    id: "ops-3",
    code: "OPS-03",
    zone: "Service & Utility Core",
    staff: "Electrical Response Team · Assigned",
    issue: "Backup Breaker Inspection",
    status: "Open Issue",
    kind: "issue" as const,
    x: 44,
    y: 58,
  },
  {
    id: "ops-4",
    code: "OPS-04",
    zone: "South Parking & Bays",
    staff: "Site Operations Officer · Patrol",
    issue: "Loading Bay Signage & Clearance",
    status: "Verified",
    kind: "active" as const,
    x: 74,
    y: 74,
  },
];

const ZUPPGATE_GATES = [
  {
    name: "Residential Communities",
    verification: "Resident Approval + QR Visitor Pass",
    accessFlow: "Pre-authorised guests, deliveries & domestic staff verification",
    gates: "Perimeter Gates & Tower Lobbies Synchronised",
    securityMode: "Community Security Policy Active",
  },
  {
    name: "Commercial Establishments",
    verification: "Host-Confirmed Digital Check-In",
    accessFlow: "Multi-tenant visitor badge issuance & turnstile integration",
    gates: "Main Reception & Lift Banks Connected",
    securityMode: "Enterprise Access Logging Live",
  },
  {
    name: "Tech & Business Parks",
    verification: "Multi-Layer Credentialing",
    accessFlow: "Vehicle, contractor & zone-restricted personnel screening",
    gates: "Entry Checkpoints & Building Cores Active",
    securityMode: "Strict Zone Clearance Enforced",
  },
];

interface SpatialRect {
  x: number;
  y: number;
  width: number;
  height: number;
  rx: number;
  accent?: boolean;
}

const ASSET_MAP_RECTS: SpatialRect[] = [
  { x: 24, y: 24, width: 140, height: 84, rx: 10 },
  { x: 196, y: 24, width: 176, height: 84, rx: 10 },
  { x: 92, y: 122, width: 170, height: 72, rx: 14, accent: true },
  { x: 278, y: 126, width: 94, height: 68, rx: 10 },
];

const OPS_MAP_RECTS: SpatialRect[] = [
  { x: 28, y: 22, width: 148, height: 82, rx: 10 },
  { x: 198, y: 22, width: 174, height: 82, rx: 10 },
  { x: 76, y: 124, width: 180, height: 72, rx: 12, accent: true },
  { x: 276, y: 124, width: 96, height: 72, rx: 10 },
];

function SpatialPinMap<T extends { id: string; code: string; x: number; y: number }>({
  heading,
  badge,
  items,
  selectedId,
  onSelect,
  rects,
}: {
  heading: string;
  badge: string;
  items: T[];
  selectedId: string;
  onSelect: (id: string) => void;
  rects: SpatialRect[];
}) {
  return (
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
        <span>{heading}</span>
        <span className="text-accent">{badge}</span>
      </div>

      <svg viewBox="0 0 400 220" className="relative mt-4 h-52 w-full" aria-hidden="true">
        {rects.map((rect, index) => (
          <rect
            key={index}
            x={rect.x}
            y={rect.y}
            width={rect.width}
            height={rect.height}
            rx={rect.rx}
            fill={rect.accent ? "rgba(var(--accent-rgb), 0.04)" : "rgba(255,255,255,0.03)"}
            stroke={rect.accent ? "rgba(var(--accent-rgb), 0.28)" : "rgba(255,255,255,0.16)"}
            strokeDasharray={rect.accent ? "4 4" : undefined}
          />
        ))}
      </svg>

      {items.map((item) => {
        const isActive = item.id === selectedId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-all ${
              isActive
                ? "z-10 border-accent bg-accent text-black shadow-lg shadow-accent/20"
                : "border-white/20 bg-black/85 text-white/80 hover:border-white/50"
            }`}
          >
            <MapPin className="h-3 w-3" />
            <span>{item.code}</span>
          </button>
        );
      })}
    </div>
  );
}

function AssetMappingDemo() {
  const [selectedId, setSelectedId] = useState(MAP_ZONES[0].id);
  const selected = MAP_ZONES.find((z) => z.id === selectedId) ?? MAP_ZONES[0];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <SpatialPinMap
        heading="Site & Parcel Grid"
        badge="4 Mapped Zones"
        items={MAP_ZONES}
        selectedId={selected.id}
        onSelect={setSelectedId}
        rects={ASSET_MAP_RECTS}
      />

      <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-accent">{selected.code}</span>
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
            <span className="font-bold text-accent">{selected.metric}</span>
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

function OpsOnMapDemo() {
  const [selectedId, setSelectedId] = useState(OPS_PINS[0].id);
  const [filter, setFilter] = useState<"all" | "issue">("all");
  const visible = filter === "all" ? OPS_PINS : OPS_PINS.filter((pin) => pin.kind === "issue");
  const selected = visible.find((p) => p.id === selectedId) ?? visible[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-white/55">
          <MapPin className="h-4 w-4 text-accent" />
          <span>OpsOnMap · Live Field Staff & Issue Board</span>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              filter === "all" ? "bg-accent text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            All Activity
          </button>
          <button
            type="button"
            onClick={() => setFilter("issue")}
            className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
              filter === "issue" ? "bg-accent text-black" : "border border-white/15 text-white/70 hover:text-white"
            }`}
          >
            Open Issues
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SpatialPinMap
          heading="Territory Field Map"
          badge={`${visible.length} Active Pins`}
          items={visible}
          selectedId={selected.id}
          onSelect={setSelectedId}
          rects={OPS_MAP_RECTS}
        />

        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-accent">{selected.code}</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
                {selected.status}
              </span>
            </div>
            <h4 className="mt-4 text-xl font-light uppercase tracking-[0.04em] text-white">
              {selected.zone}
            </h4>
            <p className="mt-2 text-sm text-white/80">{selected.issue}</p>
            <p className="mt-3 text-xs text-white/55">{selected.staff}</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {visible.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => setSelectedId(pin.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  pin.id === selected.id
                    ? "bg-white text-black"
                    : "border border-white/15 text-white/60 hover:text-white"
                }`}
              >
                {pin.code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ZuppgateDemo() {
  const [layerIdx, setLayerIdx] = useState(0);
  const layer = ZUPPGATE_GATES[layerIdx];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-4 lg:col-span-5">
        <div className="flex flex-col gap-2.5">
          {ZUPPGATE_GATES.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setLayerIdx(idx)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                idx === layerIdx
                  ? "border-accent/60 bg-accent/10 text-white"
                  : "border-white/10 bg-[#080808] text-white/65 hover:border-white/25 hover:text-white"
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                Deployment 0{idx + 1}
              </p>
              <p className="mt-1.5 text-sm font-medium">{item.name}</p>
            </button>
          ))}
        </div>

        <a
          href="https://www.zuppgate.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-accent"
        >
          <span>Visit zuppgate.com</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-[#080808] p-6 sm:grid-cols-2 lg:col-span-7">
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <KeyRound className="h-3.5 w-3.5 text-accent" />
            <span>Verification Layer</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/90">{layer.verification}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <Users className="h-3.5 w-3.5 text-accent" />
            <span>Visitor & Entry Flow</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.accessFlow}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span>Checkpoint Coverage</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.gates}</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-white/45">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            <span>Access Governance</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-white/80">{layer.securityMode}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive product demonstration showcase featuring Asset Mapping,
 * OpsOnMap, and Zuppgate for Real Estate Digital Asset Management.
 */
export default function DigitalAssetShowcase() {
  const [activeTab, setActiveTab] = useState<DemoTabId>("mapping");

  return (
    <div className="overflow-hidden rounded-[28px] rounded-tr-[72px] border border-black/15 bg-[#050505] text-white shadow-2xl shadow-black/25">
      {/* Window chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/50 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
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
        aria-label="Digital asset management modules and platforms"
        className="grid grid-cols-1 border-b border-white/10 sm:grid-cols-3"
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
              className={`relative border-b border-white/10 px-5 py-4 text-left transition-colors last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 ${
                isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.02]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="re-demo-tab-bar"
                  className="absolute inset-x-0 top-0 h-[2px] bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span
                className={`block font-mono text-[11px] font-bold tracking-[0.18em] ${
                  isActive ? "text-accent" : "text-white/35"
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
            {activeTab === "opsonmap" && <OpsOnMapDemo />}
            {activeTab === "zuppgate" && <ZuppgateDemo />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
