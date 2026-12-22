"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { points, routeCoordinates } from "@/lib/route";

/**
 * The route on a real map.
 *
 * The tiles are OpenStreetMap, which needs no API key, and the line is drawn
 * through the same stop coordinates the rest of the site uses. Google's Maps
 * Embed API would need a key and billing enabled on the project, so the
 * inline map uses OSM and every stop and every day links out to Google Maps
 * for directions instead.
 */
export function RouteMap({
  highlight = [],
  height = 420,
  zoomScroll = false,
}: {
  highlight?: string[];
  height?: number;
  zoomScroll?: boolean;
}) {
  const holder = useRef<HTMLDivElement>(null);
  const key = highlight.join("|");

  useEffect(() => {
    let cancelled = false;
    let map: import("leaflet").Map | undefined;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !holder.current) return;

      map = L.map(holder.current, {
        scrollWheelZoom: zoomScroll,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 13,
        minZoom: 5,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      }).addTo(map);

      const line = L.polyline(routeCoordinates(), {
        color: "#b5522f",
        weight: 4,
        opacity: 0.95,
        lineJoin: "round",
      }).addTo(map);

      for (const p of points) {
        const isHighlight = highlight.includes(p.name);
        const radius = isHighlight ? 9 : p.stay ? 6 : 4;
        L.circleMarker([p.lat, p.lng], {
          radius,
          color: "#2b2419",
          weight: 1.5,
          fillColor: isHighlight ? "#b5522f" : p.kind === "pass" ? "#d98a4f" : "#fbf6ec",
          fillOpacity: 1,
        })
          .addTo(map)
          .bindTooltip(
            `<strong>${p.name}</strong><br/>${p.km} km · ${p.altitude.toLocaleString("en-IN")} m`,
            { direction: "top", offset: [0, -6] },
          );
      }

      map.fitBounds(line.getBounds(), { padding: [26, 26] });
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [key, highlight, zoomScroll]);

  return (
    <div
      ref={holder}
      style={{ height }}
      className="map-frame w-full overflow-hidden rounded-2xl border border-ice/15"
      role="img"
      aria-label="Map of the Manali to Leh highway, with every stop marked"
    />
  );
}
