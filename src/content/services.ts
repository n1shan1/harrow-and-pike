/** The names match the services that the lead system knows. */
export const SERVICES = {
  repair: "Leak repair",
  replacement: "Roof replacement",
  storm: "Storm damage repair",
  inspection: "Roof inspection",
} as const;
export type ServiceKey = keyof typeof SERVICES;

export const URGENCIES = {
  emergency: ["Water is coming in now", "We call you first."],
  soon: ["In the next two weeks", "It has started, but it can wait a few days."],
  flexible: ["No rush", "You’re planning ahead."],
} as const;
export type Urgency = keyof typeof URGENCIES;

/** How each service is offered on the form, in the visitor's words. */
export const CHOICES: Record<ServiceKey, [title: string, hint: string]> = {
  repair: ["A leak or a repair", "A stain, a drip, loose or broken pieces"],
  storm: ["Storm damage", "Wind, hail or a fallen branch"],
  replacement: ["A new roof", "The old one is near its end"],
  inspection: ["A check-up", "Buying, selling or just unsure"],
};

type Service = {
  path: string; key: ServiceKey; name: string; short: string; image: string; alt: string; width: number; height: number;
  title: string; intro: string; description: string;
  signs: { title: string; items: string[] }; work: { title: string; steps: [string, string][] }; honest: { title: string; text: string[] };
};

export const SERVICE_PAGES = {
  repair: {
    path: "/roof-repair", key: "repair", name: "Roof repair", short: "Leaks, slipped slates, worn flashing. Most leaks start at a joint, not in the middle of the roof.",
    image: "/images/detail-flashing.webp", alt: "Copper flashing where a brick chimney meets a slate roof", width: 1500, height: 1072,
    title: "Most leaks need a repair, not a roof",
    intro: "Water usually gets in where two things meet: roof and chimney, roof and wall, roof and pipe. We find that joint, fix it, and leave the rest of your roof alone.",
    description: "Roof leak repair in Columbus, Ohio. We trace the leak to the joint it starts from, repair that part and show you photos of it.",
    signs: { title: "Signs of a leak", items: ["A brown stain on a ceiling that grows after rain", "A drip in the attic near a pipe or the chimney", "Slates, shingles or shakes on the ground", "Rust or gaps where metal meets the roof", "A musty smell in an upstairs closet"] },
    work: { title: "How a repair goes", steps: [["We trace it", "Water runs along boards before it drips. We follow it back from the attic and check every joint above it."], ["We open only what we must", "A repair to flashing usually means lifting a few courses around it, not stripping a side of the roof."], ["We match what is there", "Same thickness, same size, and the closest color we can find. New pieces look newer for a few years."], ["We show you", "You get photos from before, during and after, because you can’t easily check our work from the ground."]] },
    honest: { title: "When a repair isn’t worth it", text: ["If the covering breaks when we lift it, a repair starts new leaks. We stop and tell you.", "If the same roof has needed three repairs in a few years, compare the cost with a new roof before you pay for a fourth."] },
  },
  replacement: {
    path: "/roof-replacement", key: "replacement", name: "Roof replacement", short: "Down to the boards and back up, layer by layer. You choose the covering after you’ve seen the real differences.",
    image: "/images/layer-6.webp", alt: "A piece of roof cut open to show boards, membrane, underlayment, copper edge and slates", width: 1400, height: 1120,
    title: "A new roof, down to the boards",
    intro: "A roof fails from the bottom up. So we take the old covering off, look at the boards, and replace the bad ones before anything new goes on.",
    description: "Roof replacement in Columbus, Ohio with asphalt, cedar, slate or copper. We strip to the boards, repair them and rebuild every layer.",
    signs: { title: "Signs a roof is near its end", items: ["Bare patches where the shingles have lost their grains", "Edges that curl up or crack across", "Daylight between the boards in the attic", "A ridge or a slope that sags", "Several leaks in different places in one year"] },
    work: { title: "How a replacement goes", steps: [["We strip it", "The old covering comes off completely. A second layer on top hides bad boards and adds weight."], ["We repair the boards", "Soft or split boards are replaced. You see photos and the count before we go on."], ["We build the layers", "Membrane at the eaves, underlayment above it, then new metal at every edge and joint."], ["We lay the covering", "From the eave to the ridge. Then we sweep the yard and the driveway for nails with a magnet, twice."]] },
    honest: { title: "When you should wait", text: ["Moss, a few slipped pieces or faded color don’t mean a new roof. Age alone doesn’t either.", "If your roof has several good years left, we write that down, with what to watch and when to look again."] },
  },
  storm: {
    path: "/storm-damage", key: "storm", name: "Storm damage", short: "We cover the hole first. Then we record the damage in photos you can give to your insurer.",
    image: "/images/worn.webp", alt: "An asphalt roof after a storm, with shingles torn off and bare boards showing", width: 1700, height: 1068,
    title: "After a storm: cover it, then count it",
    intro: "If water is coming in, call us. We cover the opening first. The rest of the roof can wait for daylight and dry shingles.",
    description: "Storm damage roof repair in Columbus, Ohio. Emergency cover first, then a full photo record of wind and hail damage for your insurer.",
    signs: { title: "What to look for from the ground", items: ["Pieces of roof in the yard or the gutter", "A dark patch where shingles are missing", "Dents in gutters, vents or a metal mailbox after hail", "A branch on the roof, even a small one", "New stains on a ceiling in the days after"] },
    work: { title: "What we do", steps: [["We cover the opening", "A tight tarp, fixed to sound boards, so that the inside stays dry."], ["We record everything", "Every slope, photographed close up and from a distance, with a date and a simple plan of the roof."], ["You talk to your insurer", "We give you the record and can meet the adjuster at the house. The claim stays yours."], ["We repair it", "When you decide. Sometimes that’s a few shingles, sometimes one side of the roof."]] },
    honest: { title: "What we won’t do", text: ["We won’t knock on your door after a storm, and we won’t ask you to sign over your claim.", "We won’t offer to cover your deductible. That can be insurance fraud."] },
  },
} satisfies Record<string, Service>;
export type { Service };
