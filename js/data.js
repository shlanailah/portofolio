// Semua isi portofolio ada di file ini. Ubah di sini, tampilannya ikut berubah.

// photo: isi dengan path gambar (mis. "assets/experience/ieee.jpg") kalau fotonya sudah ada.
const EXPERIENCES = [
  {
    role: "Fullstack Developer",
    org: "IEEE ITB Student Branch",
    period: "2026 – Present",
    story:
      "I am building an event management website as the IT probation deliverable. Visitors browse public listings with search and filters, while admins manage events and images from a dashboard secured with Row Level Security.",
    skillsLabel: "Tech stack",
    skills: ["HTML & CSS", "JavaScript", "Supabase"],
    photo: "",
  },
  {
    role: "Staff of Academya, Software Engineering Path",
    org: "Arkavidia 11.0",
    period: "2026 – Present",
    story:
      "I am designing a software engineering bootcamp, including the participant guidebook and the curriculum.",
    skillsLabel: "Skills",
    skills: ["Curriculum design", "Guidebook writing"],
    photo: "",
  },
  {
    role: "Career Development Intern",
    org: "HMIF ITB",
    period: "2026 – Present",
    story:
      "I support HMIF members’ career growth by sourcing job and internship openings and organizing career talk programs.",
    skillsLabel: "Skills",
    skills: ["Opportunity sourcing", "Event planning"],
    photo: "",
  },
  {
    role: "Staff of Design",
    org: "Wisokto HMIF 2026",
    period: "2026 – Present",
    story:
      "I design visual assets for the event and keep them aligned with its theme and branding.",
    skillsLabel: "Skills",
    skills: ["Visual design", "Branding"],
    photo: "",
  },
  {
    role: "Staff of Event",
    org: "SxCEO Grand Summit 15th",
    period: "2026",
    story:
      "I designed the main talkshow agenda, sourced keynote speakers, and drafted the terms of reference and MoUs.",
    skillsLabel: "Skills",
    skills: ["Agenda design", "Speaker sourcing", "ToR & MoU"],
    photo: "",
  },
  {
    role: "Secretary",
    org: "IMPACT 6.0",
    period: "2026",
    story: "I managed event proposals, formal letters, and MoUs with external partners.",
    skillsLabel: "Skills",
    skills: ["Proposals", "Formal letters", "MoU"],
    photo: "",
  },
  {
    role: "Head of Event Management",
    org: "STEI-Kamp 2025, ITB",
    period: "2025",
    story:
      "I led the team running a nationwide UTBK training and campus introduction program for high school students.",
    skillsLabel: "Skills",
    skills: ["Leadership", "Event management"],
    photo: "",
  },
  {
    role: "Marketing Agent",
    org: "Wikalpa College",
    period: "2025",
    story:
      "I ran data-driven marketing plans for STEI-K 2025 and hit the acquisition target of 300 prospective clients.",
    skillsLabel: "Skills",
    skills: ["Marketing", "Data-driven planning"],
    photo: "",
  },
];

// image: gambar landscape, idealnya rasio 5:3 (mis. 1500 x 900 px).
// url: kosongkan ("") kalau belum ada link, tombol "See project" otomatis hilang.
const PROJECTS = [
  {
    name: "SkinSift",
    kind: "Machine learning",
    image: "assets/projects/skinsift.png",
    description:
      "A team image-classification project that screens infectious skin conditions from phone photos. I ran the staged ablation across two backbones and five folds, which showed that random splits inflate macro-F1 (0.72, against 0.38 with patient-level splits). I also tuned the hyperparameters and the decision threshold, lifting infection recall from 0.72 to about 0.9, and wrote the conclusions and limitations.",
    tools: ["Python", "Jupyter Notebook", "ConvNeXt-S", "DINOv2-S", "Optuna"],
    url: "",
  },
  {
    name: "EigenTsar",
    kind: "Web app",
    image: "assets/projects/eigentsar.png",
    description:
      "A face recognition web app built on eigenfaces. In a team of three I handled backend and DevOps: the FastAPI REST API, a model service that retrains in the background and swaps models without downtime, and an on-disk cache that loads in 73 ms instead of a rebuild of about 40 s. The team reached 84% validation accuracy and rejected 20 out of 20 unknown faces.",
    tools: ["Python", "FastAPI", "NumPy", "Docker", "Render", "Vercel"],
    url: "https://eigentsar-red.vercel.app",
  },
  {
    name: "LoRA from Scratch",
    kind: "Paper",
    image: "assets/projects/lora.png",
    description:
      "An individual paper on finding the minimum rank LoRA needs on a small neural network. I implemented the MLP, backpropagation, and LoRA layers from scratch in NumPy and verified them with gradient checks. LoRA rank 4, only 2.8% of the parameters, reached 84.0% accuracy against 86.9% for full fine-tuning from MNIST to Fashion-MNIST.",
    tools: ["Python", "NumPy"],
    url: "https://github.com/shlanailah/makalah-lora-neural-network",
  },
  {
    name: "MedBunny",
    kind: "Web app",
    image: "assets/projects/medbunny.png",
    description:
      "A medication-routine tracker for children aged 2 to 7. Parents schedule medicine, log doses, and check the history in Parent mode, while children get a PIN-locked Kids mode with four mini-games. I focused on a child-friendly interface led by a mascot, and deployed the app on Vercel with a Hono API.",
    tools: ["React", "TypeScript", "Hono", "Tailwind CSS", "Vercel"],
    url: "https://github.com/shlanailah/MedBunny",
  },
  {
    name: "TodoLand",
    kind: "Desktop app",
    image: "assets/projects/todoland.png",
    description:
      "A “dynamic island” to-do app for the desktop. It uses the Gemini API to turn plans written in everyday language into structured tasks with categories, priorities, and deadlines. I also built the hover-expand interface, a global shortcut, a system tray menu, and local-first data storage.",
    tools: ["Electron", "React", "TypeScript", "Tailwind CSS", "Gemini API"],
    url: "https://github.com/shlanailah/TodoLand",
  },
  {
    name: "Linear Algebra Calculator",
    kind: "Desktop app",
    image: "assets/projects/algeo.png",
    description:
      "A team calculator with both a graphical and a command-line interface. It solves linear systems, computes determinants and inverses, and builds spline interpolation and regression models, with step-by-step results that can be saved as text files. I implemented the matrix, determinant, and inverse modules and helped polish the final visual design.",
    tools: ["Java", "JavaFX"],
    url: "https://github.com/ghinayantes/algeo26-tb1-Padang",
  },
  {
    name: "TB Genome Analysis",
    kind: "Bioinformatics",
    image: "assets/projects/tb.png",
    description:
      "A whole genome sequencing analysis of Mycobacterium tuberculosis, the bacterium that causes tuberculosis. I used Python to process the sequence data and detect genetic variants.",
    tools: ["Python", "Anaconda"],
    url: "",
  },
  {
    name: "SearchMania",
    kind: "Terminal app",
    image: "assets/projects/search.png",
    description:
      "A lightweight search engine simulator that runs entirely in the terminal. It was built in C for an Algorithm and Programming course, using advanced algorithms and data structures.",
    tools: ["C"],
    url: "",
  },
  {
    name: "UNI",
    kind: "Game",
    image: "assets/projects/uni.png",
    description:
      "A modified version of the classic UNO card game, built for a Computational Logic course. The game rules are programmed with logic programming principles in Prolog.",
    tools: ["Prolog"],
    url: "https://github.com/ghinayantes/IF1221_G08_InfokanMabarEpEp",
  },
];
