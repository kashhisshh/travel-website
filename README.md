# Manali → Leh

A scroll-driven ride down the Leh–Manali highway, and a planner that turns a number of days into a
day-by-day route with real distances, riding times and sleeping altitudes.

![The ride](public/preview.png)

Two pages:

- **`/`** — the climb. The scroll scene is photographic and vertical: the road under the rider climbs
  as you scroll, and three bands of mountain photographs — a far range, a mid range and the near
  ground — sink past at different rates, so the depth comes from the parallax rather than from drawn
  shapes. Each photograph dissolves into the next through a soft mask, which is what the haze between
  ranges is. The rider holds the road with both wheels turning, the HUD counts altitude and
  kilometres, and each of the four passes arrives as you cross it. The strip along the bottom is the
  altitude profile of the whole route, with your position on it.
- **`/`** also carries the whole route on a real map, with every stop marked and the line drawn
  through them.
- **`/planner`** — pick 6 to 10 days and get the plan: each day's distance, estimated riding time,
  highest point, where you sleep and how high that is, plus a Google Maps link for every stop. The
  plan lives in the URL (`/planner?days=8`), so it can be sent to whoever is coming with you.

No accounts, no bookings, no backend. Static pages, all data in the repository.

![The planner](public/preview-planner.png)

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS for layout, a small amount of hand-written CSS for the artwork
- Framer Motion for the scroll-linked parallax and the day-to-day transitions
- Leaflet + OpenStreetMap tiles for the inline map (no API key)
- The motorcycle is a hand-drawn SVG silhouette. Everything else that moves is a photograph, used
  under the licences listed further down.

![The route on a map](public/preview-map.png)

## Photographs

The parallax uses 640 px derivatives of the same files in `public/photos/small/` (736 KB for all
sixteen), so the phone loads a fraction of the full-size images.

Every photograph on the site is of the place it is labelled as, taken from
[Wikimedia Commons](https://commons.wikimedia.org/) and used under the licence shown. There is no
stock filler and no image that "looks like" the Himalayas without being there. The credit line is on
the page itself, under the stop cards and in the credits section at the foot of `/`.

| File | Original | Photographer | Licence |
| --- | --- | --- | --- |
| `highway.jpg` | Varaha River bend Lahaul Leh–Manali Highway.jpg | Lianguanlun | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0) |
| `manali.jpg` | Mountain valleys in Manali, Himachal Pradesh, India (2015).jpg | TANYASHUKLA | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `atal.jpg` | Atal Tunnel 01.jpg | Jagseer S Sidhu | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `sissu.jpg` | Wildflowers Mountains Sissu Lahaul Jul19 D72 10447.jpg | Timothy Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `keylong.jpg` | East Keylong Lahaul Himachal Oct22 A7C 04661.jpg | Timothy A. Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `jispa.jpg` | Bhaga Jispa Upstream Lahaul Himachal Oct20 D72 18317.jpg | Timothy A. Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `darcha.jpg` | Bhaga River Darcha Gemur Lahaul Jun24 A7CR 00231.jpg | Timothy A. Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `baralacha.jpg` | Baralacha La towards Leh Jul19 D72 10848.jpg | Timothy Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `sarchu.jpg` | Sarchu 1.jpg | Jen | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `gata.jpg` | River Tsarap From The Gata Loops.jpg | Soumen Gomes | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `pang.jpg` | Desert View Near Pang Ladakh-3.jpg | Lalitgupta isgec | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| `more.jpg` | More Plains (31043423400).jpg | Ibn Batoota | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| `tanglang.jpg` | Tanglang La.jpg | Wolfgang Maehr | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) |
| `upshi.jpg` | Upshi (village).jpg | Beefy SAFC | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| `leh.jpg` | Homes Below Leh Palace (48976059307).jpg | Chris Hunkeler from Carlsbad, California, USA | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0) |
| `surajtal.jpg` | Suraj Tal Lahaul Himachal Jul16 D32 13220.jpg | Timothy Gonsalves | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |

They are resized to 1800 px wide for the scroll scene and 900 px for the cards; nothing else about
them was changed. `scripts/fetch-photos.py` is the script that pulled them and wrote
`lib/photo-credits.json`, which is what the credits on the page are generated from.

