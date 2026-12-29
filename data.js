// Edit your content here. Items with an empty url show as plain text.
const SITE = {
  name: 'Manav Dedakiya',
  title: 'Manav | Case Files',
  description: 'Interactive noir-archive portfolio of Manav Dedakiya — 3rd-year Computer Engineering student at DDU building security tools, research prototypes, and full-stack apps.',
  role: '3rd-year Computer Engineering student, Dharmsinh Desai University (graduating 2028)',
  focus: 'Security engineering and full-stack development',
  availability: 'Open to security & full-stack roles and internships',
  email: 'dedakiyamanav6@gmail.com',
  github: 'https://github.com/Bot-Manav',
  linkedin: 'https://linkedin.com/in/manav-dedakiya/',
  ogImage: 'shots/og-card.png'
};

const FILES = [
 { key:'red', title:'Case Files', sub:'Projects', label:[566,262,150,91], box:[480,180,320,396], projects:true, items:[]},
 { key:'green', title:'Credentials', sub:'Certificates and hackathons', label:[576,242,132,74], box:[505,173,275,327], items:[
   {name:'Cisco Ethical Hacker', note:'Verify on Credly', url:'https://www.credly.com/badges/2a43c8af-900a-4c37-8ca6-08364ee044a6/public_url', stamp:true},
   {name:'Cisco Introduction to Cybersecurity', note:'Verify on Credly', url:'https://www.credly.com/badges/f834922f-405a-4d79-b214-b6da86e29a5c/public_url', stamp:true},
   {name:'Cisco CCNA: Introduction to Networks', note:'Verify on Credly', url:'https://www.credly.com/badges/b20547a1-406d-43fa-b321-e843660bd7cb/public_url', stamp:true},
   {name:'AWS Academy Cloud Foundations', note:'Verify on Credly', url:'https://www.credly.com/go/e9pYTdbi', stamp:true},
   {name:'DUHacks 5.0', note:'Hackathon participation', url:''},
   {name:'IntelliHack (Team Falcon)', note:'Hackathon participation', url:''},
   {name:'GitHub DevDays', note:'Hackathon participation', url:''} ]},
 { key:'yellow', title:'Field Record', sub:'Security work', label:[582,214,121,73], box:[508,142,272,331], items:[
   {name:'Bug bounty', note:'Public HackerOne programs. Method: source review with CodeQL, local verification, clear reporting.', url:''},
   {name:'HackerOne profile', note:'Dedman004 on HackerOne', url:'https://hackerone.com/dedman004', hideIfNoUrl:true},
   {name:'Hack The Box profile', note:'Hands-on labs and machines', url:'https://profile.hackthebox.com/profile/019c662a-a0d1-73cb-962c-d9683407021f', hideIfNoUrl:true},
   {name:'LeetCode profile', note:'Problem solving and algorithms', url:'https://leetcode.com/u/0Manav0/', hideIfNoUrl:true} ]},
 { key:'blue', title:'Contacts', sub:'Get in touch', label:[583,306,118,72], box:[512,240,268,327], items:[
   {name:'Email', note:'dedakiyamanav6@gmail.com', url:'mailto:dedakiyamanav6@gmail.com', copyValue:'dedakiyamanav6@gmail.com'},
   {name:'LinkedIn', note:'linkedin.com/in/manav-dedakiya', url:'https://linkedin.com/in/manav-dedakiya/'},
   {name:'GitHub', note:'github.com/Bot-Manav', url:'https://github.com/Bot-Manav'} ]}
];

const GITHUB = SITE.github;

const PROJECT_CATEGORIES = ['All', 'Security', 'Full-Stack', 'Prototype'];

