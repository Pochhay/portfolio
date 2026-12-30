export type ProjectCategory = 'Full-Stack' | 'AI & Data' | 'Cloud & DevOps' | 'Security & Systems';

export interface ArchNode {
  label: string;
  sublabel: string;
  accent: 'emerald' | 'brass' | 'violet' | 'cyan' | 'silver';
}

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  term: string;
  role: string;
  impactMetric: string;
  accentHue: 'emerald' | 'violet' | 'brass' | 'cyan';
  problem: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  skillTags: string[];
  architecture: ArchNode[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  badge: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  course: string;
  date: string;
  hours: string;
  accent: 'emerald' | 'cyan' | 'violet';
}

export interface SkillGroup {
  domain: string;
  accent: 'emerald' | 'violet' | 'brass' | 'cyan' | 'silver';
  items: {
    name: string;
    evidence: number;
    filterKey?: string;
  }[];
}

export const PROFILE = {
  name: 'Eng Pochhay',
  firstName: 'ENG',
  lastName: 'POCHHAY',
  headline: 'Software Engineer building full-stack platforms, AI agent workflows & cloud-native systems.',
  bio: 'Fresh Software Development graduate from the American University of Phnom Penh (Fall 2026, GPA 3.77). I ship production backend APIs, geospatial marketplaces, bilingual AI-assisted web apps, and resilient Kubernetes deployments.',
  availability: 'Open to Software · AI Agent · Cloud Roles',
  location: 'Phnom Penh, Cambodia',
  phone: '088 710 6612',
  telegramUrl: 'https://t.me/+855887106612',
  email: 'pochhay123@gmail.com',
  academicEmail: '2024074eng@aupp.edu.kh',
  githubUrl: 'https://github.com/Pochhay',
  resumePath: '/Eng_Pochhay_Resume.pdf',
  avatarPath: '/avatar.jpg',
  reference: {
    name: 'Dr. Tek Ming Ng',
    title: 'Dean, School of Digital Technology · AUPP',
    email: 'n.ming@aupp.edu.kh',
    phone: '096 455 1506',
  },
  heroStats: [
    { value: '3.77', label: 'AUPP GPA · Fall 2026' },
    { value: '23+', label: 'Shipped Projects' },
    { value: '320h', label: 'MPTC Gov Internship' },
    { value: '3×', label: 'AWS Academy Badges' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medrescue',
    title: 'MedRescue',
    shortTitle: 'MedRescue',
    subtitle: 'Pharmaceutical Waste Mitigation Marketplace',
    category: 'Full-Stack',
    featured: true,
    term: 'Fall 2026 · FYP 401',
    role: 'Solo Capstone Author',
    impactMetric: '3–7% pharmacy write-offs targeted',
    accentHue: 'emerald',
    problem:
      'Community pharmacies lose 3–7% annually on near-expiry OTC medicines because legacy POS software alerts staff too late. Naive online reservations risk overselling final stock to walk-ins or dispensing items with unsafe remaining shelf life.',
    summary:
      'Multi-tenant Buy Online, Pick Up In Store (BOPIS) marketplace engineered for Phnom Penh combining automated therapeutic safety cutoffs, clamped markdown decay pricing, PostGIS geospatial ranking, atomic SQL locking, and offline QR verification.',
    highlights: [
      'Role-separated portals for Customers (/), Store Staff (/merchant, /counter), and MoH Regulators (/regulator).',
      'Single-statement atomic PostgreSQL reservation locking (available_stock >= qty) preventing race-condition oversells.',
      'Argon2id password hashing, HS256 dual-token JWT auth, Helmet security headers, and Zod runtime validation.',
      'Offline-capable cryptographic counter QR generation (qrcode) and scanning (@zxing/browser) with Leaflet map discovery.',
      'Docker Compose orchestration for PostgreSQL 16 + PostGIS 3.4 and Redis 7, verified with Node native tests & Supertest.',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Express 4',
      'Prisma 6',
      'PostgreSQL 16',
      'PostGIS 3.4',
      'Redis 7',
      'Docker Compose',
      'Argon2id',
      'JWT',
      'ZXing QR',
    ],
    skillTags: ['TypeScript', 'React & Next.js', 'Node.js & Express', 'PostgreSQL & PostGIS', 'Redis', 'Docker'],
    architecture: [
      { label: 'Client Portals', sublabel: 'Next.js 16 · Leaflet', accent: 'emerald' },
      { label: 'Express API', sublabel: 'JWT · Argon2id · Zod', accent: 'cyan' },
      { label: 'PostgreSQL + PostGIS', sublabel: 'Atomic SQL Locks', accent: 'violet' },
      { label: 'Redis + Counter QR', sublabel: 'State · Offline ZXing', accent: 'brass' },
    ],
    liveUrl: 'https://medrescue-five.vercel.app',
    githubUrl: 'https://github.com/Pochhay/MedRescue',
  },
  {
    id: 'khmer-herbal-archive',
    title: 'Khmer Herbal Plant Archive',
    shortTitle: 'Herbal Archive',
    subtitle: 'Bilingual Digital Herbarium & Agentic AI Build',
    category: 'AI & Data',
    featured: true,
    term: 'Fall 2026 · ICT 340',
    role: 'Developer & AI-Partnered Curator',
    impactMetric: 'Live Bilingual Vercel Production App',
    accentHue: 'violet',
    problem:
      'Cambodia’s traditional Kru Khmer botanical knowledge is largely oral and fragmented, putting verified plant classifications, preparations, and safety cautions at risk of disappearing for younger generations.',
    summary:
      'Live Khmer-first and English community herbarium shipped across three disciplined AI-assisted engineering sprints using Cline/OpenRouter LLMs, strict AGENTS.md contracts, prompt journals, and adversarial security audits.',
    highlights: [
      'Khmer-first UI powered by Kantumruy Pro typography with seamless English toggle and full-text botanical search.',
      'Atomic editorial moderation pipeline: submit → review → publish gate protected by Supabase Auth and ownership checks.',
      'Structured records for ICN binomials, chemical constituents, habitats, preparations, dosages, and safety cautions.',
      'Adversarial peer-review security testing, prompt logs, and fact-check verification documented across sprints.',
    ],
    techStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Vercel',
      'Cline / OpenRouter',
      'AGENTS.md',
    ],
    skillTags: ['TypeScript', 'React & Next.js', 'Supabase', 'PostgreSQL & PostGIS', 'LLMs & AI Agents'],
    architecture: [
      { label: 'Bilingual UI', sublabel: 'Next.js 15 · Khmer/EN', accent: 'violet' },
      { label: 'AI Sprint Layer', sublabel: 'Cline · AGENTS.md', accent: 'cyan' },
      { label: 'Editorial Gate', sublabel: 'Submit → Review → Live', accent: 'emerald' },
      { label: 'Supabase Cloud', sublabel: 'PostgreSQL + Auth', accent: 'brass' },
    ],
    liveUrl: 'https://traditional-healing-archive.vercel.app',
    githubUrl: 'https://github.com/Pochhay/traditional-healing-archive',
  },
  {
    id: 'credit-risk-ml',
    title: 'Explainable Credit Risk ML',
    shortTitle: 'Credit Risk ML',
    subtitle: 'Calibrated Default Scoring, SHAP & Profit Simulator',
    category: 'AI & Data',
    featured: true,
    term: 'Dec 2026 · Independent ML & Risk Project',
    role: 'Solo ML Engineer & Risk Analyst',
    impactMetric: '3.14× Top-Decile Lift · $342K Holdout Savings',
    accentHue: 'emerald',
    problem:
      'Naive 0.50 classification cutoffs and uncalibrated imbalanced classifiers misprice credit risk — missing expensive defaults while unnecessarily rejecting creditworthy borrowers.',
    summary:
      'Leak-free tabular credit default risk engine trained on 30,000 real bank clients combining domain behavioral features, Optuna-tuned XGBoost/LightGBM benchmarking, Platt probability calibration, cost-matrix threshold optimization, native SHAP explainability, fairness ablation, and a 4-page Streamlit + Plotly simulator.',
    highlights: [
      'Locked stratified 60/20/20 split (18k / 6k / 6k) with SHA-256 verification and 16/16 passing pytest leakage, schema, calibration, and inference gates.',
      'Sigmoid-calibrated XGBoost achieved 0.5641 Holdout PR-AUC (+0.0415 vs Logistic Regression), 0.7835 ROC-AUC, 0.1339 Brier Score, 0.0095 ECE, and 0.4358 KS.',
      '3.14× Top-Decile Lift (top 20% captures 50.7% of defaults); validation-locked cutoff (t* = 0.14) saved $342,105 (-31.3% loss) on untouched holdout vs. naive 0.50.',
      'Protected-attribute ablation dropping SEX & MARRIAGE preserved PR-AUC (-0.0008) while shrinking gender TPR gap from 2.40 pp to 0.03 pp; baseline PSI = 0.00136.',
      '4-page interactive Streamlit + Plotly simulator featuring live cost sliders, 3-tier Risk Bands, and real-time per-client SHAP waterfall attributions.',
    ],
    techStack: [
      'Python',
      'scikit-learn',
      'XGBoost',
      'LightGBM',
      'Optuna',
      'SHAP',
      'Streamlit',
      'Plotly',
      'pytest',
      'pandas',
      'NumPy',
    ],
    skillTags: ['Python', 'ML & NLP', 'Data & BI'],
    architecture: [
      { label: 'UCI Data (30k)', sublabel: 'SHA-256 · 60/20/20', accent: 'silver' },
      { label: 'Feature Pipeline', sublabel: '18 Leak-Free Feats', accent: 'cyan' },
      { label: 'Calibrated XGBoost', sublabel: 'Optuna · Platt · t*=0.14', accent: 'emerald' },
      { label: 'SHAP + Streamlit', sublabel: '4 Pages · 16 pytest', accent: 'violet' },
    ],
    githubUrl: 'https://github.com/Pochhay/credit-risk-ml',
  },
  {
    id: 'commonity',
    title: 'Commonity',
    shortTitle: 'Commonity',
    subtitle: 'Cross-Platform Neighbourhood Tool-Sharing App',
    category: 'Full-Stack',
    featured: true,
    term: 'Jul 2026 · Independent Mobile & Web Product',
    role: 'Solo Developer',
    impactMetric: 'Expo Mobile + Web · 13 Routes · 5 Hardened RLS Migrations',
    accentHue: 'violet',
    problem:
      'Occasional-use household tools sit idle; enabling trustworthy neighbourhood lending requires server-enforced loan state transitions, anti-double-booking guards, and tamper-proof merit/badge reputation rules.',
    summary:
      'Cross-platform mobile and web neighbourhood tool-sharing app built with Expo SDK 57 (React Native 0.86 + expo-router), React 19, TypeScript, TanStack Query, and Supabase — paired with an Elevated Pegboard & Steel design system and custom Claude Code automation.',
    highlights: [
      'Unidirectional mobile/web architecture (app/** → TanStack Query hooks with cascading cache invalidation → src/api/*.ts → Supabase) across 13 expo-router routes.',
      '5 progressively hardened SQL migrations closing privilege-escalation holes: REVOKE EXECUTE on 8 SECURITY DEFINER triggers, column-level UPDATE grants blocking merit_points tampering, immutable returned_at, DB loan state machine, and anti-double-booking guards.',
      'Elevated Pegboard & Steel design system (DESIGN.md + src/theme/tokens.ts) with IBM Plex Mono telemetry readouts and zero-raw-hex enforcement.',
      'Custom AI-engineering guardrails inside .claude/: supabase-rls-auditor & design-token-guardian subagents, migration/screen skills, and PostToolUse typecheck + block-env hooks.',
    ],
    techStack: [
      'Expo SDK 57',
      'React Native 0.86',
      'expo-router',
      'React 19',
      'TypeScript',
      'TanStack Query',
      'Supabase',
      'PostgreSQL',
      'RLS',
      'Supabase Storage',
      'Claude Code Hooks',
    ],
    skillTags: ['TypeScript', 'React Native & Expo', 'TanStack Query', 'Supabase', 'PostgreSQL & PostGIS', 'SQL', 'RLS Hardening', 'LLMs & AI Agents'],
    architecture: [
      { label: 'Expo Router (13)', sublabel: 'RN 0.86 · Web & Mobile', accent: 'violet' },
      { label: 'TanStack Query', sublabel: 'Cascading Cache Hooks', accent: 'cyan' },
      { label: 'Supabase + Storage', sublabel: 'Auth · Typed API', accent: 'emerald' },
      { label: '5 RLS Migrations', sublabel: '8 Hardened Triggers', accent: 'brass' },
    ],
    liveUrl: 'https://commonity-pi.vercel.app',
    githubUrl: 'https://github.com/Pochhay/commonity',
  },
  {
    id: 'hrmis-krobkhan',
    title: 'HRMIS Krobkhan Module',
    shortTitle: 'MPTC HRMIS',
    subtitle: 'Government Civil-Servant Promotion Backend',
    category: 'Full-Stack',
    featured: true,
    term: 'Summer 2026 · MPTC Internship',
    role: 'Backend Developer Intern · Sole Owner',
    impactMetric: '13 Production REST APIs · 320 hrs',
    accentHue: 'cyan',
    problem:
      'HR officers manually calculated the two-year seniority rule up to the Khmer New Year cutoff (April 13), cross-checking cadre types, degrees, and promotions across multiple Cambodian government ministries.',
    summary:
      'Production backend module built inside the Ministry of Post and Telecommunications (MPTC) multi-ministry HRMIS platform digitizing Krobkhan eligibility, promotion decisions, upgrade history, and executive dashboards.',
    highlights: [
      'Shipped 13 REST endpoints under /api/v1/admins/krobkhan (C#, ASP.NET Web API 2, .NET Framework 4.8).',
      'Authored versioned SQL Server stored procedures with window-function ranking, soft deletes, and offset pagination.',
      'Enforced strict ministry-level data isolation, action-level RBAC policies, and per-employee history access control.',
      'Implemented atomic rank transitions tied to scanned decision PDFs stored in MinIO object storage.',
      'Diagnosed legacy HTTP 500 error-masking filter bugs and >5 MB upload failures without destabilizing shared code.',
    ],
    techStack: [
      'C#',
      'ASP.NET Web API 2',
      '.NET Framework 4.8',
      'SQL Server',
      'Stored Procedures',
      'MinIO',
      'Autofac',
      'RBAC',
    ],
    skillTags: ['C# / ASP.NET', 'SQL', 'RBAC & Security'],
    architecture: [
      { label: 'HRMIS Admin UI', sublabel: '13 REST Endpoints', accent: 'cyan' },
      { label: 'ASP.NET Web API', sublabel: 'C# · Autofac DI', accent: 'silver' },
      { label: 'Isolation & RBAC', sublabel: 'Ministry Scope Guard', accent: 'violet' },
      { label: 'SQL Server + MinIO', sublabel: 'Versioned SPs · Docs', accent: 'emerald' },
    ],
  },
  {
    id: 'angkormart-bi',
    title: 'AngkorMart BI Warehouse',
    shortTitle: 'AngkorMart BI',
    subtitle: 'DuckDB + dbt Star Schema, Power BI DAX & Web BI',
    category: 'AI & Data',
    featured: true,
    term: 'Dec 2026 · Independent Analytics & BI Project',
    role: 'Solo Analytics Engineer & BI Analyst',
    impactMetric: '23 Models · 141/141 Tests · $0.00 Reconciliation',
    accentHue: 'cyan',
    problem:
      'Raw transactional feeds hide weekday-only FX gaps, duplicate retry rows, split customer accounts, and multi-payment fan-out traps that silently inflate revenue dashboards if joined naively.',
    summary:
      'End-to-end analytics engineering & BI showcase on a transparently labeled synthetic Cambodian multi-branch retail benchmark (2024–2025, Phnom Penh / Siem Reap / Sihanoukville) combining a 23-model DuckDB + dbt Core Star Schema, Power BI DAX pack, SQL executive memo, and 3-page Streamlit + Plotly dashboard with live USD/KHR FX.',
    highlights: [
      '1-command reproducible PowerShell pipeline (run_pipeline.ps1): fetch → ingest → dbt build (PASS=141 WARN=0 ERROR=0) → dbt docs → Parquet/CSV export (10.35 MB).',
      'Star Schema separating fact_orders (59,811) and fact_order_items (104,934) with dim_date, dim_customers, dim_products, dim_sellers, and cohort/RFM/SLA marts.',
      'Reconciled 241 missing weekend/holiday NBC USD/KHR FX days, deduplicated 27,276 accounts → 24,000 customers, and prevented +$876,364.48 (+21.22%) split-payment fan-out.',
      'Verified insights: +45.43% YoY revenue, KHQR 44.53% → 57.97%, 5.7× COD vs. KHQR cancellation gap, 55.62% top-20% Pareto share, and 31.6× 1-star cliff at 7+ days late.',
    ],
    techStack: [
      'DuckDB',
      'dbt Core',
      'SQL',
      'Python',
      'Power BI',
      'DAX',
      'Streamlit',
      'Plotly',
      'Parquet',
    ],
    skillTags: ['SQL', 'Python', 'Data & BI'],
    architecture: [
      { label: '9 Raw CSVs', sublabel: 'Synthetic Cambodia', accent: 'silver' },
      { label: 'DuckDB + dbt Core', sublabel: '23-Model Star Schema', accent: 'cyan' },
      { label: '118 Quality Tests', sublabel: '+$876K Fan-Out Guard', accent: 'emerald' },
      { label: 'Power BI + Streamlit', sublabel: 'DAX Pack · 3-Page UI', accent: 'violet' },
    ],
    githubUrl: 'https://github.com/Pochhay/Analytics-warehouse',
  },
  {
    id: 'subtrack',
    title: 'SubTrack',
    shortTitle: 'SubTrack',
    subtitle: 'Multi-Currency Subscription & Renewal SaaS',
    category: 'Full-Stack',
    featured: true,
    term: 'Jul–Dec 2026 · Independent SaaS Product',
    role: 'Solo Developer',
    impactMetric: 'Stripe Billing · Idempotent Cron · 4 RLS Migrations',
    accentHue: 'brass',
    problem:
      'Recurring subscriptions across multiple currencies and billing cycles (weekly, monthly, yearly) create hidden spend and surprise renewals — requiring non-duplicate email alerts, secure multi-tier SaaS billing, and hardened auth/RLS.',
    summary:
      'Full-stack subscription tracking and renewal reminder SaaS built with Next.js 16 (App Router + proxy.ts), React 19, TypeScript, Tailwind CSS 4, Drizzle ORM, Supabase Auth & Postgres, Stripe Billing, Resend, Vercel Cron, and Recharts.',
    highlights: [
      'Multi-currency normalized monthly/yearly spend dashboard with Recharts category donut, paused savings, overdue/upcoming tracker, quick-add presets, and formula-safe CSV export.',
      'Full Stripe Pro billing lifecycle: Checkout, Customer Portal, signature-verified webhooks, and server-enforced atomic Free-tier cap (5 subscriptions).',
      'Daily Vercel Cron (/api/cron/reminders, 0 9 * * *) with constant-time auth, configurable 1–14 day lead time, pure UTC date math, and unique-index claim-then-send idempotency via Resend.',
      'Defense-in-depth Postgres hardening across 4 Drizzle migrations (read-only RLS for client key + REVOKE EXECUTE on handle_new_user()).',
      'Vitest unit test suite covering money math, UTC date helpers, CSV formula escaping, Zod validation, open-redirect safety, and plan limits.',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Drizzle ORM',
      'Supabase Auth',
      'PostgreSQL',
      'Stripe',
      'Resend',
      'Vercel Cron',
      'Recharts',
      'Zod',
      'Vitest',
    ],
    skillTags: ['TypeScript', 'React & Next.js', 'Supabase', 'PostgreSQL & PostGIS', 'SQL', 'Stripe & Resend', 'Drizzle ORM', 'RLS Hardening'],
    architecture: [
      { label: 'Next.js 16 + proxy.ts', sublabel: 'App Router · Recharts', accent: 'brass' },
      { label: 'Drizzle ORM + RLS', sublabel: '4 Hardened Migrations', accent: 'emerald' },
      { label: 'Stripe Billing', sublabel: 'Checkout · Webhooks', accent: 'violet' },
      { label: 'Cron + Resend', sublabel: 'Idempotent Alerts', accent: 'cyan' },
    ],
    liveUrl: 'https://subtrack-three-red.vercel.app',
    githubUrl: 'https://github.com/Pochhay/subtrack',
  },
  {
    id: 'central-identity',
    title: 'Central Identity Platform',
    shortTitle: 'Identity GW',
    subtitle: 'Role-Based JWT & API Gateway Microservices',
    category: 'Cloud & DevOps',
    featured: false,
    term: 'Fall 2026 · CLD 376',
    role: 'Cloud Backend Architect',
    impactMetric: '4 Decoupled Auth Services + Gateway',
    accentHue: 'emerald',
    problem:
      'Monolithic auth services couple registration, token issuance, and privileged administration, forcing clients to track ports and making independent scaling or unified RBAC validation fragile.',
    summary:
      'Containerized identity and user management platform routing registration, login/JWT issuance, profile, and admin services behind a reverse-proxying API Gateway with Docker Compose and AWS EC2 deployment.',
    highlights: [
      'Dedicated Dockerfiles and Compose orchestration for register, login, user, and admin services.',
      'Centralized JWT verification and RBAC enforcement at the API Gateway layer.',
      'Accompanying http-proxy gateway pattern routing Auth, Student, and Teacher services.',
    ],
    techStack: ['Node.js', 'Express 5', 'MongoDB', 'JWT', 'http-proxy', 'Docker Compose', 'AWS EC2'],
    skillTags: ['Node.js & Express', 'Docker', 'AWS Cloud', 'MongoDB', 'RBAC & Security'],
    architecture: [
      { label: 'Client Traffic', sublabel: 'Single Entry Point', accent: 'silver' },
      { label: 'API Gateway', sublabel: 'JWT Verify · http-proxy', accent: 'emerald' },
      { label: 'Auth Services', sublabel: 'Register · Login · Admin', accent: 'cyan' },
      { label: 'MongoDB', sublabel: 'User & Role Store', accent: 'violet' },
    ],
    githubUrl: 'https://github.com/Pochhay/Central-Identity-and-User-Management-Platform',
  },
  {
    id: 'ecommerce-k8s',
    title: 'Cloud-Native E-Commerce',
    shortTitle: 'E-Commerce K8s',
    subtitle: '9-EC2 Microservices & Kubernetes Platform',
    category: 'Cloud & DevOps',
    featured: true,
    term: 'Fall 2026 · CLD 376',
    role: 'Distributed Systems Engineer (Team)',
    impactMetric: '8 Microservices · 9 AWS EC2 Nodes',
    accentHue: 'brass',
    problem:
      'High-traffic catalog and review workloads require horizontal replication, isolated service databases, private VPC networking, and fault-tolerant reverse proxying rather than a single monolithic server.',
    summary:
      'Distributed e-commerce backend architected and deployed twice: first across 9 dedicated AWS EC2 instances with two-tier Nginx round-robin load balancing and MongoDB 7.0, then migrated onto Kubernetes declarative manifests.',
    highlights: [
      'Provisioned 9 AWS EC2 nodes inside an isolated VPC: Nginx Edge LB, MongoDB 7.0, Auth, dual Product & Review replicas, Cart/Inventory, and Order/Notification.',
      'Configured two-tier round-robin load balancing with Nginx failover and strict Security Group rules.',
      'Migrated the full 8-service architecture to Kubernetes Deployments, Services, and centralized API Gateway routing.',
      'Authored two 39-page engineering reports covering cluster topology, load tests, and K8s rollout.',
    ],
    techStack: [
      'Node.js',
      'Express',
      'MongoDB 7.0',
      'Mongoose',
      'Nginx',
      'Docker',
      'Kubernetes',
      'AWS EC2',
      'AWS VPC',
      'JWT',
    ],
    skillTags: ['Node.js & Express', 'Docker', 'Kubernetes', 'AWS Cloud', 'MongoDB'],
    architecture: [
      { label: 'Nginx Edge LB', sublabel: 'Round-Robin · VPC', accent: 'brass' },
      { label: '8 Microservices', sublabel: 'Auth · 2×Prod · 2×Rev', accent: 'emerald' },
      { label: 'K8s Cluster', sublabel: 'Pods · Services · YAML', accent: 'cyan' },
      { label: 'MongoDB 7.0', sublabel: 'Per-Service Isolation', accent: 'violet' },
    ],
    githubUrl: 'https://github.com/Pochhay/ecommerce-k8s-final',
  },
  {
    id: 'cafequest',
    title: 'CaféQuest',
    shortTitle: 'CaféQuest',
    subtitle: 'Gamified Phnom Penh Café Discovery Monorepo',
    category: 'Full-Stack',
    featured: true,
    term: 'Dec 2026 · Independent Full-Stack Product',
    role: 'Solo Developer',
    impactMetric: 'Turborepo Monorepo · 12 PostGIS/RLS Migrations',
    accentHue: 'emerald',
    problem:
      'Helps urban explorers discover specialty cafés across Phnom Penh while giving owners verifiable foot-traffic quests and reward redemptions without allowing client-side XP spoofing.',
    summary:
      'Gamified café-discovery monorepo built with Next.js 15, React 19, TypeScript (pnpm + Turborepo), Supabase (PostgreSQL + PostGIS + Auth + RLS), MapLibre GL, and in-app QR scanning with Explorer and Owner portals.',
    highlights: [
      'Turborepo + pnpm TypeScript monorepo separating @cafequest/types, @cafequest/domain (XP curve tested with Vitest), and @cafequest/api-client.',
      '12 progressive SQL migrations with PostGIS geography(point, 4326) GIST index, server-authoritative record_check_in RPC verifying QR/GPS, automatic level/rank DB triggers, column-level profile grants, and UTC streak tracking.',
      'In-app camera QR scanner (jsqr) + owner QR generation (qrcode), MapLibre GL interactive map, reward wallet, leaderboard, and owner analytics.',
      'Warm Flagship + Tactile Café Passport design system (DESIGN.md) with house deep green and gold gamification ceremony tokens.',
    ],
    techStack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'pnpm',
      'Turborepo',
      'Supabase',
      'PostgreSQL',
      'PostGIS',
      'MapLibre GL',
      'jsQR',
      'qrcode',
      'Vitest',
      'RLS',
    ],
    skillTags: ['TypeScript', 'React & Next.js', 'Supabase', 'PostgreSQL & PostGIS', 'SQL', 'Turborepo & Monorepos', 'Vitest', 'RLS Hardening'],
    architecture: [
      { label: 'Next.js + MapLibre', sublabel: 'Explorer & Owner UI', accent: 'emerald' },
      { label: 'Turborepo Packages', sublabel: 'Types · Domain · API', accent: 'cyan' },
      { label: 'SECURITY DEFINER RPC', sublabel: 'QR / GPS · Auto Rank', accent: 'violet' },
      { label: 'PostGIS + RLS', sublabel: '12 SQL Migrations', accent: 'brass' },
    ],
    liveUrl: 'https://cafequest-snowy.vercel.app',
    githubUrl: 'https://github.com/Pochhay/cafequest',
  },
  {
    id: 'obsidian-vault',
    title: 'AI-Ready Degree Knowledge Graph',
    shortTitle: 'Knowledge Graph',
    subtitle: 'Schema-Driven Obsidian Vault for AI Agents',
    category: 'AI & Data',
    featured: false,
    term: '2023 – 2026 · Meta Architecture',
    role: 'Knowledge Architect',
    impactMetric: '39 Courses · 23 Projects · 42 Skills',
    accentHue: 'violet',
    problem:
      'Four years of coursework, reports, codebases, and certificates scattered across folders are nearly impossible for humans or LLM agents to query accurately without hallucinating context.',
    summary:
      'Interconnected Obsidian knowledge graph indexing every AUPP course, project, concept, technical skill, and Canvas submission with standardized YAML frontmatter and an Agent Guide designed for structured AI retrieval.',
    highlights: [
      'Indexes 39 courses, 23 major projects, 33 atomic concept nodes, 42 skills, and 240 Canvas submissions.',
      'Includes Agent Guide & Vault Schema with strict security rules prohibiting reads of .env or credential files.',
      'Provides Domain Maps of Content (MOCs), Skills-to-Evidence Matrix, and visual Canvas maps.',
    ],
    techStack: ['Obsidian', 'YAML Schema', 'RAG Architecture', 'Markdown', 'Agent Guides', 'Mermaid'],
    skillTags: ['LLMs & AI Agents', 'Data & BI'],
    architecture: [
      { label: 'Raw Sources', sublabel: '240 Canvas Artifacts', accent: 'silver' },
      { label: 'YAML Schema', sublabel: '39 Courses · 23 Proj', accent: 'violet' },
      { label: 'MOC Graph', sublabel: '33 Concepts · 42 Skills', accent: 'cyan' },
      { label: 'Agent Guide', sublabel: 'Safe Context Retrieval', accent: 'emerald' },
    ],
  },
  {
    id: 'fake-news-detector',
    title: 'Fake News Detector',
    shortTitle: 'Fake News NLP',
    subtitle: 'Multi-Model NLP Text Classification Pipeline',
    category: 'AI & Data',
    featured: false,
    term: 'Fall 2024 · COSC 221',
    role: 'ML Developer',
    impactMetric: '4 Ensemble & Linear Classifiers',
    accentHue: 'cyan',
    problem:
      'Distinguishing fabricated news from credible reporting requires reproducible text preprocessing, comparative evaluation across model families, and fast serialized inference.',
    summary:
      'End-to-end NLP pipeline training and comparing Logistic Regression, Decision Tree, Gradient Boosting, and Random Forest classifiers over TF-IDF vectorized news articles with joblib artifact persistence.',
    highlights: [
      'Persisted 4 trained classifiers (lr, dt, gbc, rfc) alongside reusable tfidf_vectorizer.pkl pipeline.',
      'Dedicated manual_testing.csv split and CLI inference script (main.py) for repeatable checks.',
      'Complemented by YouTube BERT Sentiment Analysis & NumPy neural network built from scratch (ITM 360).',
    ],
    techStack: ['Python', 'scikit-learn', 'TF-IDF', 'pandas', 'joblib', 'Jupyter Notebook'],
    skillTags: ['Python', 'ML & NLP'],
    architecture: [
      { label: 'News Corpus', sublabel: 'fake.csv · true.csv', accent: 'silver' },
      { label: 'TF-IDF Vectorizer', sublabel: 'Tokenization · N-grams', accent: 'cyan' },
      { label: '4 Classifiers', sublabel: 'LR · DT · GBC · RFC', accent: 'violet' },
      { label: 'Joblib Inference', sublabel: 'main.py Predictor', accent: 'emerald' },
    ],
  },
  {
    id: 'crop-yield-prediction',
    title: 'Crop Yield Prediction',
    shortTitle: 'Crop Yield ML',
    subtitle: 'Multi-Page Streamlit Agricultural ML App',
    category: 'AI & Data',
    featured: false,
    term: 'Fall 2024 · COSC 221',
    role: 'Solo Developer',
    impactMetric: 'Interactive Live Regression Inference',
    accentHue: 'emerald',
    problem:
      'Traditional agricultural heuristics struggle with climate variability, making data-driven yield forecasting valuable for planting and resource allocation decisions.',
    summary:
      'Multi-page Streamlit machine learning web application forecasting crop yields from rainfall, pesticide usage, temperature, and regional data, separating exploration, model training, and live prediction.',
    highlights: [
      'Clean multi-page architecture: Home overview, 1_Model_Training.py, and 2_Prediction.py live inference.',
      'Reproducible DevContainer environment with scikit-learn, pandas, and NumPy pipelines.',
      'Evaluated climatic and regional impact drivers in a formal COSC 221 project report.',
    ],
    techStack: ['Python', 'Streamlit', 'scikit-learn', 'pandas', 'NumPy', 'DevContainer'],
    skillTags: ['Python', 'ML & NLP'],
    architecture: [
      { label: 'Agri Dataset', sublabel: 'Climate · Pesticide', accent: 'brass' },
      { label: 'Training Page', sublabel: 'scikit-learn Fit', accent: 'emerald' },
      { label: 'Saved Model', sublabel: 'Regression Artifact', accent: 'cyan' },
      { label: 'Streamlit UI', sublabel: 'Live Yield Forecast', accent: 'violet' },
    ],
    githubUrl: 'https://github.com/Pochhay/crop_yield_prediction',
  },
  {
    id: 'bi-roi-knime',
    title: 'Marketing ROI & KNIME BI',
    shortTitle: 'Power BI & ETL',
    subtitle: 'Executive Analytics Dashboard & EDW Design',
    category: 'AI & Data',
    featured: false,
    term: 'Fall 2025 · INF 330',
    role: 'BI Analyst (Individual & Group)',
    impactMetric: 'CAC · Conversion · EDW Architecture',
    accentHue: 'brass',
    problem:
      'Departmental data silos obscure which acquisition channels—Partner, Branch, or Digital—actually drive profitable conversions and lead efficiency.',
    summary:
      'Business Intelligence suite pairing an interactive Power BI Marketing Channel ROI dashboard with a ShopEase Corp. Enterprise Data Warehouse blueprint and KNIME low-code visual ETL evaluation.',
    highlights: [
      'Power BI dashboard tracking monthly conversion rates, CAC by channel, and total leads/conversions.',
      'Enterprise Data Warehouse design specifying multi-layer integration, analytics, and security boundaries.',
      'Evaluated KNIME visual ETL workflows as an accessible low-code analytics pipeline option.',
    ],
    techStack: ['Power BI', 'KNIME', 'SQL', 'Microsoft Excel', 'EDW Modeling', 'Mermaid'],
    skillTags: ['SQL', 'Data & BI'],
    architecture: [
      { label: 'Channel Data', sublabel: 'Sales · CRM · Web', accent: 'silver' },
      { label: 'ShopEase EDW', sublabel: 'Layered Warehouse', accent: 'brass' },
      { label: 'KNIME Flows', sublabel: 'Low-Code ETL', accent: 'cyan' },
      { label: 'Power BI', sublabel: 'CAC & ROI Executive UI', accent: 'emerald' },
    ],
  },
  {
    id: 'logguard-netcrafts',
    title: 'LogGuard & Net Crafts',
    shortTitle: 'LogGuard & Net',
    subtitle: 'Linux Log Correlation & Packet Forensics',
    category: 'Security & Systems',
    featured: false,
    term: 'Fall 2026 · CYBR 351 / 352',
    role: 'Security Engineer',
    impactMetric: '4-Log Correlation · TLSv1.3 Audit',
    accentHue: 'cyan',
    problem:
      'Manually grepping disconnected Linux logs misses multi-stage intruders pivoting across SSH, firewall blocks, and HTTP endpoints, while home wireless footprints often expose unintended services.',
    summary:
      'Two hands-on security engineering builds: LogGuard correlates 4 Linux log streams with severity scoring in pure Bash, and Project Net Crafts maps internal LAN/CGNAT topology with Shodan OSINT and Wireshark inspection.',
    highlights: [
      'LogGuard correlates auth.log, ufw.log, syslog, and Apache access.log with automated LOW/MEDIUM/HIGH severity rankings.',
      'CLI flags (--full, --auth, --ufw, --top N) built purely with Bash 4+, grep, awk, sed, and ShellCheck verification.',
      'Project Net Crafts performs ethical Shodan/WHOIS/BGP footprinting, DNS/TLSv1.3/mDNS packet dissections, and formal OPSEC redaction.',
    ],
    techStack: ['Bash 4+', 'Linux', 'grep / awk / sed', 'Wireshark', 'Shodan', 'WHOIS / BGP', 'ShellCheck'],
    skillTags: ['Linux & Bash', 'RBAC & Security'],
    architecture: [
      { label: '4 Linux Logs', sublabel: 'auth · ufw · sys · http', accent: 'cyan' },
      { label: 'LogGuard CLI', sublabel: 'Cross-Log IP Match', accent: 'emerald' },
      { label: 'Wireshark + OSINT', sublabel: 'DNS · TLSv1.3 · BGP', accent: 'violet' },
      { label: 'OPSEC Report', sublabel: 'Severity & Redaction', accent: 'brass' },
    ],
  },
  {
    id: 'moodflix',
    title: 'MoodFlix',
    shortTitle: 'MoodFlix',
    subtitle: 'Modular ES6 Movie Recommender',
    category: 'Full-Stack',
    featured: false,
    term: 'Fall 2025 · INFO 251',
    role: 'Frontend Architect',
    impactMetric: 'Monolith → Clean ES6 Modules',
    accentHue: 'violet',
    problem:
      'Passive watch-history recommendations ignore how viewers feel in the moment, while large single-file scripts quickly become hard to maintain or extend.',
    summary:
      'Refactored a 464-line monolithic JavaScript app into clean ES6 modules recommending films by emotional mood state via The Movie Database (TMDb) REST API with interactive filtering and a watchlist drawer.',
    highlights: [
      'Integrated TMDb /discover, /search, /movie/{id}, and /popular endpoints with resilient HTTP status handling.',
      'Interactive filters by mood, release year, minimum rating, surprise-me picker, and persistent watchlist drawer.',
      'Documented architecture split in MIGRATION_GUIDE.md and MODULE_STRUCTURE.md.',
    ],
    techStack: ['JavaScript (ES6)', 'HTML5', 'CSS3', 'TMDb REST API', 'Fetch API'],
    skillTags: ['TypeScript'],
    architecture: [
      { label: 'Mood UI', sublabel: '6 Emotional States', accent: 'violet' },
      { label: 'ES6 Modules', sublabel: 'Config · State · Logic', accent: 'cyan' },
      { label: 'TMDb API', sublabel: 'Discover · Search', accent: 'emerald' },
      { label: 'Watchlist', sublabel: 'Filter & Save Drawer', accent: 'brass' },
    ],
    liveUrl: 'https://moodflix-rouge.vercel.app',
    githubUrl: 'https://github.com/Pochhay/moodflix',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Backend Developer Intern (HRMIS)',
    org: 'Ministry of Post and Telecommunications (MPTC)',
    period: 'May – July 2026',
    location: 'Phnom Penh, Cambodia',
    badge: '320 hrs · Production',
    summary: 'Sole module owner for the government HRMIS Krobkhan civil-servant cadre and promotion workflow.',
    bullets: [
      'Designed and shipped 13 production REST endpoints in C# / ASP.NET Web API 2 connected to SQL Server stored procedures and MinIO object storage.',
      'Enforced strict ministry-level data isolation, action-level RBAC policies, and atomic promotion transitions linked to scanned documents.',
      'Diagnosed legacy HTTP 500 error-filter bugs and >5 MB upload failures, writing complete frontend API integration docs and DBA scripts.',
    ],
  },
  {
    role: 'Broadcast & IT Support Volunteer',
    org: 'MoINFO Media Center · 20th Francophonie Summit',
    period: 'November 2026',
    location: 'Phnom Penh, Cambodia',
    badge: 'Live Operations',
    summary: 'Kept international press broadcast workflows and LAN connectivity resilient under summit deadlines.',
    bullets: [
      'Maintained Wi-Fi and Ethernet LAN reliability across the Ministry of Information Media Center.',
      'Provided rapid on-site IT troubleshooting for media teams and coordinated live footage broadcasting operations.',
    ],
  },
  {
    role: 'Community Service & Contributions',
    org: 'AMT (អ.ម.ត)',
    period: 'March – July 2024',
    location: 'Cambodia',
    badge: 'Leadership',
    summary: 'Coordinated community outreach programs alongside Global Peace Foundation Cambodia and AMT Arbor’s Day.',
    bullets: [
      'Supported event coordination, team logistics, and clear stakeholder communication across volunteer initiatives.',
    ],
  },
  {
    role: 'Support Personnel Coordinator',
    org: '32nd SEA Games · Cambodia Anti-Doping Agency',
    period: 'May 2023',
    location: 'Phnom Penh, Cambodia',
    badge: 'Compliance',
    summary: 'Managed equipment tracking and athlete support during regional championship operations.',
    bullets: [
      'Upheld strict regulatory compliance, accurate inventory logs, and smooth athlete coordination under live game schedules.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science in Software Development',
  institution: 'American University of Phnom Penh (AUPP)',
  period: '2023 – December 2026',
  gpa: '3.77 / 4.0',
  highlights: [
    '39 indexed courses across Cloud, AI/ML, Cybersecurity, Systems, and Software Engineering.',
    'Aii Language Center — General English Program (Graduated Level 12, 2020).',
    'Chea Sim Samaki High School — High School Diploma (BAC II), Grade B (2022).',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'AWS Academy Graduate — Cloud Architecting',
    issuer: 'Amazon Web Services · Credly Badge',
    course: 'CLD 372 · Cloud Solutions Architect',
    date: 'Nov 2026',
    hours: '60 hrs',
    accent: 'violet',
  },
  {
    title: 'AWS Academy Graduate — Cloud Operations',
    issuer: 'Amazon Web Services · Credly Badge',
    course: 'CLD 371 · Cloud Operations',
    date: 'Apr 2026',
    hours: '40 hrs',
    accent: 'cyan',
  },
  {
    title: 'AWS Academy Graduate — Cloud Foundations',
    issuer: 'Amazon Web Services · Credly Badge',
    course: 'ITM 380 · Cloud Computing',
    date: 'Nov 2024',
    hours: '20 hrs',
    accent: 'emerald',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    domain: 'Languages & Backend',
    accent: 'emerald',
    items: [
      { name: 'Python', evidence: 14, filterKey: 'Python' },
      { name: 'TypeScript / JavaScript', evidence: 17, filterKey: 'TypeScript' },
      { name: 'Node.js & Express', evidence: 8, filterKey: 'Node.js & Express' },
      { name: 'C# & ASP.NET Web API 2', evidence: 1, filterKey: 'C# / ASP.NET' },
      { name: 'SQL (T-SQL / PL/pgSQL)', evidence: 8, filterKey: 'SQL' },
      { name: 'Bash & Shell Scripting', evidence: 5, filterKey: 'Linux & Bash' },
    ],
  },
  {
    domain: 'Frontend & Mobile',
    accent: 'cyan',
    items: [
      { name: 'React 19 & Next.js 15/16', evidence: 8, filterKey: 'React & Next.js' },
      { name: 'React Native & Expo', evidence: 1, filterKey: 'React Native & Expo' },
      { name: 'Tailwind CSS 4', evidence: 3, filterKey: 'React & Next.js' },
      { name: 'Drizzle ORM & Prisma', evidence: 3, filterKey: 'Drizzle ORM' },
      { name: 'Turborepo & TanStack Query', evidence: 2, filterKey: 'Turborepo & Monorepos' },
    ],
  },
  {
    domain: 'AI, Data & Analytics',
    accent: 'violet',
    items: [
      { name: 'XGBoost · LightGBM · SHAP', evidence: 1, filterKey: 'ML & NLP' },
      { name: 'DuckDB & dbt Core', evidence: 1, filterKey: 'Data & BI' },
      { name: 'Optuna & pytest', evidence: 1, filterKey: 'Python' },
      { name: 'Power BI · DAX · KNIME', evidence: 5, filterKey: 'Data & BI' },
      { name: 'scikit-learn · NumPy · NLP', evidence: 7, filterKey: 'ML & NLP' },
      { name: 'LLMs & Agentic Workflows', evidence: 4, filterKey: 'LLMs & AI Agents' },
    ],
  },
  {
    domain: 'Cloud, SaaS & DevOps',
    accent: 'brass',
    items: [
      { name: 'AWS (EC2, VPC, 3× Badges)', evidence: 6, filterKey: 'AWS Cloud' },
      { name: 'Docker & Docker Compose', evidence: 6, filterKey: 'Docker' },
      { name: 'Kubernetes & Minikube', evidence: 3, filterKey: 'Kubernetes' },
      { name: 'Stripe · Resend · Vitest', evidence: 3, filterKey: 'Stripe & Resend' },
      { name: 'PostgreSQL · PostGIS · Supabase', evidence: 9, filterKey: 'PostgreSQL & PostGIS' },
    ],
  },
  {
    domain: 'Security & Systems',
    accent: 'silver',
    items: [
      { name: 'Supabase RLS Hardening', evidence: 3, filterKey: 'RLS Hardening' },
      { name: 'RBAC, JWT & Argon2id', evidence: 6, filterKey: 'RBAC & Security' },
      { name: 'Linux CLI & Log Forensics', evidence: 8, filterKey: 'Linux & Bash' },
      { name: 'Wireshark & OSINT', evidence: 4, filterKey: 'RBAC & Security' },
      { name: 'Git & GitHub', evidence: 21 },
    ],
  },
];
