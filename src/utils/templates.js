export const APP_VERSION = 'v1.3.0';

export const PATCH_NOTES = [
  {
    version: 'v1.3.0',
    date: 'December 23, 2026',
    tag: 'Latest',
    title: 'Light Mode & Major Studio UI Overhaul',
    changes: [
      'Added a persistent Light / Dark Mode toggle in the top header with full theme support across all panels and modals.',
      'Redesigned the workspace with a subtle adaptive dot-grid backdrop, ambient lighting, and sharper elevation shadows.',
      'Upgraded PreviewPanel with a crisp document window header (README.md / case-study.md) and improved GitHub-style prose contrast.',
      'Refined form cards, inputs, focus rings, scrollbars, and drag-and-drop image cards for both light and dark themes.',
    ],
  },
  {
    version: 'v1.2.0',
    date: 'December 23, 2026',
    tag: 'Update',
    title: 'Upgraded Showcase Example, Patch Notes & Footer',
    changes: [
      'Upgraded the Koviy example data with full production-grade architecture details for portfolio showcase.',
      'Added a dedicated Patch Notes modal accessible from the top header and bottom version footer.',
      'Added a subtle app version footer at the bottom of the workspace.',
    ],
  },
  {
    version: 'v1.1.0',
    date: 'December 23, 2026',
    tag: 'Feature',
    title: 'Inline Images & Section 02 Drag-and-Drop',
    changes: [
      'Added a + button in the top-right corner of Section 02 to insert photos via local upload or image URL.',
      'Supported drag-and-drop and up/down controls to place images directly above any story field.',
      'Kept raw Markdown clean by referencing ./assets/filename for locally uploaded screenshots.',
    ],
  },
  {
    version: 'v1.0.0',
    date: 'December 23, 2026',
    tag: 'Release',
    title: 'Initial Launch of README Studio',
    changes: [
      'Launched 100% client-side split-screen editor with live GitHub-style README.md preview.',
      'Added Raw .md and LinkedIn/Portfolio Case Study output tabs with one-click Copy and Download.',
      'Included localStorage auto-save, tech stack tag suggestions, and mobile Edit/Preview switcher.',
    ],
  },
];

export const TECH_SUGGESTIONS = [
  'React',
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'React Native',
  'Expo',
  'Node.js',
  'Express',
  'Laravel',
  'PostgreSQL',
  'MySQL',
  'SQLite',
  'Docker',
  'Vercel',
  'Railway',
];

export const STORY_SLOTS = [
  { key: 'problem', label: 'The Problem' },
  { key: 'solution', label: 'The Solution' },
  { key: 'features', label: 'Key Features' },
  { key: 'keyChallenge', label: 'Hardest Bug / Technical Challenge' },
  { key: 'afterStory', label: 'Bottom of Section 02' },
];

export const EMPTY_DATA = {
  projectName: '',
  tagline: '',
  status: 'Live',
  license: 'MIT',
  authorName: '',
  githubUrl: '',
  demoUrl: '',
  screenshotUrl: '',
  images: [],
  problem: '',
  solution: '',
  keyChallenge: '',
  techStack: [],
  features: '',
  gettingStarted: '',
};

export const EXAMPLE_DATA = {
  projectName: 'Koviy',
  tagline:
    'A free, open-source, local-first personal finance & asset tracker for Android — track cash, bank, savings, investments, and debts in one unified ledger.',
  status: 'Open Source',
  license: 'MIT',
  authorName: 'Your Name',
  githubUrl: 'https://github.com/yourusername/koviy',
  demoUrl: 'https://github.com/yourusername/koviy/releases',
  screenshotUrl: '',
  images: [],
  problem:
    'Most personal finance apps distort real spending by counting savings transfers and loans as expenses, and force users to sign up and stay online just to log daily transactions. Meanwhile, investment tracking often locks basic portfolio visibility behind paid real-time market APIs.',
  solution:
    'I engineered Koviy around a unified 5-account ledger (Cash, Bank/E-Wallet, Digital & Physical Savings, Investments with manual market valuation adjustments, and Debts/Receivables) backed by a local-first SQLite engine. Users can start tracking offline immediately in Guest Mode, then optionally sign in with Google OAuth 2.0 for a clean one-time batch migration to cloud storage.',
  keyChallenge:
    'Preventing primary key collisions, balance drift, and floating-point rounding errors across offline-to-cloud migration and transaction edits. I solved this using client-generated UUID v4 identifiers, a Storage Adapter Pattern (FinanceRepository switching between LocalSQLiteAdapter and CloudAPIAdapter), atomic ACID transactions with an automatic edit/delete reversal pattern, negative balance guards, anti-IDOR ownership filters on the API, and strict DECIMAL(15,2) currency precision.',
  techStack: [
    'React Native',
    'Expo',
    'TypeScript',
    'SQLite',
    'Laravel',
    'PostgreSQL',
    'Railway',
  ],
  features: `Unified 5-account ledger: CASH, BANK, SAVINGS (digital/physical), INVESTMENT, and DEBT_RECEIVABLE
Local-first offline persistence via Expo SQLite with zero-friction Guest Mode
Optional Google OAuth 2.0 sign-in with one-time batch migration to cloud database
Clean Storage Adapter Pattern (LocalSQLiteAdapter & CloudAPIAdapter behind FinanceRepository)
ACID-compliant balance integrity with automatic reversal logic on edit and delete
Negative balance guard and strict anti-IDOR API checks (WHERE user_id = :auth_user_id)
Single-currency accuracy using DECIMAL(15,2) with configurable primary currency (IDR, USD, GBP, EUR)
Manual investment valuation updates (INVEST_ADJUSTMENT) with zero paid market API dependencies`,
  gettingStarted: `git clone https://github.com/yourusername/koviy.git
cd koviy/mobile
npm install
npx expo start`,
};

