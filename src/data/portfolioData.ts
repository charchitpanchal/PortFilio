export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  accentFrom: string;
  accentTo: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Charchit Panchal',
  shortName: 'CP',
  title: 'Software Engineer | AI & ML Developer',
  heroIntro:
    'Integrated M.Tech Software Engineering student at VIT Vellore building scalable backend systems, AI-powered security tooling, and intelligent developer workflows.',
  location: 'Indore, India',
  university: 'VIT Vellore',
  degree: 'Integrated M.Tech in Software Engineering',
  duration: 'Jul 2024 – Jul 2029',
  cgpa: '8.8',
  email: 'charchitpanchal1302@gmail.com',
  gmailComposeUrl:
    'https://mail.google.com/mail/?view=cm&fs=1&to=charchitpanchal1302@gmail.com&su=Portfolio%20Inquiry',
  githubUrl: 'https://github.com/charchitpanchal',
  linkedinUrl: 'https://www.linkedin.com/in/charchit-panchal-260262280/',
  resumeUrl: '/Charchit_Panchal_Java_Resume_v3.pdf',
  resumeFileName: 'Charchit_Panchal_Java_Resume_v3.pdf',
  aboutSummary: [
    'I am an Integrated M.Tech Software Engineering student at VIT Vellore (CGPA: 8.8) focused on software engineering, backend architecture, and applied machine learning.',
    'My work spans building resilient REST APIs and monitoring platforms in Python and Java, as well as developing ML-driven static analysis and software supply-chain threat intelligence tools.',
    'I am actively seeking Software Engineering and AI/ML Developer internships where I can contribute to production systems, developer tooling, and data-driven engineering.',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Three.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    skills: ['FastAPI', 'Spring Boot', 'Hibernate / JPA', 'REST APIs', 'JDBC'],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & ML',
    skills: ['Scikit-learn', 'CodeBERT', 'SHAP', 'NetworkX', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    id: 'databases',
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Docker', 'Maven', 'VS Code', 'IntelliJ IDEA', 'Jupyter Notebook'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'api-monitor',
    title: 'API Monitor',
    subtitle: 'AI-Powered API Monitoring & Incident Management',
    description:
      'A full-stack API observability and incident management platform that runs scheduled endpoint health checks, detects latency anomalies with IsolationForest, and generates AI-assisted incident diagnostics.',
    techStack: [
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'APScheduler',
      'Scikit-learn',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
    ],
    features: [
      'Automated background health checks with APScheduler and SQLAlchemy ORM',
      'Latency anomaly detection powered by Scikit-learn IsolationForest',
      'AI-assisted incident root-cause summaries with SSRF & Argon2id security hardening',
      'Interactive observability dashboard built with TanStack Query and Recharts',
    ],
    githubUrl: 'https://github.com/charchitpanchal/api-moniter',
    accentFrom: '#2563EB',
    accentTo: '#4F46E5',
  },
  {
    id: 'ai-dependency',
    title: 'AI Dependency',
    subtitle: 'DependencyGuard AI — Supply-Chain Threat Intelligence',
    description:
      'Time-aware and dependency-contextual machine learning platform for early PyPI software supply-chain risk forecasting, combining topological dependency graphs with Google OSV advisory intelligence.',
    techStack: [
      'Python 3.13',
      'FastAPI',
      'Next.js 14',
      'NetworkX',
      'Scikit-learn',
      'SHAP',
      'Google OSV',
      'Three.js',
    ],
    features: [
      'Real-time cross-referencing against 26,600+ PyPI records in Google OSV',
      'Directed dependency graph modeling (depth, reach, ancestral risk) via NetworkX',
      'Time-aware Random Forest forecasting across 180-day chronological snapshots',
      'Transparent SHAP & Gini feature-contribution explainability with 3D graph UI',
    ],
    githubUrl: 'https://github.com/charchitpanchal/ai-dependency-analysis',
    accentFrom: '#7C3AED',
    accentTo: '#2563EB',
  },
  {
    id: 'defect-prediction',
    title: 'Defect Prediction',
    subtitle: 'Java Defect & Vulnerability Prediction System',
    description:
      'Hybrid Java source-code security and defect analysis web platform combining deterministic static analysis rules with CodeBERT deep learning inference to flag CWE vulnerabilities in real time.',
    techStack: [
      'Python',
      'FastAPI',
      'CodeBERT',
      'Static Analysis',
      'Java',
      'JavaScript',
      'HTML5',
      'CSS3',
    ],
    features: [
      'Dual-pipeline analysis combining static rules and CodeBERT ML classification',
      'CWE vulnerability prediction with confidence scoring via POST /analyze',
      'Automated checks for null-safety, SQL injection patterns, and code quality',
      'Real-time web interface displaying severity-ranked diagnostics',
    ],
    githubUrl: 'https://github.com/charchitpanchal/DefectPrediction',
    accentFrom: '#0284C7',
    accentTo: '#7C3AED',
  },
];
