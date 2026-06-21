// GPT gallery data, ported from the former Jekyll _data/gpts.yml.
// Categories were previously encoded as YAML comments; they are now real groups.
export interface Gpt {
  name: string;
  link: string;
  image: string;
  description: string;
}

export interface GptGroup {
  category: string;
  blurb?: string;
  items: Gpt[];
}

export const gptGroups: GptGroup[] = [
  {
    category: "Customer Support",
    items: [
      {
        name: "Ambro",
        link: "https://chat.openai.com/g/g-wISnz2fYQ",
        image: "/assets/images/logo.png",
        description:
          "Do you have any questions about us or our products? Just ask away.",
      },
    ],
  },
  {
    category: "Productivity",
    blurb: "Revolutionising how you process information.",
    items: [
      {
        name: "Highlight! Speed Reader",
        link: "https://chat.openai.com/g/g-Ctc8vu1C5",
        image: "/assets/images/gpt-highlight.png",
        description: "Drop a text or file and I'll highlight the key parts for you.",
      },
      {
        name: "Summarize! Speed Reader",
        link: "https://chat.openai.com/g/g-xmCLFGYtD",
        image: "/assets/images/gpt-summarize.png",
        description: "Drop a text or file and I'll summarize the key parts for you.",
      },
      {
        name: "TL;DR",
        link: "https://chat.openai.com/g/g-YQSq7eOpg",
        image: "/assets/images/gpt-tldr.png",
        description: "Drop the essay and I'll get you an abstract.",
      },
    ],
  },
  {
    category: "Art",
    blurb: "Where art meets AI innovation.",
    items: [
      {
        name: "Fakemon Maker",
        link: "https://chat.openai.com/g/g-trQVw2Ole",
        image: "/assets/images/gpt-fakemon-maker.png",
        description: "Create fully fledged Fakemons for your fangame.",
      },
      {
        name: "Fakemon Maker (Essentials)",
        link: "https://chat.openai.com/g/g-hifny9H5w",
        image: "/assets/images/gpt-fakemon-essentials.png",
        description: "Create fully fledged Fakemons for your fangame.",
      },
      {
        name: "RPG Graphics Maker",
        link: "https://chat.openai.com/g/g-1BC1YggkV",
        image: "/assets/images/gpt-rpg-graphics.png",
        description: "Generate graphics for your RPG: Faces, Sprites, Battlers.",
      },
    ],
  },
  {
    category: "Entertainment",
    blurb: "Dive into AI-driven worlds of excitement and exploration.",
    items: [
      {
        name: "Hello Adventurer!",
        link: "https://chat.openai.com/g/g-BHHaFw0ao",
        image: "/assets/images/gpt-hello-adventurer.png",
        description:
          "Embark on an immersive text-based adventure full of mysteries and wonders.",
      },
    ],
  },
  {
    category: "Faith",
    blurb: "Nurturing faith through technology.",
    items: [
      {
        name: "My Way with Jesus",
        link: "https://chat.openai.com/g/g-BIbQCUVeV",
        image: "/assets/images/gpt-way-with-jesus.png",
        description:
          "Interactive adventure about your journey with Jesus, literally!",
      },
      {
        name: "Pastor AI",
        link: "https://chat.openai.com/g/g-cGrLhsrMs",
        image: "/assets/images/gpt-pastor-ai.png",
        description:
          "A Christian pastor and theologian aiding in biblical research and spiritual guidance.",
      },
    ],
  },
  {
    category: "Consulting",
    blurb: "Tailored tech solutions for the modern startup.",
    items: [
      {
        name: "Tech Startup Advisor",
        link: "https://chat.openai.com/g/g-91ACMz00T",
        image: "/assets/images/gpt-tech-startup.png",
        description:
          "An IT consultant for startups, offering expert advice on technology and software solutions.",
      },
      {
        name: "Gimble the Giftsmith",
        link: "https://chat.openai.com/g/g-0BUK6NMui",
        image: "/assets/images/gpt-giftsmith.png",
        description:
          "A gnome's touch in finding the perfect gift and penning heartfelt words.",
      },
      {
        name: "Genius IQ",
        link: "https://chat.openai.com/g/g-9awF5kdUe",
        image: "/assets/images/gpt-genius-iq.png",
        description:
          "Applying advanced prompting methods like Chain-of-Thought to help you crack the toughest questions.",
      },
      {
        name: "Re:Recruiter",
        link: "https://chat.openai.com/g/g-JnYxGxZwA",
        image: "/assets/images/gpt-re-recruiter.png",
        description:
          "Replies to recruiters taking into account your personal situation & goals.",
      },
      {
        name: "Fake News or Truth",
        link: "https://chat.openai.com/g/g-IqDDg33YP",
        image: "/assets/images/gpt-fake-news-or-truth.png",
        description: "Fact-checker. Rates an article based on its factual accuracy.",
      },
    ],
  },
];
