"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { LatLngBounds, Map as LeafletMap, Marker } from "leaflet";
import type { GccLocation } from "@/lib/gcc";

/**
 * Leaflet map of the GCC cities on a dark basemap. Clicking a marker or a city
 * in the list flies to it and shows its card; "All locations" zooms back out.
 */
export default function LocationsMap({ locations }: { locations: GccLocation[] }) {
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const boundsRef = useRef<LatLngBounds | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const [active, setActive] = useState<number | null>(null);

  // Create the map once (Leaflet needs the browser, so it is loaded here).
  useEffect(() => {
    let cancelled = false;
    let map: LeafletMap | null = null;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapElement.current) return;

      map = L.map(mapElement.current, {
        zoomControl: false,
        scrollWheelZoom: false, // let the page scroll past the map
        attributionControl: true,
      });
      L.control.zoom({ position: "bottomright" }).addTo(map);
      // Standard OpenStreetMap tiles (free, no key; attribution required),
      // darkened with a CSS filter in globals.css (.gcc-map).
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      const bounds = L.latLngBounds(locations.map((loc) => [loc.lat, loc.lng] as [number, number]));
      boundsRef.current = bounds;
      map.fitBounds(bounds, { padding: [70, 70] });

      markersRef.current = locations.map((loc, index) => {
        const icon = L.divIcon({
          className: "gcc-marker",
          html: `<span class="gcc-marker__pulse"></span><span class="gcc-marker__dot"></span><span class="gcc-marker__label">${loc.city}</span>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });
        return L.marker([loc.lat, loc.lng], { icon, title: loc.city, keyboard: true })
          .addTo(map!)
          .on("click", () => setActive(index));
      });

      mapRef.current = map;
    })();

    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, [locations]);

  // Fly to the selected city (or back to all of them) and highlight its marker.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((marker, index) =>
      marker.getElement()?.classList.toggle("is-active", index === active),
    );
    if (active === null) {
      if (boundsRef.current) map.flyToBounds(boundsRef.current, { padding: [70, 70], duration: 1.2 });
    } else {
      const loc = locations[active];
      map.flyTo([loc.lat, loc.lng], 10, { duration: 1.4 });
    }
  }, [active, locations]);

  const current = active === null ? null : locations[active];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* City list */}
      <div className="flex flex-col lg:col-span-4">
        <ul className="border-t border-white/10">
          {locations.map((loc, index) => {
            const isActive = index === active;
            return (
              <li key={loc.city} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setActive(isActive ? null : index)}
                  aria-pressed={isActive}
                  className="group flex w-full items-center justify-between py-5 text-left"
                >
                  <span>
                    <span
                      className={`block font-extralight uppercase tracking-[0.04em] text-[clamp(1.25rem,1.9vw,1.75rem)] [overflow-wrap:anywhere] transition-colors ${
                        isActive ? "text-accent" : "text-white group-hover:text-white/70"
                      }`}
                    >
                      {loc.city}
                    </span>
                    <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
                      {loc.state}
                    </span>
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      isActive ? "scale-125 bg-accent" : "bg-white/25 group-hover:bg-white/60"
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => setActive(null)}
          className={`mt-6 self-start rounded-full border px-5 py-2 text-[12px] font-bold uppercase tracking-[0.15em] transition-colors ${
            active === null
              ? "border-white/15 text-white/30"
              : "border-white/40 text-white hover:bg-white hover:text-black"
          }`}
          disabled={active === null}
        >
          All locations
        </button>
      </div>

      {/* Map + city card. "isolate" keeps Leaflet's layers below the sticky header. */}
      <div className="relative isolate overflow-hidden rounded-[28px] rounded-tr-[90px] border border-white/10 lg:col-span-8">
        <div ref={mapElement} className="gcc-map h-[440px] w-full bg-[#0e0e0e] sm:h-[560px]" />

        <AnimatePresence>
          {current && (
            <motion.div
              key={current.city}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-4 left-4 z-[500] w-[min(300px,calc(100%-2rem))] overflow-hidden rounded-2xl bg-black/85 shadow-2xl shadow-black/60 backdrop-blur-md"
            >
              {current.image && (
                <div className="relative aspect-[16/9]">
                  <Image src={current.image} alt={current.city} fill sizes="300px" className="object-cover" />
                </div>
              )}
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-light uppercase tracking-[0.05em] text-lg text-white">{current.city}</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">{current.state}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close"
                  className="text-white/50 transition-colors hover:text-white"
                >
                  ✕
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
