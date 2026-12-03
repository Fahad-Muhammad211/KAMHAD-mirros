const names = {
  Standing: ["Aurelia Floor Mirror","Versailles Cheval","Monarch Arch","Noir Obelisk","Celeste Full-Length","Regent Leaner","Imperial Gilded","Sovereign Arch","Opaline Standing","Valois Grand"],
  Wall: ["Lumière Wall Mirror","Baroque Sunburst","Ivory Venetian","Marquis Beveled","Orsay Gilt Frame","Palais Ornate","Étoile Accent","Riviera Wall","Duchess Oval","Florentine Gold"],
  Round: ["Halo Round Mirror"],
};
const standing = [3,6,7,8,10,11,12,13,15,16];
const round = [2];
const desc = {
  Standing: "A statement full-length mirror with a hand-finished frame, crystal-clear 5mm silver-backed glass and a weighted base for a graceful lean or freestanding display.",
  Wall: "An heirloom wall mirror with artisan detailing, distortion-free beveled glass and concealed hanging hardware. Designed to anchor living rooms, entryways and suites.",
  Round: "A sculptural round mirror with a brushed brass halo frame that softens any wall with warm, ambient reflection.",
};
const counters = { Standing: 0, Wall: 0, Round: 0 };

export const products = Array.from({ length: 21 }, (_, i) => {
  const n = i + 1;
  const category = round.includes(n) ? "Round" : standing.includes(n) ? "Standing" : "Wall";
  const name = names[category][counters[category]++];
  const base = category === "Standing" ? 64000 : category === "Round" ? 28000 : 36000;
  const price = base + ((n * 7919) % 9) * 4500;
  return {
    id: String(n),
    name,
    category,
    img: `/mirrors/m${n}.jpg`,
    price,
    oldPrice: n % 4 === 0 ? Math.round(price * 1.25) : null,
    rating: (4.5 + ((n * 3) % 5) / 10).toFixed(1),
    reviews: 18 + ((n * 37) % 140),
    isNew: n % 5 === 1,
    desc: desc[category],
    sizes: category === "Standing" ? ["160×50 cm", "180×60 cm", "200×80 cm"] : ["60×90 cm", "80×120 cm", "100×150 cm"],
    finishes: [
      { name: "Champagne Gold", hex: "#C9A45C" },
      { name: "Onyx Black", hex: "#1A1A1A" },
      { name: "Antique Silver", hex: "#B8B8B8" },
      { name: "Rose Bronze", hex: "#B07A62" },
    ],
  };
});

export const categories = [
  { key: "All", label: "All" },
  { key: "Standing", label: "Standing" },
  { key: "Wall", label: "Wall" },
  { key: "Round", label: "Round" },
];

export const pkr = (v) => "Rs " + v.toLocaleString("en-PK");
export const getProduct = (id) => products.find((p) => p.id === id);
