export const site = {
  name: "jon allen",
  city: "boston",
  blurb: "full stack software engineer and undergraduate researcher.",
  socials: [
    { label: "github", href: "https://github.com/jon-vx" },
    { label: "linkedin", href: "https://linkedin.com/in/jonallenvx" },
    { label: "chess.com", href: "https://www.chess.com/member/jonvx0" },
    { label: "jonvx0@gmail.com", copy: "jonvx0@gmail.com" },
  ],
  work: [
    {
      org: "zus health",
      role: "incoming software engineer co-op",
      period: "starts jan 2027",
      href: "https://zushealth.com/",
      desc: "",
    },
    {
      org: "machine psychology lab",
      role: "undergraduate research fellow",
      period: "jun 2026 - present",
      href: "https://mpsych.org/",
      desc: "making LLMs run faster in the browser with WebGPU, and building the tooling to benchmark them on real hardware.",
    },
    {
      org: "bestella web (freelance / part-time)",
      role: "software engineer",
      period: "jan 2026 - present",
      href: "https://www.bestellawebdesign.com/",
      desc: "building fast sites for small businesses, plus the internal tools and lead pipelines behind them.",
    },
    {
      org: "impact practicum (client: inia biosciences)",
      role: "software engineer",
      period: "jan 2026 - may 2026",
      href: "https://www.umb.edu/vdc/",
      desc: "led a small team fine-tuning SAM3 to segment spleens in ultrasound images for a biotech client.",
    },
  ],
  projects: [
    {
      name: "game theory tournament simulator",
      href: "https://github.com/jon-vx/game-theory-simulator",
      desc: "pits game theory strategies against each other in tournaments, on a simulation engine that runs ~450K rounds a second.",
    },
    {
      name: "inia-package",
      href: "https://github.com/jon-vx/INIA-package",
      desc: "one python package for fine-tuning and running meta's SAM 3 and MedSAM 3 on spleen ultrasounds.",
    },
    {
      name: "c-grad autograd engine and mlp library",
      href: "https://github.com/jon-vx/c-grad",
      desc: "a small autograd engine and neural net library, written from scratch in C.",
    },
    {
      name: "chess engine & lichess bot",
      href: "https://github.com/jon-vx/chess-engine-310",
      desc: "a chess engine I wrote that plays on lichess as a bot, sitting around 1750 rapid.",
    },
  ],
  writing: [],
  other: [
    { label: "uses", href: "/uses" },
  ],
};
