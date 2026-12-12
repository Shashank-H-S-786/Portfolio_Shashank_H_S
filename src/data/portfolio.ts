// ─── Filter categories ────────────────────────────────────────────────────────

export type FilterCategory = 'Full-Stack' | 'Blockchain' | 'AI / Data Science';
export type FilterOption = 'All' | FilterCategory;

export const filterTabs: FilterOption[] = [
  'All',
  'Full-Stack',
  'Blockchain',
  'AI / Data Science',
];

// ─── Profile ──────────────────────────────────────────────────────────────────

export interface ProfileData {
  fullName: string;
  initials: string;
  role: string;
  statement: string;
  avatarPath: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const profileData: ProfileData = {
  fullName: 'SHASHANK H S',
  initials: 'SH',
  role: 'Software Developer & Analyst | AI & ML Enthusiast',
  statement:
    'Computer Science (AI & ML) student with hands-on experience in full-stack development, machine learning and blockchain. Completed a research internship focused on tamper-proof content verification using Solidity, SHA-256 and IPFS. Skilled in Python, Java, JavaScript and SQL, with projects spanning REST APIs, role-based access control and explainable ML. Seeking a software engineering role to build secure, reliable and data-driven solutions.',
  avatarPath: '/profile.jpg',
  resumeUrl: '/Shashank_H_S_Resume.pdf',
  githubUrl: 'https://github.com/Shashank-H-S-786',
  linkedinUrl: 'https://www.linkedin.com/in/shashank-h-s-691505298/',
};

// ─── About / Experience ───────────────────────────────────────────────────────

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  projectTitle: string;
  highlights: string[];
}

export const educationData: EducationItem = {
  institution: 'PES University',
  location: 'Bengaluru, Karnataka',
  degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
  period: '2023–2027',
};

export const technicalFocus =
  'To begin my career as a software engineer, strengthening my skills in backend systems and cloud technologies while contributing to secure and reliable products. In the long term, I aim to grow into an engineer who can design scalable solutions that bring together software, data and security to solve real-world problems.';

export const experienceData: ExperienceItem[] = [
  {
    role: 'Research Intern',
    organization:
      'PESU Center for Information Security, Forensics, and Cyber Resilience (C-ISFCR), PES University',
    period: 'Jun – Jul 2026',
    projectTitle: 'Smart Content Provenance and Authentication',
    highlights: [
      'Built a blockchain-based content verification prototype to address the problem of digital content being silently altered or misattributed, giving users a way to check whether a file matches its originally registered version.',
      'Developed Solidity smart contracts to register SHA-256 content fingerprints on-chain, creating a timestamped, tamper-evident record where any change to a file produces a hash mismatch.',
      'Integrated IPFS for decentralized metadata storage, keeping larger data off-chain while avoiding reliance on a single central server.',
    ],
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'JavaScript', 'SQL', 'Solidity'],
  },
  {
    category: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js'],
  },
  {
    category: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MySQL', 'MongoDB'],
  },
  {
    category: 'Tools & Web3',
    items: ['Git', 'GitHub', 'VS Code', 'Hoppscotch', 'Hardhat', 'MetaMask'],
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  categories: FilterCategory[];
  categoryLabel: string;
  description: string;
  stack: string[];
  repoUrl?: string; // undefined → "Repository not public" state; never link to "#"
}

export const projectsData: ProjectItem[] = [
  {
    id: 'ai-content-disclosure',
    number: '01',
    title: 'AI Content Disclosure System',
    categories: ['Blockchain', 'Full-Stack'],
    categoryLabel: 'Blockchain · Full-Stack',
    description:
      'A blockchain-based system for tamper-proof AI content disclosure. Stores SHA-256 content hashes and metadata in a Solidity smart contract, with a React interface that connects to MetaMask to submit and verify disclosures, and IPFS (Pinata) for metadata backup.',
    stack: ['Solidity', 'Hardhat', 'React', 'Node.js', 'Express.js', 'ethers.js', 'IPFS'],
    // TODO: Confirm this is the correct repo slug
    repoUrl: 'https://github.com/Shashank-H-S-786/AI-Disclosure-System',
  },
  {
    id: 'logipro',
    number: '02',
    title: 'LogiPro: Marine Logistics Management System',
    categories: ['Full-Stack'],
    categoryLabel: 'Full-Stack',
    description:
      'A logistics platform for vessel operations, cargo tracking and supply chain workflows, with role-based access control and a normalized MySQL schema.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'],
    repoUrl:
      'https://github.com/Shashank-H-S-786/LogiPro---Marine-Logistics-Management-System-',
  },
  {
    id: 'air-pollution-alzheimers',
    number: '03',
    title: "Air Pollution & Alzheimer's Risk Prediction",
    categories: ['AI / Data Science'],
    categoryLabel: 'AI / Data Science',
    description:
      "A research project that builds an air pollution exposure index and an XGBoost classifier to test whether country-level pollution data improves Alzheimer's risk prediction, using 74,283 patient records from 20 countries. Validation holds out entire countries to limit data leakage.",
    stack: ['Python', 'Scikit-Learn', 'XGBoost', 'Optuna', 'SHAP'],
    // repoUrl intentionally omitted — renders "Repository not public" state
  },
  {
    id: 'cryptex',
    number: '04',
    title: 'Cryptex: Cryptocurrency Market and Wallet Simulator',
    categories: ['Full-Stack'],
    categoryLabel: 'Full-Stack',
    description:
      'A web app that shows live cryptocurrency prices and charts from CoinGecko and lets users try buying with a simulated wallet stored in the browser. Includes MongoDB-backed signup and sign-in endpoints.',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'bcrypt',
      'CoinGecko API',
    ],
    repoUrl: 'https://github.com/Shashank-H-S-786/Cryptex',
  },
  {
    id: 'data-minds',
    number: '05',
    title: 'Data Minds: Causal Analysis of Post-9/11 Airport Security Mandates',
    categories: ['AI / Data Science'],
    categoryLabel: 'AI / Data Science · Team Project',
    description:
      'A team study of how post-9/11 airport security mandates affected multiple outcomes, using the Global Terrorism Database. I worked on validation and visuals, including parallel-trends checks and analytical charts.',
    stack: ['Python', 'Pandas', 'NumPy', 'Statsmodels', 'Matplotlib', 'Seaborn'],
    repoUrl: 'https://github.com/Kanishk-Raghavendra/data-minds-causal-analysis',
  },
];

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface ContactInfo {
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export const contactInfo: ContactInfo = {
  location: 'Bengaluru, Karnataka, India',
  phone: '+91-8088685694',
  phoneHref: 'tel:+918088685694',
  email: 'hsshashank786@gmail.com',
  githubUrl: 'https://github.com/Shashank-H-S-786',
  linkedinUrl: 'https://www.linkedin.com/in/shashank-h-s-691505298/',
};
