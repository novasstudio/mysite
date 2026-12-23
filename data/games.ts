export type Game = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  shortDescription: string;
  genres: string[];
  features: { title: string; description: string }[];
  appStoreUrl?: string;
  googlePlayUrl?: string;
  supportEmail: string;
  theme: "purr" | "bbq" | "forest" | "rush" | "neon";
  artwork: { icon: string; hero: string; banner?: string; upgrades?: string; screenshots: string[] };
  privacy: string | { usesAds: boolean; adProvider?: string; usesAnalytics: boolean; usesCrashReporting: boolean };
};

export const games: Game[] = [
  {
    slug: "neon-hive-planet-devourer",
    name: "Neon Hive: Planet Devourer",
    tagline: "Hatch. Evolve. Devour galaxies.",
    shortDescription: "Command a cyber-alien swarm, evolve your embryo, and devour entire galaxies!",
    description: "Hatch a bioluminescent alien embryo and unleash a cyber-ant swarm on crystal planets. Mine through hexagonal worlds, equip alien gear, and evolve through nine forms as you conquer endless galaxies in this sci-fi idle adventure.",
    genres: ["Idle", "Simulation", "Sci-Fi"],
    theme: "neon",
    supportEmail: "crispy@launchplay.ai",
    artwork: {
      icon: "/games/neon-hive-planet-devourer/hero.webp",
      hero: "/games/neon-hive-planet-devourer/hero.webp",
      screenshots: [1, 2, 3, 4].map(n => `/games/neon-hive-planet-devourer/shot-${n}.webp`),
    },
    features: [
      { title: "Devour crystal planets", description: "Unlock ten cyber-alien ant units, from workers and drillers to acid, thunder, storm, and scythe ants." },
      { title: "Unleash the swarm", description: "Charge neural energy for Acid Bomb, Tentacle Lash, and Arc Storm. Cast skills yourself or let them trigger automatically." },
      { title: "Evolve your embryo", description: "Equip and fuse Claws, Cores, and Tendons, evolve through nine alien forms, and earn permanent prestige upgrades." },
      { title: "Keep mining offline", description: "Return to collect offline earnings, complete daily missions, and progress through the Galaxy Pass." },
    ],
    privacy: "/neon-hive/privacy/",
  },
  {
    slug: "toy-car-rush",
    name: "Toy Car Rush",
    tagline: "Tiny wheels. Big air.",
    shortDescription: "Launch a corgi in a toy car and see how far a rocket boost can take you.",
    description: "Pull back the slingshot and send your corgi flying over the garden. Follow the coins, time your rocket boost, and see if you can beat your best distance.",
    genres: ["Arcade", "Casual"],
    theme: "rush",
    supportEmail: "crispy@launchplay.ai",
    artwork: {
      icon: "/games/toy-car-rush/icon.webp",
      hero: "/games/toy-car-rush/hero.webp",
      banner: "/games/toy-car-rush/banner.webp",
      upgrades: "/games/toy-car-rush/upgrades.webp",
      screenshots: [1, 2, 3, 4].map(n => `/games/toy-car-rush/shot-${n}.webp`),
    },
    features: [
      { title: "Pull back", description: "Stretch the slingshot and let go to send your toy car down the track." },
      { title: "Hit the boost", description: "Fire the rocket in midair to reach the next trail of coins." },
      { title: "Tune your ride", description: "Spend coins on a stronger slingshot, a better car, or more rocket power." },
      { title: "Explore tiny worlds", description: "Unlock new tracks, from a sunflower garden to a snowy mountain road." },
    ],
    privacy: "/toy-car-rush/privacy/",
  },
  {
    slug: "purrdoku",
    name: "Purrdoku",
    tagline: "Every cat has a perfect place.",
    shortDescription: "A cozy logic puzzle filled with colorful grids and magical cats.",
    description: "Study the grid, follow three simple rules, and find the perfect square for every magical cat. Purrdoku turns thoughtful logic into a bright, satisfying little ritual.",
    genres: ["Logic", "Puzzle"],
    theme: "purr",
    appStoreUrl: "https://apps.apple.com/app/id6813807358",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.cps.game.purrdoku",
    supportEmail: "crispy@launchplay.ai",
    artwork: {
      icon: "/games/purrdoku/icon.webp",
      hero: "/games/purrdoku/hero.webp",
      screenshots: [1, 2, 3, 4, 5].map((n) => `/games/purrdoku/shot-${n}.webp`),
    },
    features: [
      { title: "Simple rules", description: "One cat per color, row, and column—with no cats side by side." },
      { title: "Clever grids", description: "Fresh layouts reward calm observation and thoughtful moves." },
      { title: "Magical charm", description: "A vibrant world of wizard cats, soft color, and playful detail." },
      { title: "Helpful hints", description: "A gentle nudge is always nearby when a puzzle gets tricky." },
    ],
    privacy: { usesAds: true, usesAnalytics: true, usesCrashReporting: false },
  },
  {
    slug: "bbq-rush",
    name: "BBQ Rush",
    tagline: "Grill. Serve. Grow.",
    shortDescription: "Build a tiny BBQ shop into a sizzling restaurant empire.",
    description: "Fire up the grill, serve hungry guests, hire a brilliant team, and grow a humble BBQ shop into the busiest restaurant in town.",
    genres: ["Simulation", "Casual"],
    theme: "bbq",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=cps.game.bbq",
    supportEmail: "crispy@launchplay.ai",
    artwork: {
      icon: "/games/bbq-rush/icon.webp",
      hero: "/games/bbq-rush/hero.webp",
      screenshots: [1, 2, 3, 4, 5].map((n) => `/games/bbq-rush/shot-${n}.webp`),
    },
    features: [
      { title: "Run the grill", description: "Cook sizzling plates and keep every hungry customer smiling." },
      { title: "Build your team", description: "Hire and upgrade staff to make the restaurant hum." },
      { title: "Deliver more", description: "Take on delivery orders and unlock new ways to grow." },
      { title: "Become a tycoon", description: "Upgrade equipment, expand the floor, and build your BBQ empire." },
    ],
    privacy: { usesAds: true, usesAnalytics: true, usesCrashReporting: true },
  },
  {
    slug: "fluffy-forest",
    name: "Fluffy Forest",
    tagline: "A fluffy puzzle adventure under the stars.",
    shortDescription: "Place colorful forest friends and puzzle pieces to clear each level.",
    description: "Join a bunch of fluffy forest friends for a colorful block puzzle adventure. Fit the pieces, find a place for every creature, and make it through each timed level.",
    genres: ["Puzzle", "Casual"],
    theme: "forest",
    supportEmail: "crispy@launchplay.ai",
    artwork: {
      icon: "/games/fluffy-forest/icon.webp",
      hero: "/games/fluffy-forest/hero.webp",
      screenshots: [1, 2, 3, 4, 5, 6].map((n) => `/games/fluffy-forest/shot-${n}.webp`),
    },
    features: [
      { title: "Fit the pieces", description: "Place colorful blocks on the board and work out where each one belongs." },
      { title: "Meet the forest friends", description: "Bright, fluffy creatures bring a little personality to every puzzle." },
      { title: "Beat the clock", description: "Keep an eye on the timer as you plan your way through each level." },
      { title: "Unlock more levels", description: "Clear puzzles and keep exploring the glowing forest at night." },
    ],
    privacy: { usesAds: true, adProvider: "Google AdMob", usesAnalytics: false, usesCrashReporting: false },
  },
];

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}
