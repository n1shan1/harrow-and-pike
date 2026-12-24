/** Real places near Columbus, Ohio, with their position on the ground. */
export const TOWNS = [
  { name: "Columbus", lat: 39.9612, lon: -82.9988, note: "Flat porch roofs, old slate in German Village, and every kind of asphalt." },
  { name: "Dublin", lat: 40.0992, lon: -83.1141, note: "Large roofs from the 1990s that reach their age limit together." },
  { name: "Powell", lat: 40.1578, lon: -83.0752, note: "Many valleys and dormers, so many joints to look after." },
  { name: "Worthington", lat: 40.0931, lon: -83.018, note: "Tall trees: moss, full gutters and fallen branches." },
  { name: "Westerville", lat: 40.1262, lon: -82.9291, note: "Older streets with steep roofs and brick chimneys." },
  { name: "New Albany", lat: 40.0812, lon: -82.8088, note: "Brick houses with slate, copper bays and long gutters." },
  { name: "Gahanna", lat: 40.0192, lon: -82.8794, note: "Split levels, where a low roof meets a wall." },
  { name: "Reynoldsburg", lat: 39.9548, lon: -82.8121, note: "Open ground, so wind lifts the edges first." },
  { name: "Grove City", lat: 39.8815, lon: -83.093, note: "Simple slopes that are quick to repair and replace." },
  { name: "Upper Arlington", lat: 39.9945, lon: -83.0624, note: "Stone houses with slate from the 1920s and 1930s." },
  { name: "Hilliard", lat: 40.0334, lon: -83.1582, note: "Newer roofs. Most calls are about hail and wind." },
] as const;

/** The outer belt road, simplified. */
export const OUTERBELT = [[40.111, -83.02], [40.112, -82.95], [40.1, -82.912], [40.06, -82.9], [40.02, -82.899], [39.99, -82.862], [39.945, -82.852], [39.905, -82.878], [39.879, -82.94], [39.877, -83.005], [39.886, -83.06], [39.925, -83.112], [39.98, -83.12], [40.03, -83.124], [40.078, -83.132], [40.106, -83.098]] as const;

const COLUMBUS = [43201, 43202, 43203, 43204, 43205, 43206, 43207, 43209, 43210, 43211, 43212, 43213, 43214, 43215, 43219, 43222, 43223, 43224, 43227, 43228, 43229, 43231, 43232, 43235, 43240];
const ZIPS: Record<string, string> = {
  ...Object.fromEntries(COLUMBUS.map((zip) => [zip, "Columbus"])),
  43016: "Dublin", 43017: "Dublin", 43026: "Hilliard", 43054: "New Albany", 43065: "Powell", 43068: "Reynoldsburg", 43081: "Westerville", 43082: "Westerville", 43085: "Worthington", 43123: "Grove City", 43220: "Upper Arlington", 43221: "Upper Arlington", 43230: "Gahanna",
};
export const isZip = (text: string) => /^\d{5}$/.test(text.trim());
/** The town we know this ZIP code by, or nothing if it is outside our usual area. */
export const townFor = (zip: string): string | undefined => ZIPS[zip.trim()];
