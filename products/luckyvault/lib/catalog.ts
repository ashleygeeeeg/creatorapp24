export type Game = {
  slug: string;
  name: string;
  category: string;
  description: string;
  status: "preview";
  note: string;
};

export const games: Game[] = [
  {
    slug: "slots",
    name: "Slots",
    category: "Reels",
    description: "A future library of certified slot titles and themes.",
    status: "preview",
    note: "Game provider and title approvals required.",
  },
  {
    slug: "blackjack",
    name: "Blackjack",
    category: "Table games",
    description: "A planned blackjack table experience.",
    status: "preview",
    note: "Rules, dealing logic, and game certification required.",
  },
  {
    slug: "roulette",
    name: "Roulette",
    category: "Table games",
    description: "A planned roulette experience.",
    status: "preview",
    note: "Certified wheel/RNG and approved game configuration required.",
  },
  {
    slug: "video-poker",
    name: "Video poker",
    category: "Poker",
    description: "A planned video-poker title library.",
    status: "preview",
    note: "Pay tables and game math require independent certification.",
  },
];
