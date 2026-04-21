export interface Challenge {
  id: number;
  title: string;
  points: number;
  link: string;
  storyLine: string;
  hideButton?: boolean;
}

export interface Domain {
  name: string;
  slug: string;
  icon: string;
  storyLine: string;
  challenges: Challenge[];
}

export const domains: Domain[] = [
  {
    name: "Web Exploitation",
    slug: "web-exploitation",
    icon: "🌐",
    storyLine: "The digital frontier is breached. Vulnerabilities hide in plain sight.",
    challenges: [
      {
        id: 1,
        title: "The Layered Bedrock",
        points: 300,
        link: "https://chakravyuha-sql.vercel.app/",
        storyLine: "What sleeps beneath the surface but wakes at the whisper of water?",
      },
      {
        id: 2,
        title: "The Akashic Shulker",
        points: 300,
        link: "https://raj010505.github.io/The-Lapis-Labyrinth/",
        storyLine: "In the chest of knowledge, the lock is hidden where light forgets to shine.",
      },
      {
        id: 3,
        title: "Villager Trade Exploit",
        points: 100,
        link: "https://villager-trade-exploit-dusky.vercel.app/",
        storyLine: "The merchant's tongue weighs more than gold when the scales have gone blind.",
      },
      {
        id: 4,
        title: "Nether Portal Desync",
        points: 400,
        link: "https://nether-portal-desync-azure.vercel.app/",
        storyLine: "When one foot walks forward and the other backward, which world claims the step?",
      },
    ],
  },
  {
    name: "Digital Forensics",
    slug: "digital-forensics",
    icon: "🕵️‍♂️",
    storyLine: "Every byte tells a story. Uncover what was meant to disappear.",
    challenges: [
      {
        id: 1,
        title: "Timeline Analysis",
        points: 100,
        link: "https://drive.google.com/drive/folders/1h_nRDiEJqwL55-bg4hi8tbamkvDcx__z",
        storyLine: "The river flows backward in memory, but forward in time—which way does truth travel?",
      },
    ],
  },
  {
    name: "Cryptography",
    slug: "cryptography",
    icon: "🔐",
    storyLine: "Ancient ciphers meet modern puzzles. Decipher the hidden.",
    challenges: [
      {
        id: 1,
        title: "The Lattice Realm",
        points: 500,
        link: "https://latticectf.netlify.app/",
        storyLine: "In the space between stars, a pattern dances that even silence cannot break.",
      },
      {
        id: 2,
        title: "The Redstone",
        points: 500,
        link: "https://drive.google.com/drive/folders/1eg7nIUI0xI8sqNvjgtmKzWKegW-l7y1R",
        storyLine: "What burns without flame, flows without water, and speaks without a mouth?",
      },
      {
        id: 3,
        title: "The Cartographer's Gazette",
        points: 100,
        link: "https://drive.google.com/drive/folders/1RSN5LjVdURGqG8forZfvGBCI3zV4dEMs",
        storyLine: "The map speaks in tongues the compass cannot follow.",
      },
      {
        id: 4,
        title: "The Shattered Record",
        points: 200,
        link: "https://drive.google.com/drive/folders/1aEIjVNlNXgufzRpI19FJs-C1oGy5et_T",
        storyLine: "What was whole now speaks in fragments of silence.",
      },
    ],
  },
  {
    name: "Reverse Engineering",
    slug: "reverse-engineering",
    icon: "🔍",
    storyLine: "Dismantle the machine. Understand what lies beneath the code.",
    challenges: [
      {
        id: 1,
        title: "Custom VM / Bytecode",
        points: 500,
        link: "https://drive.google.com/drive/folders/1Frz6qlDaufa2mUT0d2vQ3iy3wU81S7C8",
        storyLine: "What language do the forgotten speak when echoes learn to think?",
      },
      {
        id: 2,
        title: "Extreme Branch Maze",
        points: 500,
        link: "https://drive.google.com/drive/folders/1mBV12EmJjJjDtMNme8hIaxe7lEHk4m6_",
        storyLine: "The path splits endlessly, yet every turn leads back to where the seeker began.",
      },
      {
        id: 3,
        title: "Nether Pod Escape",
        points: 300,
        link: "https://drive.google.com/drive/folders/10EPJ8PyeCP5Hfw-WYoHElTwrMAHlj0Fz",
        storyLine: "The cage becomes the key when the watcher closes its eyes.",
      },
    ],
  },
  {
    name: "Binary Exploitation",
    slug: "binary-exploitation",
    icon: "💣",
    storyLine: "Break the barriers. Control what should not be controlled.",
    challenges: [
      {
        id: 1,
        title: "The Obsidian Hypervisor",
        points: 200,
        link: "https://drive.google.com/drive/folders/1_8XHTjSk4DHjmuJsmYeOoiTPkjT7v9n4",
        storyLine: "The monolith remembers nothing, yet holds everything that was ever forgotten.",
      },
      {
        id: 2,
        title: "Heap Havoc: Cookie Requiem",
        points: 200,
        link: "https://be-1-rosy.vercel.app/",
        storyLine: "The baker's crumbs scatter on the floor, but only darkness knows which piece was eaten first.",
      },
      {
        id: 3,
        title: "The Ender Gateway",
        points: 500,
        link: "https://drive.google.com/drive/folders/1NjMpeTccXWja4XKAEstDovxr2e8VPej_",
        storyLine: "The Ender's throne sits on a pillar that bends with the weight of what it should not bear.",
      },
    ],
  },
];
