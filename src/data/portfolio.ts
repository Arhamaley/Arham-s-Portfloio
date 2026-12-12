export type WorkCategory =
  | 'AI & Machine Learning'
  | 'Web Engineering'
  | 'UI/UX Systems'
  | 'Graphic Design';

export interface ProjectItem {
  id: string;
  title: string;
  category: WorkCategory;
  year: string;
  role: string;
  summary: string;
  featured: boolean;
  imagePath: string;
  imageAlt: string;
  aspectClass: string;
  outcome: string;
  stack: string[];
  uxBreakdown: {
    problem: string;
    interactionDecisions: string;
    accessibilityAndCode: string;
  };
  deliverables: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  practices: string[];
}

export interface StandardItem {
  title: string;
  detail: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const PORTFOLIO_OWNER = {
  name: 'Arham Ali',
  email: 'arhamaley26@gmail.com',
  age: 22,
  experienceYears: 4,
  degree: 'B.S. Computer Science',
  headline: 'Designing intuitive interfaces backed by clean, accessible code.',
  roleLine: 'Full-Stack Developer · UI/UX & Graphic Designer',
  heroLead:
    'I am Arham Ali, a 22-year-old Computer Science graduate with 4 years of experience bridging front-end and back-end web engineering with graphic and UI/UX design—focused on intuitive interfaces, seamless interaction craft, and WCAG AA accessibility.',
  heroImage: '/src/assets/images/hero_workspace_editorial_1795099469946.jpg',
  heroImageAlt:
    'Minimalist dark architectural desk setup displaying clean source code and structural diagrams on a matte black monitor',
  portraitImage: '/src/assets/images/arham_portrait.jpg',
  portraitAlt:
    'Portrait of Arham Ali, software developer and UI/UX designer',
};

export const CREDENTIAL_METRICS = [
  {
    value: '04 Years',
    label: 'Web Engineering & Visual Design',
  },
  {
    value: 'B.S. CS',
    label: 'Computer Science Graduate',
  },
  {
    value: 'WCAG AA',
    label: 'Accessibility-First Standard',
  },
  {
    value: 'Full-Stack',
    label: 'UI/UX Craft to Production APIs',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'universal-app-builder',
    title: 'Universal App Builder',
    category: 'AI & Machine Learning',
    year: '2026',
    role: 'Lead Full-Stack & AI Engineer',
    badge: 'AI Studio',
    summary:
      'AI cloning and generation studio enabling users to clone live websites by URL or generate full interactive web apps with prompt engineering and instant sandboxed live previews.',
    featured: true,
    imagePath: '/src/assets/images/work_universal_app_builder.jpg',
    imageAlt:
      'Editorial studio monitor displaying the Universal App Builder dark-mode AI cloning and generation workspace with App Studio, Website Studio, and live preview',
    aspectClass: 'aspect-[16/10]',
    outcome: 'Dual App & Website AI studio with instant sandboxed live previews and CSP-hardened bundling',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'Zod'],
    uxBreakdown: {
      problem:
        'Going from a reference website or product concept to a runnable interactive prototype normally requires hours of manual scaffolding, styling, and bundler setup.',
      interactionDecisions:
        'Split the workflow into dedicated App Studio and Website Studio paths paired with prompt engineering controls, animated live preview transitions, an integrated AI chatbot, and light/dark mode parity.',
      accessibilityAndCode:
        'Enforced strict Zod input validation, CSP-safe sandboxed preview bundling, PostgreSQL persistence via Prisma, authentication gating, and automated Vitest verification.',
    },
    deliverables: [
      'Dual App & Website AI generation studios',
      'Live URL cloning & sandboxed preview engine',
      'Auth, credits & PostgreSQL/Prisma backend',
    ],
    githubUrl: 'https://github.com/Arhamaley/Universal-app-builder',
    liveUrl: 'https://universal-app-builder-teal.vercel.app',
  },
  {
    id: 'scientific-calculator',
    title: 'Simple & Scientific Calculator',
    category: 'Web Engineering',
    year: '2026',
    role: 'Front-End Engineer & UI Designer',
    badge: 'Custom Math Engine',
    summary:
      'Responsive dual-mode standard and scientific calculator powered by a zero-dependency expression parser with DEG/RAD/GRAD angle modes, memory registers, and calculation history.',
    featured: true,
    imagePath: '/src/assets/images/work_scientific_calculator.svg',
    imageAlt:
      'Dark-mode Simple and Scientific Calculator interface showing the Standard/Scientific mode switcher, DEG angle mode, monospaced expression display, and precision scientific keypad',
    aspectClass: 'aspect-[16/10]',
    outcome: 'Zero-dependency expression engine supporting implicit multiplication, Lanczos Gamma factorials, and IEEE-754 cleanup',
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Custom Math Parser', 'WCAG ARIA'],
    uxBreakdown: {
      problem:
        'Browser calculators frequently rely on unsafe eval calls, suffer from IEEE-754 floating-point drift, or overwhelm standard arithmetic with cluttered scientific keypads.',
      interactionDecisions:
        'Crafted an animated Standard/Scientific mode switcher with clear tactile key hierarchy, monospaced expression previews, DEG/RAD/GRAD toggling, memory registers, and recallable history.',
      accessibilityAndCode:
        'Authored a pure-JS precedence parser with Lanczos Gamma non-integer factorials, full keyboard input support, semantic ARIA tablist controls, and zero external runtime dependencies.',
    },
    deliverables: [
      'Custom precedence & scientific math engine',
      'Animated Standard & Scientific dual-mode UI',
      'Calculation history & memory register system',
    ],
    githubUrl: 'https://github.com/Arhamaley/Calculator-with-scientific-capabilities',
    liveUrl: 'https://calculator-with-scientific-capabili.vercel.app',
  },
  {
    id: 'tracelens',
    title: 'Tracelens',
    category: 'Web Engineering',
    year: '2026',
    role: 'Lead Full-Stack Developer',
    badge: 'Observability & ML',
    summary:
      'Distributed request-tracing and developer analytics platform designed for real-time observability, telemetry streaming, and ML-based error clustering.',
    featured: true,
    imagePath: '/src/assets/images/work_tracelens_telemetry.jpg',
    imageAlt:
      'Real-time developer telemetry dashboard showing distributed request traces, latency waterfall charts, and error clustering logs',
    aspectClass: 'aspect-[16/10]',
    outcome: 'Sub-second WebSocket telemetry streaming with automated ML error clustering',
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Node.js', 'Socket.io', 'REST APIs'],
    uxBreakdown: {
      problem:
        'Modern distributed web applications produce fragmented telemetry logs across microservices that are difficult to correlate without heavy, expensive enterprise monitoring infrastructure.',
      interactionDecisions:
        'Constructed an interactive waterfall span timeline with high-contrast latency visualizers, keyboard-navigable trace rows, and real-time socket updates.',
      accessibilityAndCode:
        'Enforced OpenTelemetry-compliant trace schemas, ARIA live announcements for streaming errors, and zero-layout-shift canvas chart rendering.',
    },
    deliverables: [
      'Distributed request-tracing engine',
      'Interactive span waterfall UI',
      'WebSocket live metric stream',
    ],
    githubUrl: 'https://github.com/Arhamaley',
    liveUrl: 'https://github.com/Arhamaley',
  },
  {
    id: 'rag-knowledge-engine',
    title: 'RAG Knowledge Engine & Vector Search',
    category: 'AI & Machine Learning',
    year: '2026',
    role: 'Full-Stack & AI Engineer',
    badge: 'GenAI & Vector Search',
    summary:
      'Full-stack retrieval-augmented generation (RAG) platform connecting Supabase pgvector cosine similarity search with Google Gemini LLM answer streaming.',
    featured: true,
    imagePath: '/src/assets/images/work_rag_vector_engine.jpg',
    imageAlt:
      'Abstract glowing neural network and vector database concept visualization',
    aspectClass: 'aspect-[16/10]',
    outcome: 'Low-latency semantic document retrieval with real-time token-by-token Gemini streaming',
    stack: ['TypeScript', 'React', 'Google Gemini API', 'Supabase pgvector', 'Next.js', 'Tailwind CSS'],
    uxBreakdown: {
      problem:
        'Static applications and documentation portals cannot dynamically synthesize context-specific answers from large custom datasets in real time.',
      interactionDecisions:
        'Designed a conversational search interface with instant citation tags, source document preview cards, and streaming markdown formatting.',
      accessibilityAndCode:
        'Accessible keyboard-first query inputs, WCAG AA contrast on code blocks, and resilient error recovery with fallback embeddings.',
    },
    deliverables: [
      'Vector search indexing pipeline',
      'Streaming Gemini chat interface',
      'Knowledge base ingestion & chunking tools',
    ],
    githubUrl: 'https://github.com/Arhamaley',
    liveUrl: 'https://github.com/Arhamaley',
  },
  {
    id: 'image-tampering-detection',
    title: 'Image Tampering Detection',
    category: 'AI & Machine Learning',
    year: '2026',
    role: 'AI / ML & Full-Stack Developer',
    badge: '90%+ CV Accuracy',
    summary:
      'Intelligent computer vision system leveraging Error Level Analysis (ELA) and Convolutional Neural Networks (CNNs) in TensorFlow to detect image splicing with over 90% accuracy.',
    featured: true,
    imagePath: '/src/assets/images/work_image_tampering_forensics.jpg',
    imageAlt:
      'Forensic digital security visualization displaying binary matrices and computer vision analysis masks',
    aspectClass: 'aspect-[4/3]',
    outcome: '90%+ forensic detection accuracy distinguishing authentic media from spliced imagery',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'React', 'Tailwind CSS', 'ELA Forensics'],
    uxBreakdown: {
      problem:
        'Digital image manipulation and deepfakes make visual content authentication difficult, requiring automated, reliable forensic detection pipelines.',
      interactionDecisions:
        'Engineered a split-screen comparison view displaying the original image, ELA gradient heatmap, and confidence score meters with instant drag-and-drop analysis.',
      accessibilityAndCode:
        'Paired color heatmaps with explicit textual probability percentages and screen-reader status announcements for uploaded forensic files.',
    },
    deliverables: [
      'Trained CNN classification model',
      'Error Level Analysis (ELA) preprocessor',
      'Interactive Flask & React inspection UI',
    ],
    githubUrl: 'https://github.com/Arhamaley',
    liveUrl: 'https://github.com/Arhamaley',
  },
  {
    id: 'electricity-forecast-app',
    title: 'Electricity Forecast App',
    category: 'AI & Machine Learning',
    year: '2025',
    role: 'ML & Cloud Engineer',
    badge: 'AWS Deployed',
    summary:
      'Cloud-hosted predictive analytics application using machine learning to forecast electricity consumption trends and assist in energy load management.',
    featured: false,
    imagePath: '/src/assets/images/work_electricity_forecast.jpg',
    imageAlt:
      'High-voltage electrical power transmission lines silhouetted against a dramatic sunset sky',
    aspectClass: 'aspect-[4/3]',
    outcome: 'Time-series forecasting models deployed on AWS EC2 assisting in energy load balancing',
    stack: ['Python', 'AWS EC2', 'Streamlit', 'Pandas', 'Scikit-Learn', 'Time Series ML'],
    uxBreakdown: {
      problem:
        'Energy grids and utility organizations experience costly waste due to inaccurate short-term power demand forecasts and volatile usage patterns.',
      interactionDecisions:
        'Created interactive slider controls for model horizons, zoomable time-series charts, and multi-scenario consumption comparison views.',
      accessibilityAndCode:
        'Clean tabular breakdowns alongside charts, colorblind-safe metric palettes, and containerized deployment scripts.',
    },
    deliverables: [
      'Time-series ML forecasting models',
      'Interactive Streamlit web application',
      'AWS EC2 production hosting setup',
    ],
    githubUrl: 'https://github.com/Arhamaley',
    liveUrl: 'https://github.com/Arhamaley',
  },
  {
    id: 'folder-locker',
    title: 'Folder Locker',
    category: 'Web Engineering',
    year: '2025',
    role: 'Python Developer',
    badge: 'Security & Crypto',
    summary:
      'Lightweight folder locking and file encryption utility designed to protect sensitive local directories with AES encryption and password authentication.',
    featured: false,
    imagePath: '/src/assets/images/work_folder_locker_security.jpg',
    imageAlt:
      'Digital cybersecurity lock icon glowing against a dark encrypted server grid background',
    aspectClass: 'aspect-[4/3]',
    outcome: 'Fast local AES directory encryption protecting sensitive directories with password authentication',
    stack: ['Python', 'Cryptography', 'OS Utilities', 'Security', 'Desktop Utility'],
    uxBreakdown: {
      problem:
        'Users need simple, offline privacy solutions to guard private local folders without installing bloated third-party security software.',
      interactionDecisions:
        'Minimalist status dashboard with one-key lock/unlock triggers, clear visual status indicators, and emergency recovery prompts.',
      accessibilityAndCode:
        'Zero external runtime dependencies, secure key derivation (PBKDF2/SHA-256), and clean command-line flags.',
    },
    deliverables: [
      'Cryptographic file obfuscation engine',
      'Desktop GUI & CLI interface',
      'Password hashing & recovery module',
    ],
    githubUrl: 'https://github.com/Arhamaley',
    liveUrl: 'https://github.com/Arhamaley',
  },
  {
    id: 'kinetix-analytics',
    title: 'Kinetix Financial Telemetry',
    category: 'Web Engineering',
    year: '2026',
    role: 'Lead Full-Stack Engineer & UI Designer',
    summary:
      'Real-time SaaS revenue and operational metrics workspace built with strict tabular alignment and sub-200ms filter transitions.',
    featured: true,
    imagePath: '/src/assets/images/work_kinetix_dashboard_1795099469496.jpg',
    imageAlt:
      'Dark-mode financial analytics web application displayed on a frameless monitor with clean revenue trend charts and structured tables',
    aspectClass: 'aspect-[16/10]',
    outcome: '42% faster weekly reporting workflow across 18 product teams',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    uxBreakdown: {
      problem:
        'Finance operators had to cross-reference four disconnected spreadsheets and slow legacy dashboards just to reconcile weekly recurring revenue and churn trends.',
      interactionDecisions:
        'Unified KPI summaries, synchronized time-range filtering, and keyboard-navigable data rows into one high-contrast dark workspace so numbers scan effortlessly without visual clutter.',
      accessibilityAndCode:
        'Enforced tabular-nums alignment across all currency columns, keyboard arrow navigation on data tables, ARIA live status updates for query states, and modular TypeScript API contracts.',
    },
    deliverables: [
      'REST & streaming query API',
      'Accessible data table primitives',
      'Interactive chart inspection',
    ],
  },
  {
    id: 'atlas-commerce',
    title: 'Atlas Architectural Objects',
    category: 'Web Engineering',
    year: '2025',
    role: 'Full-Stack Developer & Art Direction',
    summary:
      'Editorial e-commerce platform pairing asymmetric product storytelling with server-validated inventory and frictionless checkout.',
    featured: false,
    imagePath: '/src/assets/images/work_atlas_commerce_1795099470616.jpg',
    imageAlt:
      'Minimalist editorial e-commerce storefront interface displayed on a matte desktop monitor in an architectural studio',
    aspectClass: 'aspect-[4/3]',
    outcome: '99 Lighthouse accessibility score and 1.1s median page load',
    stack: ['TypeScript', 'React', 'Express', 'REST API', 'Stripe Webhooks'],
    uxBreakdown: {
      problem:
        'Design-forward retail stores frequently sacrifice screen-reader clarity, keyboard navigation, and checkout speed for heavy visual animations.',
      interactionDecisions:
        'Structured a split-rail catalog with instant variant previews, persistent cart state, and quiet typographic hierarchy that keeps product photography as the hero.',
      accessibilityAndCode:
        'Built semantic landmark regions, focus-managed cart drawers, optimistic state rollbacks on API errors, and clean separation between pricing validation and UI components.',
    },
    deliverables: [
      'Full-stack storefront & cart engine',
      'Editorial product grid layout',
      'Server-side inventory validation',
    ],
  },
  {
    id: 'pulse-habit-ux',
    title: 'Pulse Biometric Companion',
    category: 'UI/UX Systems',
    year: '2025',
    role: 'UI/UX & Interaction Designer',
    summary:
      'Mobile-first health and sleep telemetry flow engineered around thumb-zone ergonomics, calm dark surfaces, and zero-noise charts.',
    featured: false,
    imagePath: '/src/assets/images/work_pulse_mobile_ux_1795099469289.jpg',
    imageAlt:
      'Three dark-mode mobile application screens resting on dark slate showing activity, run tracking, and sleep efficiency interfaces',
    aspectClass: 'aspect-[4/3]',
    outcome: 'Reduced daily logging steps from 6 taps to 2 interactions',
    stack: ['Figma', 'Interaction Prototyping', 'Design Tokens', 'WCAG Audits'],
    uxBreakdown: {
      problem:
        'Existing fitness trackers overwhelmed morning users with competing rings, neon gradients, and multi-level nested menus.',
      interactionDecisions:
        'Designed a 3-screen primary loop—Activity Hub, Live Session, and Sleep Efficiency—anchored by 48px bottom touch targets and a single warm amber focal action.',
      accessibilityAndCode:
        'Verified minimum 4.5:1 text contrast on OLED charcoal backgrounds, paired color indicators with explicit metric labels, and authored motion specs honoring reduced-motion preferences.',
    },
    deliverables: [
      'End-to-end mobile user flows',
      'Interactive micro-interaction specs',
      'High-contrast OLED dark palette',
    ],
  },
  {
    id: 'forma-design-system',
    title: 'Forma Multi-Surface Design System',
    category: 'UI/UX Systems',
    year: '2026',
    role: 'Design Systems Architect & Front-End Engineer',
    summary:
      'Token-driven UI system unifying typography scales, 12-column grid rules, and WCAG AA component primitives across web apps.',
    featured: true,
    imagePath: '/src/assets/images/work_forma_design_system_1795099469119.jpg',
    imageAlt:
      'Dark-mode design system documentation interface showing typographic scales, 12-column grid geometry, contrast ratios, and interactive controls',
    aspectClass: 'aspect-[16/10]',
    outcome: 'Adopted across 5 production web applications with zero contrast regressions',
    stack: ['React', 'TypeScript', 'CSS Custom Properties', 'Storybook', 'ARIA'],
    uxBreakdown: {
      problem:
        'Growing product teams shipped inconsistent spacing, non-standard button focus rings, and duplicated form logic across separate front-end repositories.',
      interactionDecisions:
        'Authored a disciplined token architecture pairing semantic surface variables with interactive state matrices (default, hover, focus-visible, disabled) documented inline.',
      accessibilityAndCode:
        'Tested every interactive primitive with keyboard-only workflows and screen readers, enforcing automated contrast checks and clean headless hook composition.',
    },
    deliverables: [
      'Semantic color & type token specification',
      '28 accessible React UI primitives',
      'Interactive documentation portal',
    ],
  },
  {
    id: 'nocturne-exhibition',
    title: 'Grafik.Raum Exhibition Identity',
    category: 'Graphic Design',
    year: '2024',
    role: 'Graphic Designer & Art Director',
    summary:
      'Swiss-inspired visual identity, exhibition poster grid, and tactile stationery suite built on modular architectural geometry.',
    featured: false,
    imagePath: '/src/assets/images/work_nocturne_identity_1795099468890.jpg',
    imageAlt:
      'Dark textured charcoal stationery and Swiss typographic exhibition poster mockup featuring gold foil geometric accents',
    aspectClass: 'aspect-[4/3]',
    outcome: 'Complete print and digital identity deployed across 14 exhibition touchpoints',
    stack: ['Illustrator', 'InDesign', 'Grid Systems', 'Typography', 'Print Production'],
    uxBreakdown: {
      problem:
        'An international architecture and typography exhibition needed a cohesive identity system scaling seamlessly from A1 street posters to pocket stationery and digital wayfinding.',
      interactionDecisions:
        'Developed a strict 6-unit geometric grid emblem paired with bold grotesque display type and warm gold metallic foil accents against uncoated charcoal stock.',
      accessibilityAndCode:
        'Applied the same legibility rigor from screen work into print—balancing optical tracking, clear hierarchical scale ratios, and glare-free matte ink contrast.',
    },
    deliverables: [
      'Modular geometric brand mark',
      'A1 poster & signage system',
      'Stationery & editorial print specs',
    ],
  },
  {
    id: 'structura-monograph',
    title: 'Structura Symbol Monograph',
    category: 'Graphic Design',
    year: '2024',
    role: 'Editorial & Iconography Designer',
    summary:
      '120-page typographic monograph and bespoke geometric symbol taxonomy exploring proportion, optical balance, and grid construction.',
    featured: false,
    imagePath: '/src/assets/images/work_editorial_monograph_1795099469610.jpg',
    imageAlt:
      'Open editorial graphic design monograph spread and metallic geometric symbol blocks photographed flat-lay on dark basalt stone',
    aspectClass: 'aspect-[4/3]',
    outcome: '16-symbol geometric taxonomy standardized for multi-scale digital and print marks',
    stack: ['Editorial Layout', 'Vector Geometry', 'Type Pairing', 'Print Art Direction'],
    uxBreakdown: {
      problem:
        'Complex multi-product ecosystems often suffer from mismatched iconography that breaks optical weight between 16px UI icons and large brand signage.',
      interactionDecisions:
        'Constructed 16 geometric symbols on a shared mathematical keyline grid, documenting optical corrections and stroke-to-negative-space ratios in a tactile print monograph.',
      accessibilityAndCode:
        'Exported pixel-snapped SVG paths with consistent 24x24 viewBoxes and clean semantic attributes ready for direct React component consumption.',
    },
    deliverables: [
      'Editorial book spread & grid layout',
      '16-piece geometric symbol library',
      'SVG keyline production guide',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Front-End Engineering',
    summary:
      'Building fast, resilient single-page and server-rendered interfaces in React and TypeScript with strict semantic HTML, predictable state flow, and zero layout thrash.',
    practices: ['React & TypeScript', 'Responsive Grid Systems', 'Motion & Interaction Budgets'],
  },
  {
    index: '02',
    title: 'Back-End & API Architecture',
    summary:
      'Designing clean RESTful APIs, relational data schemas, and validation layers that keep client experiences reliable, secure, and maintainable.',
    practices: ['Node.js & Express', 'PostgreSQL & Schema Design', 'Clean Modular Services'],
  },
  {
    index: '03',
    title: 'UI/UX & Interaction Design',
    summary:
      'Translating complex workflows into intuitive user journeys, clear information hierarchy, and micro-interactions that feel effortless and responsive.',
    practices: ['User Flows & Wireframing', 'Tokenized Design Systems', 'Usability & Focus Parity'],
  },
  {
    index: '04',
    title: 'Graphic Design & Visual Identity',
    summary:
      'Crafting Swiss-rooted typography, brand systems, and editorial layouts that bring visual clarity and intentional craft to digital products.',
    practices: ['Brand Identity & Marks', 'Editorial Typography', 'Art Direction & Print Specs'],
  },
];

