/** Typical ranges for homes. Sources are in the README. */
export const MATERIALS = [
  { key: "asphalt", name: "Asphalt shingles", image: "/images/material-asphalt.webp", alt: "Dark laminated asphalt shingles, close up", life: "20 to 30 years", weight: "About 350 lb", cost: "Lowest", upkeep: "Little. Keep the gutters clear.", good: "Quick to lay, easy to match and easy to repair.", honest: "You will probably buy it twice. Hail and hot attics shorten its life." },
  { key: "cedar", name: "Cedar shakes", image: "/images/material-shake.webp", alt: "Hand-split cedar shakes in brown and silver, close up", life: "30 to 50 years", weight: "200 to 300 lb", cost: "Middle", upkeep: "The most. Clean it every year and treat it every few.", good: "Warm to look at, and it turns silver with age.", honest: "In deep shade it stays wet and rots. Ask your insurer first: some charge more for a wood roof." },
  { key: "slate", name: "Slate", image: "/images/material-slate.webp", alt: "Blue-gray slates with split stone faces, close up", life: "60 to 150 years", weight: "700 lb or more", cost: "High", upkeep: "Little. Replace single slates when they crack.", good: "One roof for several generations, and it doesn’t burn.", honest: "Your house must be able to carry it. We check the framing before we quote." },
  { key: "copper", name: "Standing-seam copper", image: "/images/material-copper.webp", alt: "New copper roof panels with raised seams, close up", life: "70 years or more", weight: "About 125 lb", cost: "Highest", upkeep: "Almost none.", good: "Light, and right for low slopes, bays and porches.", honest: "It turns brown, then green over decades. If you want it bright, choose something else." },
] as const;

/** Drawn from the bottom up, in the order they are built. */
export const LAYERS = [
  { name: "Boards", text: "Everything is nailed to these. If they are soft, nothing above them holds, so we check each one." },
  { name: "Membrane at the eave", text: "A sticky, waterproof sheet. In winter, melting snow freezes at the cold edge and pushes water back up the roof. This stops it." },
  { name: "Underlayment", text: "The second line of defense. If wind takes a piece of the covering, this keeps the rain out until we come." },
  { name: "Metal edges and flashing", text: "Copper at the eave and around every pipe. These joints are where most leaks begin." },
  { name: "Slate, laid from the bottom up", text: "Each course covers the joints of the one below. We use hooks and copper nails, because steel rusts before slate wears out." },
  { name: "Ridge", text: "The last piece closes the top, where both slopes meet and the wind pulls hardest." },
] as const;
