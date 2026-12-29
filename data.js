// Edit your content here. Items with an empty url show as plain text.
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
   {name:'HackerOne profile', note:'', url:'https://hackerone.com/dedman004', hideIfNoUrl:true},
   {name:'Hack The Box profile', note:'', url:'https://profile.hackthebox.com/profile/019c662a-a0d1-73cb-962c-d9683407021f', hideIfNoUrl:true},
   {name:'LeetCode profile', note:'', url:'https://leetcode.com/u/0Manav0/', hideIfNoUrl:true} ]},
 { key:'blue', title:'Contacts', sub:'Get in touch', label:[583,306,118,72], box:[512,240,268,327], items:[
   {name:'Email', note:'dedakiyamanav6@gmail.com', url:'mailto:dedakiyamanav6@gmail.com'},
   {name:'LinkedIn', note:'linkedin.com/in/manav-dedakiya', url:'https://linkedin.com/in/manav-dedakiya/'},
   {name:'GitHub', note:'github.com/Bot-Manav', url:'https://github.com/Bot-Manav'} ]}
];

const GITHUB="https://github.com/Bot-Manav";
const PROJECTS=[
 {
  "name": "AI Threat Detect",
  "shot": "shots/ai-threat-detect.webp",
  "caption": "Local run with the built-in sample attacks",
  "repo": "https://github.com/Bot-Manav/AI-threat-detect",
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
  "shot": "shots/knock-knock.webp",
  "caption": "Scan screen, local build",
  "repo": "https://github.com/Bot-Manav/Knock-Knock",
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
  "repo": "https://github.com/Bot-Manav/Web-Vulnerability_scanner",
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
  "repo": "https://github.com/Bot-Manav/DKS",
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
  "repo": "https://github.com/Bot-Manav/Pay-Safe",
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
  "repo": "https://github.com/Bot-Manav/OSINT-monitor",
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
  "repo": "https://github.com/Bot-Manav/Anime-world",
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
  "repo": "https://github.com/Bot-Manav/Disc-cleaner",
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
  "repo": "https://github.com/Bot-Manav/MediaGuard3",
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
  "repo": "https://github.com/Bot-Manav/Smarthome-Website",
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
  "repo": "https://github.com/Bot-Manav/Stock-predictor",
  "tag": "Learning project · Not financial advice",
  "about": "Streamlit dashboard with technical indicators, a small LSTM forecast and headline sentiment.",
  "points": [
   "RSI, MACD and EMA indicators",
   "LSTM trained on the fly; no accuracy validation"
  ],
  "stack": "Python, Streamlit, TensorFlow, Plotly"
 }
];
const RESUME=""; // e.g. "resume.pdf" once you add the file