const PROJECTS = [
 {
  "name": "AI Threat Detect",
  "category": "Security",
  "skills": ["Security", "ML & Data", "Backend & API"],
  "shot": "shots/ai-threat-detect.webp",
  "caption": "Local run with the built-in sample attacks",
  "repo": "https://github.com/Bot-Manav/AI-threat-detect",
  "demo": "",
  "video": "",
  "tag": "Featured · Team: Garach Viraj, Vaghasiya Jil, Dedakiya Manav",
  "about": "Passive web-traffic monitoring and NSL-KDD network-flow classification in a SOC dashboard. A local prototype, not a WAF replacement.",
  "points": [
   "Receives copies of HTTP requests, so it never sits in the request path",
   "Signature rules mapped to OWASP and MITRE ATT&CK, with a secondary ML layer",
   "XGBoost, LightGBM and Random Forest ensemble with TreeSHAP explanations",
   "62 passing security and unit tests; 28 model-dependent tests skipped without model bundles"
  ],
  "stack": "Python, Flask, scikit-learn, XGBoost, LightGBM, SQLite"
 },
 {
  "name": "Knock-Knock",
  "category": "Security",
  "skills": ["Security", "Backend & API", "Frontend & Tools"],
  "shot": "shots/knock-knock.webp",
  "caption": "Scan screen, local build",
  "repo": "https://github.com/Bot-Manav/Knock-Knock",
  "demo": "",
  "video": "",
  "tag": "Featured · Team Falcons: Dedakiya Manavkumar and garachviraj",
  "about": "Privacy leak scanner that compares a site's privacy policy with the third-party requests it actually makes.",
  "points": [
   "Loads the page in headless Chromium and records outbound requests",
   "Flags trackers and mismatches with the published policy",
   "SSRF protection on DNS, IP and redirects",
   "69 passing security tests"
  ],
  "stack": "FastAPI, Playwright, BeautifulSoup, React"
 },
 {
  "name": "Web Vulnerability Scanner",
  "category": "Security",
  "skills": ["Security", "Backend & API"],
  "repo": "https://github.com/Bot-Manav/Web-Vulnerability_scanner",
  "demo": "",
  "video": "",
  "tag": "Featured · For authorized testing only",
  "about": "Educational command-line scanner that runs probes and configuration checks, then writes an HTML report.",
  "points": [
   "Checks 14 SQL error signatures and 38 sensitive paths",
   "10 JavaScript secret patterns and 14 subdomain takeover services",
   "Separates automated matches from hints that need manual verification",
   "CSP-hardened HTML reports"
  ],
  "stack": "Python"
 },
 {
  "name": "DKS",
  "category": "Security",
  "skills": ["Security"],
  "repo": "https://github.com/Bot-Manav/DKS",
  "demo": "",
  "video": "",
  "tag": "Featured · Research prototype, not for real data",
  "about": "Dynamic Key-State Encryption: an experimental key-state chain between HKDF-SHA256 and ChaCha20-Poly1305.",
  "points": [
   "Checked against Wycheproof test vectors",
   "50,000 differential fuzz runs and 1,512,288 Atheris fuzz runs",
   "Benchmarks show the custom chain is 17x to 254x slower than plain HKDF",
   "Not reviewed by a cryptographer"
  ],
  "stack": "Python, HKDF, ChaCha20-Poly1305"
 },
 {
  "name": "Pay-Safe",
  "category": "Full-Stack",
  "skills": ["Backend & API", "Frontend & Tools", "Security"],
  "repo": "https://github.com/Bot-Manav/Pay-Safe",
  "demo": "",
  "video": "",
  "tag": "Payments",
  "about": "Full-stack, microservices-based payment platform with a separate simulated banking service.",
  "points": [
   "Spring Boot API with Spring Security",
   "React dashboard and payment portal",
   "Docker Compose for local development"
  ],
  "stack": "Java, Spring Boot, React, Vite, Tailwind CSS, PostgreSQL"
 },
 {
  "name": "OSINT Monitor",
  "category": "Security",
  "skills": ["Security", "Backend & API", "Frontend & Tools"],
  "repo": "https://github.com/Bot-Manav/OSINT-monitor",
  "demo": "",
  "video": "",
  "tag": "Prototype",
  "about": "Local monitor for public mentions of an organisation across GitHub and security news feeds.",
  "points": [
   "Runs collectors concurrently and streams results over WebSocket",
   "Masks email addresses it finds",
   "Heuristic risk score with a live dashboard"
  ],
  "stack": "FastAPI, SQLModel, SQLite, Chart.js"
 },
 {
  "name": "Anime World",
  "category": "Full-Stack",
  "skills": ["Backend & API", "Frontend & Tools"],
  "repo": "https://github.com/Bot-Manav/Anime-world",
  "demo": "",
  "video": "",
  "tag": "Demo · Episodes are placeholder videos",
  "about": "Anime catalog and watch-progress app with mood-reactive visuals.",
  "points": [
   "24 series across 5 categories with live search",
   "Scroll-scrubbed frame backgrounds with three mood states",
   "Accounts and saved watch progress"
  ],
  "stack": "PHP, PostgreSQL, Docker, vanilla JavaScript"
 },
 {
  "name": "Disc Cleaner",
  "category": "Prototype",
  "skills": ["Frontend & Tools"],
  "repo": "https://github.com/Bot-Manav/Disc-cleaner",
  "demo": "",
  "video": "",
  "tag": "Windows utility",
  "about": "Desktop app that analyses disk usage and cleans cache folders safely.",
  "points": [
   "Largest-file and file-type breakdowns with charts",
   "Moves cache contents to the Recycle Bin instead of deleting",
   "Path-safety guardrails; no network code"
  ],
  "stack": "Python, CustomTkinter, Matplotlib"
 },
 {
  "name": "MediaGuard3",
  "category": "Prototype",
  "skills": ["ML & Data", "Security"],
  "repo": "https://github.com/Bot-Manav/MediaGuard3",
  "demo": "",
  "video": "",
  "tag": "Hackathon MVP · Not deployed",
  "about": "Streamlit prototype that scores images and text for manipulation and misinformation.",
  "points": [
   "Local scikit-learn models with optional Azure Content Safety",
   "File and perceptual hashing for re-upload checks",
   "Blockchain and face-hash layers are mock placeholders"
  ],
  "stack": "Python, Streamlit, scikit-learn, Azure"
 },
 {
  "name": "Smart Home Connect",
  "category": "Full-Stack",
  "skills": ["Backend & API", "Frontend & Tools", "Security"],
  "repo": "https://github.com/Bot-Manav/Smarthome-Website",
  "demo": "",
  "video": "",
  "tag": "Learning project",
  "about": "Dashboard for simulated smart appliances, one account per user.",
  "points": [
   "Registration, login and CSRF-protected device actions",
   "Prepared statements and hashed passwords"
  ],
  "stack": "PHP, MySQL, JavaScript"
 },
 {
  "name": "Stock Predictor",
  "category": "Prototype",
  "skills": ["ML & Data"],
  "repo": "https://github.com/Bot-Manav/Stock-predictor",
  "demo": "",
  "video": "",
  "tag": "Learning project · Not financial advice",
  "about": "Streamlit dashboard with technical indicators, a small LSTM forecast and headline sentiment.",
  "points": [
   "RSI, MACD and EMA indicators",
   "LSTM trained on the fly; no accuracy validation"
  ],
  "stack": "Python, Streamlit, TensorFlow, Plotly"
 }
];

