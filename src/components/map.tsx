import { OUTERBELT, TOWNS } from "@/content/area";

// The east side is wider, so that the names there fit.
const W = 740, H = 560, [north, south, west, east] = [40.185, 39.845, -83.26, -82.66];
const x = (lon: number) => Math.round(((lon - west) / (east - west)) * W);
const y = (lat: number) => Math.round(((north - lat) / (north - south)) * H);
/** Sides where a name would run into its neighbor. */
const LEFT = new Set(["Dublin", "Hilliard", "Powell", "Grove City"]);

/** Towns at their real positions, with the outer belt as a guide. The list beside it holds the same names. */
export function AreaMap() {
  const road = OUTERBELT.map(([lat, lon]) => [x(lon), y(lat)] as const);
  const mid = (a: readonly [number, number], b: readonly [number, number]) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
  const path = `M${mid(road.at(-1)!, road[0])} ${road.map((p, i) => `Q${p[0]} ${p[1]} ${mid(p, road[(i + 1) % road.length])}`).join(" ")}Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="map" role="img" aria-label="Map: ten towns around Columbus, most of them near the I-270 outer belt">
      <path d={path} className="map-road" />
      <text x={x(-82.94)} y={y(39.866)} className="map-road-name">I-270</text>
      {TOWNS.map(({ name, lat, lon }) => {
        const left = LEFT.has(name), main = name === "Columbus", px = x(lon), py = y(lat);
        return (
          <g key={name} className={main ? "map-main" : undefined}>
            {/* A small gable marks each town. */}
            <path d={main ? `M${px - 15} ${py + 10}V${py}L${px} ${py - 10}L${px + 15} ${py}V${py + 10}Z` : `M${px - 8} ${py + 5}V${py - 0.4}L${px} ${py - 5.7}L${px + 8} ${py - 0.4}V${py + 5}Z`} />
            <text x={px + (left ? -14 : main ? 23 : 14)} y={py + 6} textAnchor={left ? "end" : "start"}>{name}</text>
          </g>
        );
      })}
    </svg>
  );
}