export const ENGINEERING_STANDARDS: StandardItem[] = [
  {
    title: 'WCAG AA Contrast & Legibility',
    detail:
      'Every text, surface, and interactive state is verified for 4.5:1+ contrast, paired with clear labels rather than color-only cues.',
  },
  {
    title: 'Keyboard-First & Semantic Landmarks',
    detail:
      'Full keyboard operability, focus-visible rings, trapped modal focus, and native landmark elements baked in from the first component.',
  },
  {
    title: 'Clean, Maintainable Code',
    detail:
      'Strictly typed interfaces, single-responsibility modules, predictable state transitions, and zero dead handlers or brittle workarounds.',
  },
  {
    title: 'Reduced-Motion & Performance Discipline',
    detail:
      'Compositor-only transforms that settle within 200ms and automatically honor prefers-reduced-motion system preferences.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: 'github.com/Arhamaley',
    href: 'https://github.com/Arhamaley',
  },
  {
    label: 'LinkedIn',
    handle: 'linkedin.com/in/arhamali',
    href: 'https://linkedin.com/in/arhamali',
  },
  {
    label: 'Dribbble',
    handle: 'dribbble.com/arhamali',
    href: 'https://dribbble.com/arhamali',
  },
  {
    label: 'X / Twitter',
    handle: 'x.com/arhamali',
    href: 'https://x.com/arhamali',
  },
];
