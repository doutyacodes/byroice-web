"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  BellRing,
  Building2,
  Compass,
  KeyRound,
  Landmark,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { AppliedTechDomain, AppliedTechDomainId } from "@/lib/softwareAi";

const pad = (n: number) => String(n).padStart(2, "0");

function PropertyPreview() {
  const [zone, setZone] = useState(0);
  const zones = [
    { name: "Atrium Retail", metric: "94% Occupied", tag: "Lease Active" },
    { name: "Tower Wing B", metric: "82% Occupied", tag: "Renewal 45d" },
    { name: "Rooftop Deck", metric: "4,200 sqm", tag: "Monetisation" },
  ];
  const current = zones[zone];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <Building2 className="h-3.5 w-3.5 text-[#FFE100]" />
          Spatial Asset Inventory
        </span>
        <span className="text-[#FFE100]">{current.tag}</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {zones.map((z, i) => (
          <button
            key={z.name}
            type="button"
            onClick={() => setZone(i)}
            className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
              i === zone
                ? "border-[#FFE100]/70 bg-[#FFE100]/10 text-white"
                : "border-white/10 bg-white/[0.03] text-white/60 hover:text-white"
            }`}
          >
            <span className="block text-[10px] font-semibold uppercase tracking-[0.1em]">
              {z.name}
            </span>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5 text-xs">
        <span className="text-white/65">{current.name}</span>
        <span className="font-mono font-semibold text-[#FFE100]">{current.metric}</span>
      </div>
    </div>
  );
}

function AccessPreview() {
  const [tier, setTier] = useState<"visitor" | "resident">("visitor");

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <KeyRound className="h-3.5 w-3.5 text-[#FFE100]" />
          Access & Community Gate
        </span>
        <div className="flex gap-1">
          {(["visitor", "resident"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTier(t)}
              className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] ${
                tier === t ? "bg-[#FFE100] text-black" : "bg-white/10 text-white/65"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <span className="block text-[10px] uppercase tracking-[0.12em] text-white/45">
            {tier === "visitor" ? "Pass Mode" : "Community"}
          </span>
          <span className="mt-1 block font-medium text-white">
            {tier === "visitor" ? "QR + Host OTP" : "Resident & Staff"}
          </span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
          <span className="block text-[10px] uppercase tracking-[0.12em] text-white/45">
            Gate Status
          </span>
          <span className="mt-1 block font-medium text-[#FFE100]">
            {tier === "visitor" ? "4 Security Tiers" : "12 Zones Active"}
          </span>
        </div>
      </div>
    </div>
  );
}

function EnergyPreview() {
  const bars = [44, 58, 52, 69, 64, 81, 88, 76];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <Zap className="h-3.5 w-3.5 text-[#FFE100]" />
          Load & Anomaly Telemetry
        </span>
        <span className="font-mono text-[#FFE100]">Forecast Active</span>
      </div>
      <div className="flex h-16 items-end gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
        {bars.map((val, i) => (
          <div key={i} className="flex h-full flex-1 items-end">
            <div
              style={{ height: `${val}%` }}
              className={`w-full rounded-t-sm ${i >= 6 ? "bg-[#FFE100]" : "bg-white/25"}`}
            />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] text-white/60">
        <span>Off-peak anomaly check</span>
        <span className="font-mono text-white/85">Automated</span>
      </div>
    </div>
  );
}

function MunicipalPreview() {
  const rows = [
    { asset: "Transit Media Lot 04", status: "18d Expiry" },
    { asset: "Central Market Wing", status: "Active Concession" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <Landmark className="h-3.5 w-3.5 text-[#FFE100]" />
          Public Concession Registry
        </span>
        <BellRing className="h-3.5 w-3.5 text-[#FFE100]" />
      </div>
      <div className="space-y-2">
        {rows.map((r, idx) => (
          <div
            key={r.asset}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
          >
            <span className="text-white/80">{r.asset}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                idx === 0 ? "bg-[#FFE100]/15 text-[#FFE100]" : "bg-white/10 text-white/70"
              }`}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InvestmentPreview() {
  const stages = [
    { label: "Origination", count: "Screening" },
    { label: "Due Diligence", count: "Tech + Ops" },
    { label: "Portfolio", count: "Monitored" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <BarChart3 className="h-3.5 w-3.5 text-[#FFE100]" />
          Deal & Portfolio Intelligence
        </span>
        <span className="text-[#FFE100]">AI-Assisted</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {stages.map((s) => (
          <div key={s.label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-white/45">
              {s.label}
            </span>
            <span className="mt-1.5 block text-xs font-medium text-white">{s.count}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-white/65">
        <Activity className="h-3.5 w-3.5 text-[#FFE100]" />
        <span>Consolidation & valuation tracking layer</span>
      </div>
    </div>
  );
}

function ResearchPreview() {
  const axes = [
    { label: "Cultural Distance Spectrum", pct: "84%" },
    { label: "Organisational Readiness", pct: "92%" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
        <span className="flex items-center gap-1.5">
          <Compass className="h-3.5 w-3.5 text-[#FFE100]" />
          Diagnostic & Index Engine
        </span>
        <ShieldCheck className="h-3.5 w-3.5 text-[#FFE100]" />
      </div>
      <div className="space-y-2.5 rounded-lg border border-white/10 bg-white/[0.03] p-3">
        {axes.map((a) => (
          <div key={a.label} className="space-y-1">
            <div className="flex justify-between text-[11px] text-white/75">
              <span>{a.label}</span>
              <span className="font-mono text-[#FFE100]">{a.pct}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div style={{ width: a.pct }} className="h-full rounded-full bg-[#FFE100]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DomainPreview({ id }: { id: AppliedTechDomainId }) {
  switch (id) {
    case "property":
      return <PropertyPreview />;
    case "access":
      return <AccessPreview />;
    case "energy":
      return <EnergyPreview />;
    case "municipal":
      return <MunicipalPreview />;
    case "investment":
      return <InvestmentPreview />;
    case "research":
      return <ResearchPreview />;
  }
}

/**
 * Application-specific grid pairing dark product UI demonstrations with each
 * domain's capabilities and application list.
 */
export default function AppliedTechGrid({ domains }: { domains: AppliedTechDomain[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {domains.map((domain, index) => (
        <motion.li
          key={domain.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.08 }}
          className="flex flex-col justify-between overflow-hidden rounded-[24px] rounded-tr-[56px] border border-black/15 bg-black p-7 text-white shadow-xl shadow-black/20 sm:p-9"
        >
          <div>
            {/* Product screen demonstration box */}
            <div className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-white/10 pb-2.5">
                <div className="flex shrink-0 items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FFE100]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
                    Module {pad(index + 1)}
                  </span>
                </div>
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
                  Product Demonstration
                </span>
              </div>
              <DomainPreview id={domain.id} />
            </div>

            <div className="mt-7 flex items-baseline gap-4">
              <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#FFE100]">
                {pad(index + 1)}
              </span>
              <h3 className="font-light uppercase leading-tight tracking-[0.04em] text-xl text-white sm:text-2xl">
                {domain.title}
              </h3>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              {domain.description}
            </p>

            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFE100]/85">
              Applications include:
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {domain.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/75">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFE100]"
                  />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          {(domain.note || domain.inactiveLinkLabel) && (
            <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              {domain.note && (
                <p className="text-xs leading-relaxed text-white/60 sm:max-w-sm">
                  {domain.note}
                </p>
              )}
              {domain.inactiveLinkLabel && (
                <Link
                  href="/research/frameworks"
                  className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/25 bg-white/[0.03] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FFE100] hover:text-[#FFE100]"
                >
                  <span>{domain.inactiveLinkLabel}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              )}
            </div>
          )}
        </motion.li>
      ))}
    </ul>
  );
}