export function generateReadme(data) {
  const name = data.projectName.trim() || 'Project Name';
  const tagline =
    data.tagline.trim() || 'A short one-sentence description of what your project does.';
  const badges = [];

  if (data.status) {
    const statusEncoded = encodeURIComponent(data.status);
    const color =
      data.status === 'Live' ? 'brightgreen' : data.status === 'WIP' ? 'yellow' : 'blue';
    badges.push(`![Status](https://img.shields.io/badge/status-${statusEncoded}-${color})`);
  }

  if (data.license && data.license !== 'None') {
    const licEncoded = encodeURIComponent(data.license);
    badges.push(`![License](https://img.shields.io/badge/license-${licEncoded}-lightgrey)`);
  }

  const images = data.images || [];
  const pushImagesAt = (parts, slotKey) => {
    for (const img of images) {
      if (img.position === slotKey) {
        parts.push(`![${img.alt || 'Screenshot'}](${img.url})`);
      }
    }
  };

  let headerMd = `# ${name}\n\n`;
  if (badges.length > 0) headerMd += `${badges.join(' ')}\n\n`;
  headerMd += `${tagline}\n\n`;

  if (data.demoUrl || data.githubUrl) {
    const links = [];
    if (data.demoUrl) links.push(`[Live Demo / Download](${data.demoUrl})`);
    if (data.githubUrl) links.push(`[Source Code](${data.githubUrl})`);
    headerMd += `${links.join(' • ')}\n\n`;
  }

  if (data.screenshotUrl?.trim()) {
    headerMd += `![${name} Preview](${data.screenshotUrl.trim()})\n\n`;
  }

  headerMd += `---`;

  const parts = [headerMd];

  pushImagesAt(parts, 'problem');
  if (data.problem?.trim()) {
    parts.push(`## Why I Built This (The Problem)\n\n${data.problem.trim()}`);
  }

  pushImagesAt(parts, 'solution');
  if (data.solution?.trim()) {
    parts.push(`## The Solution\n\n${data.solution.trim()}`);
  }

  pushImagesAt(parts, 'features');
  const featureLines = (data.features || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `- ${line.replace(/^[-*]\s*/, '')}`)
    .join('\n');
  if (featureLines) {
    parts.push(`## Key Features\n\n${featureLines}`);
  }

  pushImagesAt(parts, 'keyChallenge');
  if (data.keyChallenge?.trim()) {
    parts.push(`## Key Technical Challenge\n\n${data.keyChallenge.trim()}`);
  }

  pushImagesAt(parts, 'afterStory');

  const techBadges = (data.techStack || []).map((tech) => `\`${tech}\``).join(' · ');
  if (techBadges) {
    parts.push(`## Tech Stack\n\n${techBadges}`);
  }

  if (data.gettingStarted?.trim()) {
    parts.push(`## Getting Started\n\n\`\`\`bash\n${data.gettingStarted.trim()}\n\`\`\``);
  }

  if (data.license && data.license !== 'None') {
    let licMd = `## License\n\nThis project is licensed under the **${data.license} License**`;
    if (data.authorName?.trim()) {
      licMd += ` — Copyright (c) ${new Date().getFullYear()} ${data.authorName.trim()}`;
    }
    licMd += `.`;
    parts.push(licMd);
  }

  return parts.join('\n\n').trim();
}

export function generateCaseStudy(data) {
  const name = data.projectName.trim() || 'my latest project';
  const tagline =
    data.tagline.trim() || 'solving a real-world problem with clean architecture.';
  const stack = data.techStack.length > 0 ? data.techStack.join(', ') : 'modern web technologies';

  let text = `I just shipped **${name}** — ${tagline}\n\n`;

  if (data.problem.trim()) {
    text += `**The Problem:**\n${data.problem.trim()}\n\n`;
  }

  if (data.solution.trim()) {
    text += `**What I Built:**\n${data.solution.trim()}\n\n`;
  }

  if (data.keyChallenge.trim()) {
    text += `**Hardest Bug / Technical Challenge:**\n${data.keyChallenge.trim()}\n\n`;
  }

  text += `**Tech Stack:** ${stack}\n\n`;

  if (data.demoUrl.trim()) text += `Live / Release: ${data.demoUrl.trim()}\n`;
  if (data.githubUrl.trim()) text += `GitHub: ${data.githubUrl.trim()}\n`;

  return text.trim();
}