If you have ridden this road and want your own photographs on it, send them over: swapping one in is
a file and one line in `lib/photos.ts`.

## The map

The inline map is Leaflet over OpenStreetMap tiles, which needs no key and no billing, with the route
drawn as a polyline through the 19 stop coordinates in `lib/route.ts` (geocoded with OpenStreetMap's
Nominatim). Every stop also has a Google Maps link, and each plan has a Google Maps directions link
that carries its overnight stops as waypoints.

Google's own embeddable map is the Maps Embed API, which needs an API key with billing enabled on a
Google Cloud project. That key would swap the OpenStreetMap tiles for Google's, with the same route
line. Nothing else on the site needs one.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploying is a normal Next.js deploy: import the repo on Vercel, no environment variables, no
build settings to change.

## Route data and where it comes from

Distances and altitudes are from the route table in the Wikipedia article **“Leh–Manali Highway”**
(accessed 22 December 2026), which lists the distance between consecutive stops and the altitude of
each. Cumulative kilometres in `lib/route.ts` are that table summed from Manali.

| Stop | km from Manali | Altitude |
| --- | --- | --- |
| Manali | 0 | 1,950 m |
| Atal Tunnel (south portal) | 25.6 | ~3,000 m |
| Sissu | 41 | 3,130 m |
| Tandi | 63 | 2,570 m |
| Keylong | 71 | 3,080 m |
| Jispa | 93 | 3,310 m |
| Darcha | 99 | 3,360 m |
| Zingzingbar | 124 | 4,270 m |
| Baralacha La | 146 | 4,850 m |
| Sarchu | 179 | 4,200 m |
| Gata Loops | 200 | 4,190 m |
| Nakee La | 215 | 4,739 m |
| Lachulung La | 229 | 5,065 m |
| Pang | 255 | 4,650 m |
| More Plains | 275 | ~4,700 m |
| Tanglang La | 321 | 5,328 m |
| Upshi | 382 | ~3,480 m |
| Karu | 396 | ~3,550 m |
| Leh | 430 | 3,500 m |

Where sources disagree, the site says so rather than picking a number silently:

- The Wikipedia article gives the highway as **428 km** overall, while its stage table sums to
  **430 km**. Both are shown.
- **Baralacha La** is 4,850 m in the route table and commonly cited as 4,890 m.
- **Lachulung La** appears as 5,065 m, 5,059 m and 5,079 m across sources.
- **Tanglang La** is 5,328 m by survey; the board at the top of the pass claims 5,358 m.
- Rohtang Pass is not part of the route since the Atal Tunnel opened in October 2020, which is why
  the modern route has four passes and not five.

### Riding times

The hours on each day are **estimates for a steady pace with short stops**, not measurements.
Wikipedia times two of the legs (Manali to Keylong at about 2 hours, Pang to Leh at under 5); the
others are rounded up from those at roughly 30 km/h, which is about what the passes and the Lahaul
valley give you. Roadworks, army convoys and water crossings add hours on their own. The README says
this, and so does the planner.

### Altitude

Plans that sleep at Sarchu (4,200 m) or Pang (4,650 m) carry a warning. Wikipedia's guidance for
this road is to avoid sleeping at either and to stay at Keylong, Jispa or Darcha instead, which is
why the 7, 8, 9 and 10 day plans put the first nights lower.

## Structure

```
app/
  page.tsx           the ride, stops and the invitation to plan
  planner/page.tsx   the planner (client component behind Suspense)
components/
  Hero.tsx           the opening frame
  RideScene.tsx      the scroll scene: parallax layers, HUD, pass callouts, altitude ribbon
  Stops.tsx          stop cards with photographs, and the full route table
  PhotoCredits.tsx   the credits section, generated from lib/photo-credits.json
  Planner.tsx        day picker, sleeping-altitude chart, day cards, share link
  Bike.tsx           the motorcycle silhouette
  Ridges.tsx         seeded ridgeline generator, used by the planner
lib/
  route.ts           every stop, distance and altitude, with helpers
  plans.ts           the 6 to 10 day itineraries, built from route data
  photos.ts          which photograph belongs to which stop, and the credit helpers
  photo-credits.json title, author and licence for every photograph used
```

Plans are generated from the same stop table the rest of the site uses, so a day's distance is
always the difference between two real points and cannot drift out of sync with the map.