const DOSSIER = {
  code: 'SUBJECT FILE // 00',
  headline: 'Manav Dedakiya',
  summary: '3rd-year Computer Engineering student at Dharmsinh Desai University (class of 2028) focused on practical security engineering, defensive tooling, and full-stack web systems. I care about shipping prototypes with honest boundaries, automated verification, and clear documentation.',
  education: 'B.Tech in Computer Engineering — Dharmsinh Desai University (Class of 2028)',
  availability: SITE.availability,
  focus: [
    'Application security testing & source review with CodeQL',
    'Passive detection pipelines, privacy auditing & SSRF defense',
    'Full-stack APIs with FastAPI, Spring Boot, React & PostgreSQL',
    'Clear security reporting on public HackerOne programs'
  ],
  skills: [
    { group: 'Security', items: ['CodeQL', 'OWASP / MITRE ATT&CK', 'SSRF Defense', 'CSP Hardening', 'HKDF / ChaCha20-Poly1305', 'Wycheproof & Atheris'] },
    { group: 'Backend & API', items: ['Python', 'FastAPI', 'Flask', 'Java', 'Spring Boot', 'PHP', 'PostgreSQL', 'SQLite', 'MySQL'] },
    { group: 'ML & Data', items: ['scikit-learn', 'XGBoost', 'LightGBM', 'TreeSHAP', 'TensorFlow', 'Plotly', 'Matplotlib'] },
    { group: 'Frontend & Tools', items: ['React', 'Vite', 'Tailwind CSS', 'vanilla JavaScript', 'Playwright', 'Docker', 'AWS Foundations'] }
  ]
};

const LAB_NOTES = [
  {
    id: 'note-dks',
    title: 'Benchmarking & fuzzing a custom key-state chain (DKS)',
    tag: 'Crypto prototype · Empirical limits',
    summary: 'Validated Dynamic Key-State Encryption against Wycheproof test vectors, 50,000 differential fuzz runs, and 1,512,288 Atheris fuzz runs. Benchmarks showed the custom chain runs 17x to 254x slower than plain HKDF—documented openly as a research prototype not meant for production data.',
    url: 'https://github.com/Bot-Manav/DKS'
  },
  {
    id: 'note-knock',
    title: 'Hardening a headless-browser scanner against SSRF (Knock-Knock)',
    tag: 'AppSec · Defense in depth',
    summary: 'Scanning arbitrary websites with Playwright introduces SSRF risk. Knock-Knock enforces validation across DNS resolution, IP checks, and HTTP redirects, verified by 69 passing security tests.',
    url: 'https://github.com/Bot-Manav/Knock-Knock'
  },
  {
    id: 'note-threat',
    title: 'Keeping ML out of the hot request path (AI Threat Detect)',
    tag: 'Detection · SOC prototype',
    summary: 'Processes copied HTTP requests passively so latency never hits production traffic. Pairs deterministic OWASP / MITRE ATT&CK signatures with an XGBoost, LightGBM, and Random Forest ensemble explained via TreeSHAP (62 passing security and unit tests).',
    url: 'https://github.com/Bot-Manav/AI-threat-detect'
  }
];

const EVIDENCE_GROUPS = [
  { id: 'Security', label: 'Security & AppSec', x: 110, y: 80 },
  { id: 'Backend & API', label: 'Backend & APIs', x: 110, y: 185 },
  { id: 'ML & Data', label: 'ML & Analytics', x: 110, y: 290 },
  { id: 'Frontend & Tools', label: 'Frontend & Tooling', x: 110, y: 395 }
];

// Used by the 3D archive room (explore.html)
const CLUES = [
  ['Holds a Cisco Ethical Hacker badge.', -3, 2.6],
  ['Takes part in public HackerOne programs.', 3.2, 3],
  ['Knock-Knock checks privacy policies against real requests.', 1.6, -2.6],
  ['DKS was fuzzed 1.5 million times with Atheris.', -3.3, -2],
  ['Studying Computer Engineering at DDU, class of 2028.', 0.6, 0.4]
];

// Add "resume.pdf" to the folder and set RESUME = "resume.pdf" to enable direct downloads.
const RESUME = "";
