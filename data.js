/**
 * PORTFOLIO DATA — SINGLE SOURCE OF TRUTH
 * Cheam Chan Phearun — VisionOS Spatial Glass Portfolio
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Cheam Chan Phearun",
    initials: "CP",
    role: "AI/LLM Engineer · Robotic Engineer",
    headline: "Khmer NLP & vision-guided robotics.",
    shortBio: "Building low-resource Khmer LLM systems, physical UR7e robotic manipulation, and civic web maps at Tsinghua SIGS.",
    affiliation: "Tsinghua University SIGS",
    email: "phearun6600@gmail.com",
    location: "Shenzhen · Phnom Penh",
    avatarImage: "assets/avatar.jpg",
    uniLogo: "assets/tsinghua-sigs-logo.png",
    uniCrest: "assets/tsinghua-crest.png",
    status: "Open to AI & Robotics Collaborations",
    socials: [
      { label: "GitHub", short: "GH", url: "https://github.com/Phearun1" },
      { label: "LinkedIn", short: "IN", url: "https://www.linkedin.com/in/chanphearun-cheam/" },
      { label: "Telegram", short: "TG", url: "https://t.me/Phearunnnn" },
      { label: "Email", short: "@", url: "mailto:phearun6600@gmail.com" }
    ],
    metrics: [
      { value: "2", label: "Khmer NLP" },
      { value: "3/3", label: "UR7e Runs" },
      { value: "4", label: "Kbae Cities" },
      { value: "15+", label: "Repos" }
    ],
    focusAreas: [
      { title: "Khmer NLP & LLM Eval", detail: "Toxicity benchmarks & 4-class classification." },
      { title: "Vision-Guided Robotics", detail: "Sim-to-real UR7e manipulation & verification." },
      { title: "Civic Web Tools", detail: "Bilingual Khmer-first public mapping." }
    ]
  },

  papers: [
    {
      id: "robotic-restoration",
      homeCategory: "Robotic",
      homeCategoryKey: "robotic",
      homeFeatured: true,
      status: "completed",
      venue: "Robotics & CV · 2026",
      year: "2026",
      metric: "2.97 px Mean · 3/3 UR7e",
      spotlightBadge: "Physical UR7e",
      title: "Robotic Restoration of a Displaced Tabletop Object with Visual Verification",
      authors: "Cheam Chan Phearun",
      image: "assets/robotic-restoration.jpg",
      imageAlt: "UR7e robotic arm with DH Robotics gripper and RealSense D435i camera restoring a yellow cube",
      visual: "tensor-grid",
      spotlight: true,
      bullets: [
        "Single overhead RealSense RGB guides return & verifies final pose",
        "Sim: 32/32 within 3 mm (Isaac Sim) · 191/192 returns (MuJoCo)",
        "Real UR7e: 3/3 physical runs passed under 10 px (2.97 px mean)"
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Phearun1" }
      ],
      bibtex: `@techreport{cheam2026robotic,
  title={Robotic Restoration of a Displaced Tabletop Object with Visual Verification},
  author={Cheam, Chan Phearun},
  institution={Tsinghua University SIGS},
  year={2026}
}`
    },
    {
      id: "khmer-toxic-evaluator",
      homeCategory: "NLP/LLM",
      homeCategoryKey: "nlp-llm",
      homeFeatured: true,
      status: "completed",
      venue: "Khmer NLP · LLM Eval",
      year: "2026",
      metric: "JSON · Evidence-Grounded",
      title: "Khmer Language Toxic Data Evaluator",
      authors: "Cheam Chan Phearun",
      image: "",
      visual: "khmer-toxic",
      bullets: [
        "Tests multilingual LLMs (incl. Qwen4-35B-A3B) on Khmer toxicity",
        "Requires JSON label, English translation, Khmer evidence & reason"
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Phearun1" }
      ],
      bibtex: `@misc{cheam2026khmertoxic,
  title={Khmer Language Toxic Data Evaluator},
  author={Cheam, Chan Phearun},
  year={2026},
  howpublished={Khmer NLP Evaluation Suite}
}`
    },
    {
      id: "khmer-category-classifier",
      homeCategory: "NLP/LLM",
      homeCategoryKey: "nlp-llm",
      homeFeatured: false,
      status: "completed",
      venue: "Khmer NLP · Classification",
      year: "2026",
      metric: "4-Class · NFC + Char n-gram",
      title: "Khmer Language Category Classifier",
      authors: "Cheam Chan Phearun",
      image: "",
      visual: "khmer-classifier",
      bullets: [
        "Classifies Khmer text: Education, Healthcare, Science & Sport",
        "COENG-safe Unicode NFC pipeline with Char TF-IDF & XLM-R"
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Phearun1" }
      ],
      bibtex: `@misc{cheam2026khmerclassifier,
  title={Khmer Language Category Classifier},
  author={Cheam, Chan Phearun},
  year={2026},
  howpublished={Khmer Document Classification Pipeline}
}`
    }
  ],

  projects: [
    {
      id: "kbae",
      homeCategory: "Fun Project",
      homeCategoryKey: "fun-project",
      homeFeatured: true,
      status: "in-development",
      eyebrow: "Next.js 16 · Leaflet · GeoJSON",
      stars: "4 Cities",
      metric: "Khmer / English · GPS",
      title: "Kbae — Map of Everyday Places",
      image: "assets/kbae-preview.webp",
      imageAlt: "Kbae Phnom Penh interactive map preview with green location pins",
      visual: "wave-compute",
      bullets: [
        "Bilingual map for Phnom Penh, Siem Reap, Kampot & Battambang",
        "Finds restrooms, water refills, parking & repairs with live GPS"
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Phearun1" }
      ]
    }
  ],

  publications: [
    {
      id: "tactile-gel-400-dots-medium",
      kind: "Blog",
      platform: "Medium",
      date: "Dec 2026",
      title: "400 Tiny Dots, One Soft Gel, and a 3D Puzzle",
      subtitle: "An optical touch sensor only sees a flat camera image of moving dots. Testing what actually helps a neural network recover full 3D motion in MuJoCo.",
      image: "assets/tactile-gel-400-dots.jpg",
      imageAlt: "Illustration of a metal probe pressing into a translucent gel pad covered in 400 tactile markers",
      url: "https://medium.com/@phearun6600/400-tiny-dots-one-soft-gel-and-a-3d-puzzle-ef9ca10dc05b",
      ctaLabel: "Read on Medium",
      tags: ["Robotics", "Tactile Sensing", "MuJoCo"],
      bullets: [
        "Headless MuJoCo 4.2 soft-body simulator (400 markers, 120 contacts, 360 frames)",
        "8-neighbor Dynamic GNN cuts 3D RMSE 47.2% vs. matched single-dot MLP (0.0346 → 0.0182 mm)",
        "Supervised strain improves depth to 0.0175 mm; 0.50 px jitter exposes Grid GNN fragility"
      ]
    },
    {
      id: "tactile-force-vs-time-medium",
      kind: "Blog",
      platform: "Medium",
      date: "Dec 2026",
      title: "Two Robot Touch Sensors, One Moment to Match",
      subtitle: "Two robot presses can last just as long and still release at different speeds. Testing when measured force helps align cross-sensor tactile recordings.",
      image: "assets/tactile-alignment-medium.jpg",
      imageAlt: "Illustration of two rounded probes pressing soft tactile sensor pads with different depths",
      url: "https://medium.com/@phearun6600/two-robot-touch-sensors-one-moment-to-match-1a7e2f76b185",
      ctaLabel: "Read on Medium",
      tags: ["Robotics", "Tactile Sensing", "Sensors"],
      bullets: [
        "Compares full-force vs. checkpoint timing across DIGIT, GelSight Mini & Daimon",
        "Scores 56 Rosetta Touch release pairs (51/56 late checkpoint · 48/56 full force at ±100 ms)",
        "Replay stress test: full force holds 10/12 matches when release pace changes"
      ]
    }
  ],

  cv: {
    education: [
      {
        period: "2026 — Present",
        title: "M.S. in Electronic & Information Engineering (AI)",
        org: "Tsinghua University SIGS",
        detail: "Vision-guided robotic manipulation, tactile fusion & Khmer NLP."
      },
      {
        period: "2022",
        title: "B.S. in Computer Science",
        org: "Paragon International University",
        detail: "Computer science, algorithms & machine learning."
      },
      {
        period: "2021",
        title: "B.A. in English",
        org: "Institute of Foreign Languages (IFL)",
        detail: "English, literature & technical communication."
      }
    ],
    experience: [
      {
        period: "Aug 2025 — Present",
        title: "LLM Engineer",
        org: "Wing Bank",
        detail: "Khmer data engineering for LLM training and Python-based Retrieval-Augmented Generation (RAG) pipelines."
      },
      {
        period: "Aug 2024 — Nov 2024",
        title: "Artificial Intelligence Developer",
        org: "Digital Government Committee",
        detail: "Built Khmer LLM text preprocessing, deduplication & PII detection pipeline."
      },
      {
        period: "Aug 2023 — Nov 2023",
        title: "Artificial Intelligence Developer",
        org: "Techo Startup Center",
        detail: "Built Khmer news/education scraping pipelines & contributed to Khmer OCR."
      }
    ],
    skills: [
      "Python",
      "PyTorch",
      "LLMs & Khmer NLP",
      "Computer Vision",
      "UR7e · Isaac Sim · MuJoCo",
      "Next.js & React",
      "TypeScript",
      "Leaflet & GeoJSON",
      "Laravel & PHP"
    ]
  }
};
