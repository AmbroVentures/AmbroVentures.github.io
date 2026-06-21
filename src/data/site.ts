// Central site metadata, ported from the former Jekyll _config.yml.
export const site = {
  title: "Ambro Ventures",
  description: "our journey has only just begun",
  url: "https://ambro.ventures",
  email: "hello@ambro.ventures",
  author: {
    name: "Ambro Ventures",
    image: "/assets/images/logo.png",
    about:
      "A few hobby projects developed with passion by friends & family. Follow us on this creative and innovative adventure.",
    url: "https://github.com/AmbroVentures",
  },
  github: "AmbroVentures",
  // "Ambro" customer-support GPT, used by the Contact section.
  supportGpt: "https://chat.openai.com/g/g-wISnz2fYQ",
  // Sister ventures linked from the footer.
  ventures: [
    { name: "Sporti", url: "https://sporti.fit/" },
    { name: "Masa Gym", url: "https://masagym.ch/" },
  ],
} as const;

// The RPG Your Life alpha (Expo web build) lives on its own subdomain today
// and will move to a standalone domain later — keep this in one place.
export const rpgAppUrl = "https://rpg-your-life.ambro.ventures";
