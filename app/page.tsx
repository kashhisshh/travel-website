import Link from "next/link";
import { Hero } from "@/components/Hero";
import { AscentScene } from "@/components/AscentScene";
import { Stops } from "@/components/Stops";
import { passes, ROUTE_LENGTH_KM, googleRouteLink } from "@/lib/route";
import { RouteMap } from "@/components/RouteMap";
import { PhotoCredits } from "@/components/PhotoCredits";

export default function Home() {
  return (
    <main>
      <Hero />
      <AscentScene />
      <Stops />

      {/* the route on a map */}
      <section id="map" className="border-t border-ice/10 bg-ink px-4 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="eyebrow mb-3 flex items-center gap-3">
                <span className="inline-block h-[1px] w-8 bg-ember" />
                The route
              </div>
              <h2 className="display max-w-xl text-[clamp(1.9rem,5.2vw,3.4rem)] leading-[0.98] text-ice">
                Every stop, on one map
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ice/60">
              The line runs through all {19} stops in order. Tap a pin for its distance from Manali and
              the altitude there.
            </p>
          </div>

          <div className="mt-8">
            <RouteMap height={480} />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-4 text-[0.68rem] text-ice/45">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-ice/40 bg-ember" /> overnight stop
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border border-ice/40 bg-sun" /> pass
              </span>
              <span>Map data from OpenStreetMap.</span>
            </div>
            <a
              href={googleRouteLink(["Jispa", "Sarchu", "Pang"])}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-ice/20 px-5 py-2.5 text-sm text-ice/80 transition hover:border-ice/40 hover:text-ice"
            >
              Open the route in Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* planner invitation */}
      <section className="relative overflow-hidden border-t border-ice/10 bg-ink px-4 py-20 sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_0%,rgba(232,137,79,0.14),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="eyebrow mb-4 flex items-center gap-3">
            <span className="inline-block h-[1px] w-8 bg-ember" />
            The planner
          </div>
          <h2 className="display max-w-3xl text-[clamp(2.1rem,7vw,5rem)] text-ice">
            Four passes. One number decides the rest.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ice/60">
            Pick 6 to 10 days and the route splits itself: how far you ride each day, how long it takes,
            how high you sleep, and a map link for every stop. The plan lives in the URL, so you can send
            it to whoever is coming with you.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { k: "Real figures", v: `${ROUTE_LENGTH_KM} km, ${passes.length} passes, every leg checked against the published route table` },
              { k: "Altitude first", v: "Sleeping altitude on every night, with the 4,000 m line marked" },
              { k: "Sendable", v: "Each plan has its own link. No account, no email, no booking" },
            ].map((item) => (
              <div key={item.k} className="card p-5">
                <div className="num text-[0.6rem] tracking-[0.18em] text-ember">{item.k.toUpperCase()}</div>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ice/65">{item.v}</p>
              </div>
            ))}
          </div>

          <Link
            href="/planner?days=8"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-sun"
          >
            Build the plan
            <span className="transition group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </section>

      <PhotoCredits />

      <footer className="border-t border-ice/10 bg-ink px-4 py-10 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="display text-lg text-ice">Manali → Leh</div>
            <p className="mt-2 max-w-sm text-[0.72rem] leading-relaxed text-ice/40">
              A scroll-driven ride and a day planner for the Leh–Manali highway. Built by Kashish Narang
              with Next.js, TypeScript and Framer Motion.
            </p>
            <div className="mt-3 flex gap-4 text-[0.72rem] text-ice/50">
              <a href="https://github.com/kashhisshh" className="transition hover:text-ice" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/kashhisshh" className="transition hover:text-ice" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="max-w-sm text-[0.68rem] leading-relaxed text-ice/35">
            <p className="num mb-1 text-[0.58rem] tracking-[0.18em] text-ice/45">SOURCES</p>
            <p>
              Distances and altitudes: Leh–Manali Highway route table, Wikipedia, accessed 22 December
              2026. Riding times are estimates, not measurements.
            </p>
            <p className="mt-2">
              Photographs are from Wikimedia Commons under the licences listed above. The motorcycle
              and the altitude chart are drawn in SVG for this site.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
