export const PROFILE = {
  "name": "Harshil Modh",
  "roles": [
    "Software Engineer",
    "Full Stack & AI"
  ],
  "resume": "/Harshil-Modh-Resume.pdf",
  "socials": {
    "github": "https://github.com/HarshilModh",
    "linkedin": "https://www.linkedin.com/in/harshil-modh",
    "email": "harshilmodh77@gmail.com",
    "location": "Jersey City, NJ"
  }
};

export const ABOUT = {
  heading: 'A LITTLE\nABOUT ME.',
  statement: 'I’m a software engineer in Jersey City, NJ who likes the whole path, from the first interface a person touches to the last query that answers them.',
  paragraphs: [
    'Most days that means React or Next.js on the front, Node, Express or FastAPI behind it, and Postgres, MongoDB and Redis underneath. Lately a lot of it is AI work: retrieval pipelines, agents with real guardrails, and keeping the parts that have to be predictable in ordinary, testable code.',
    'I have also taught. As a software engineering TA at Stevens I read a lot of other people’s code every week, which is the fastest way I know to get better at writing my own, and a good excuse to build tools that take the repetitive parts away.',
  ],
  stats: [
    { value: 100, suffix: '+', label: 'students and TAs supported in code reviews' },
    { value: 2, suffix: 'K+', label: 'npm downloads of my open-source CLI' },
    { value: 3.86, decimals: 2, suffix: ' / 4.00', label: 'GPA on the M.S.' },
  ],
};

// Download figures are from the npm registry API, read on 2026-11-09.
export const OPEN_SOURCE = {
  name: 'canvas-grade-manager',
  url: 'https://www.npmjs.com/package/canvas-grade-manager',
  install: 'npm install canvas-grade-manager',
  asOf: 'Nov 2026',
  summary: 'Canvas docks points from a student who submits one second late, even though our course gives a five-minute grace period. Someone had to undo each penalty by hand in SpeedGrader, every lab. I wrote a CLI that does it in one pass, then kept adding the other chores.',
  adoption: 'Six other teaching assistants picked it up across two semesters of CS 546.',
  stats: [
    { value: '2,080', label: 'total downloads' },
    { value: '1,386', label: 'downloads in launch week' },
    { value: '13', label: 'releases published' },
    { value: 'v2.0', label: 'current version' },
  ],
  features: [
    { title: 'Grace-period fix', body: 'Finds submissions within five minutes of the deadline and removes the late penalty in bulk, after showing who is affected and asking to confirm.' },
    { title: 'Submission download', body: 'Pulls every student’s files for an assignment into a local folder, sorted by name.' },
    { title: 'Status report', body: 'Graded count, average score, and late count for any assignment.' },
    { title: 'Grading history', body: 'Progress across all labs in one table, so it is clear what still needs grading.' },
  ],
};

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#projects' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const EXPERIENCE_DATA = [
  {
    "id": 10,
    "role": "Software Engineer",
    "organization": "GenAI Consulting",
    "period": "May 2026 to Present",
    "location": "Princeton, NJ",
    "description": "Building a pharma sales-intelligence platform that helps each rep decide which doctors to visit, with guardrails around every AI call.",
    "bullets": [
      "Engineered a full-stack pharma sales-intelligence platform (Python, React) on a FastAPI layer with cached dimension tables and filtered SQL over 41K prescriptions and 27K calls, ranking doctors for each rep's visits; 700+ pytest tests.",
      "Developed a generative AI RAG agent with 6 typed tools and a 4-call cap that answered 96% of a 70-question check in 2-4s.",
      "Prevented hallucinated figures and unsafe output: fail-closed compliance rules drive every pick (the LLM never ranks), a traceability check withholds any untraceable number, and guardrails wrap every AI call, plus opt-out redaction.",
      "Containerized the platform with Docker for its move to AWS; ran POC discovery with commercial leaders.",
      "Generated a 2,000-doctor, 104-week synthetic dataset with AI-assisted development tools, reviewing and testing all AI code."
    ],
    "tags": [
      "Python",
      "TypeScript",
      "FastAPI",
      "OpenAI API",
      "Gemini API",
      "React 19",
      "PostgreSQL",
      "AWS",
      "pytest"
    ],
    "metric": "96%",
    "metricLabel": "of a 70-question check answered"
  },
  {
    "id": 1,
    "role": "Software Engineer TA",
    "organization": "Stevens Institute of Technology",
    "period": "Sept 2025 to Aug 2026",
    "location": "Hoboken, NJ",
    "description": "Built backends, frontends, and grading tools for departmental web apps, and reviewed code for graduate developers.",
    "bullets": [
      "Developed Node.js, Express, GraphQL (Apollo Server) and MongoDB backends with typed schemas, resolvers, validation middleware and auth flows, plus React and Next.js frontends with SSR/CSR data fetching for departmental web apps.",
      "Created a Node.js auto-grader testing HTTP responses, auth and DB state, cutting turnaround by 80%.",
      "Published canvas-grade-manager, an open-source npm CLI on the Canvas API with setup and usage documentation, automating bulk downloads, late penalties and grade reports; 1,300+ weekly downloads at launch, adopted by 6+ TAs over two semesters.",
      "Debugged 50+ async/auth bugs in 80+ weekly code reviews for 100+ students and TAs; cut critical defects 30%, fix time 60%."
    ],
    "tags": [
      "Node.js",
      "Express",
      "GraphQL",
      "Apollo Server",
      "MongoDB",
      "React",
      "Next.js",
      "npm",
      "Canvas API"
    ],
    "metric": "80%",
    "metricLabel": "faster grading turnaround"
  },
  {
    "id": 3,
    "role": "Software Engineer",
    "organization": "Grownited",
    "period": "June 2023 to June 2024",
    "location": "India",
    "description": "Built and shipped CRM backends and role-aware dashboards, with a focus on performance and secure access.",
    "bullets": [
      "Engineered modular CRM backends in Node.js, Express and MongoDB with layered services and standardized API contracts; secured 15+ production endpoints using JWT, RBAC, validation middleware and authorization failure-path tests.",
      "Added Redis TTL caching, query-plan analysis and index tuning, cutting API latency by 50% and database reads by 40%.",
      "Delivered role-aware React and Angular dashboards with protected navigation, multi-step form validation and reusable Google Maps search components, cutting reporting turnaround by 35%.",
      "Containerized services with Docker and shipped to AWS through GitHub Actions CI/CD; reviewed PRs across the team."
    ],
    "tags": [
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "React",
      "Angular",
      "Docker",
      "AWS",
      "GitHub Actions"
    ],
    "metric": "50%",
    "metricLabel": "lower API latency"
  }
];

export const ADDITIONAL_EXPERIENCE = [
  {
    "id": 2,
    "role": "Peer Mentor",
    "organization": "Stevens Institute of Technology",
    "period": "Sep 2025 - Dec 2025",
    "location": "Hoboken, NJ",
    "description": "Mentored students by offering academic support, study strategies, and technical guidance in computer science courses. Helped peers navigate challenging concepts, assignments, and project workflows while promoting best practices in problem solving and collaboration.",
    "tags": [
      "Academic Support",
      "Problem Solving",
      "Collaboration"
    ]
  },
  {
    "id": 4,
    "role": "Associate Software Engineer",
    "organization": "Synoptek",
    "period": "Feb 2023 - Jun 2023",
    "location": "India",
    "description": "Collaborated on software development and enterprise-level solutions within an immersive on-site internship environment.",
    "tags": [
      "Software Engineering",
      "Enterprise Logic"
    ]
  },
  {
    "id": 5,
    "role": "Campus Ambassador",
    "organization": "Tata Consultancy Services",
    "period": "Jun 2022 - Jan 2023",
    "location": "Gandhinagar, Gujarat, India",
    "description": "Acted as a liaison between the university and Tata Consultancy Services, promoting brand initiatives and coordinating campus engagements.",
    "tags": [
      "Leadership",
      "Event Management",
      "Communication"
    ]
  },
  {
    "id": 6,
    "role": "Web Developer Co-lead",
    "organization": "Break The Barrier",
    "period": "Jul 2021 - Jan 2023",
    "location": "Gandhinagar, Gujarat, India",
    "description": "Served as Co-lead of the web development team for the Break The Barrier (BTB) Hackathon 2022. Architected and developed the main event portal and frontend infrastructure using React.js.",
    "tags": [
      "React.js",
      "Frontend Development",
      "Team Lead"
    ]
  },
  {
    "id": 7,
    "role": "Project Intern",
    "organization": "skylinksoftweb",
    "period": "Apr 2022 - Jun 2022",
    "location": "India",
    "description": "Assisted in project development frameworks while growing core frontend competencies.",
    "tags": [
      "Web Development",
      "Frontend"
    ]
  },
  {
    "id": 8,
    "role": "Frontend Developer",
    "organization": "Hate Speech and Offensive Content Identification",
    "period": "Jun 2021 - Aug 2021",
    "location": "Gandhinagar, Gujarat, India",
    "description": "Developed the frontend for the international HASOC NLP competition. Initially started as a Data Annotator for English and Hindi languages, later taking ownership of the entire event portal UI using Flask REST APIs, Bootstrap, HTML, and CSS.",
    "tags": [
      "Flask",
      "MongoDB",
      "Bootstrap",
      "HTML/CSS",
      "JavaScript"
    ]
  },
  {
    "id": 9,
    "role": "Teaching Faculty",
    "organization": "Royal Technosoft Pvt Ltd",
    "period": "Apr 2021 - Jun 2021",
    "location": "Ahmedabad, Gujarat, India",
    "description": "Instructed international students on core software engineering concepts including Object-Oriented Programming (OOP), C++, C, Core Java, and backend web development fundamentals.",
    "tags": [
      "C++",
      "Java",
      "OOP",
      "Backend Web Development"
    ]
  }
];

export const EDUCATION_DATA = [
  {
    "id": 1,
    "degree": "M.S. in Computer Science",
    "school": "Stevens Institute of Technology",
    "year": "2024 to May 2026",
    "location": "Hoboken, New Jersey",
    "details": "3.86 / 4.00 GPA",
    "award": "Winner, AWS Publishing & Media Innovation Hackathon, NYC"
  },
  {
    "id": 2,
    "degree": "B.E. in Computer Science",
    "school": "LDRP Institute of Technology and Research",
    "year": "2019 to 2023",
    "location": "Gujarat, India",
    "details": ""
  }
];

export const PROJECTS = [
  {
    "title": "Rehearse",
    "oneLiner": "Practice coding interviews with an AI assistant, graded on how you work.",
    "kinds": ["AI", "Dev tools"],
    "tagline": "AI-assisted coding interview platform",
    "category": "Developer tools / AI",
    "description": "A browser IDE for practicing the interview round where you are allowed to use AI.",
    "detailedDescription": "Candidates fix seeded bugs in real repositories next to a Claude or Gemini assistant that reads but never edits code. Every attempt runs in an isolated sandbox and is graded on process, not just passing tests.",
    "impact": "7 process areas graded from session telemetry. 650+ tests.",
    "stat": "7",
    "statLabel": "process areas graded per session",
    "slug": "rehearse",
    "noMockup": true,
    "caseStudy": {
      "role": "Full stack & AI",
      "summary": "A browser IDE where candidates fix seeded bugs in real repos beside an AI assistant, then see how well they worked with it.",
      "problem": "More companies now allow an AI assistant in the coding round, so the interviewer judges what you ask, what you check, and what you trust. Passing tests alone cannot show that. Rehearse gives candidates a realistic place to practice and grades the process behind the result.",
      "decisions": [
        { "title": "A real IDE, an assistant that never edits", "body": "React browser IDE (Monaco, xterm.js over WebSocket to a Node.js node-pty server) where candidates fix 6 of about 20 seeded bugs in real Express, Spring Boot and Python repos, next to a Claude or Gemini assistant that reads but never edits code." },
        { "title": "Every attempt is isolated", "body": "Each attempt runs in a sandbox (network-off Docker locally, E2B microVMs when hosted) that restores original tests on scored runs, behind Sandbox, AIProvider and Store interfaces so one codebase runs self-hosted or hosted." },
        { "title": "Rules grade, the model narrates", "body": "Versioned, rule-based grading of 7 process areas from session telemetry (test runs, pastes, diffs, timing), with the LLM kept to the narrative, plus an untrusted-assistant round tracking which subtly wrong AI fixes the candidate caught." },
        { "title": "Formats as validated data", "body": "5 Zod-validated round templates with session replay, staged builds and bring-your-own-repo; 650+ tests." }
      ],
      "results": [
        { "value": "7", "label": "process areas graded" },
        { "value": "6", "label": "seeded bugs per attempt" },
        { "value": "5", "label": "round templates" },
        { "value": "650+", "label": "tests" }
      ]
    },
    "featured": true,
    "tech": ["TypeScript", "React", "Node.js", "WebSocket", "Docker", "Vercel AI SDK", "Zod"],
    "features": [
      "Browser IDE with Monaco and an xterm.js terminal over WebSocket.",
      "A Claude or Gemini assistant that reads the repository but never edits code.",
      "Scored runs restore the original tests inside an isolated sandbox.",
      "Rule-based grading of 7 process areas from session telemetry."
    ],
    "github": "https://github.com/HarshilModh/ai-interview-lab",
    "link": null
  },
  {
    "title": "CodePulse",
    "oneLiner": "Scores a repository’s health on every push, with AI agents that explain why.",
    "kinds": ["AI", "Dev tools"],
    "tagline": "Full-stack code health and review platform",
    "category": "Developer tools / AI",
    "description": "Understand the health of a codebase, from every commit to the bigger architectural picture.",
    "detailedDescription": "A GitHub-integrated code health platform that turns every push into five parallel analysis jobs and a 0 to 100 health score. Fault-tolerant run tracking, AI investigation, and real-time updates bring actionable insights into the developer workflow.",
    "impact": "5 parallel workers. One 0 to 100 health score for every push.",
    "stat": "5",
    "statLabel": "parallel workers on every push",
    "slug": "codepulse",
    "caseStudy": {
      "role": "Full stack & AI",
      "summary": "Every push to a GitHub repo is scored from 0 to 100, with AI agents that explain what changed and why it matters.",
      "problem": "Code quality signals are scattered: complexity, vulnerabilities, dead code, coverage, and architectural drift each live in a different tool, and none of them tie back to the push that moved the needle. CodePulse brings them into one score and one conversation.",
      "decisions": [
        { "title": "Fan-out, fan-in analysis", "body": "Next.js/TypeScript dashboard, Node.js/Express API and PostgreSQL, connected via a GitHub App. Each push fans out over Redis and BullMQ to 5 parallel workers with retries and backoff, then into a 0 to 100 health score." },
        { "title": "Runs that survive failure", "body": "A 6-state PostgreSQL state machine tracks every run, with idempotent per-category writes keyed by (run, category), a staleness sweeper with 4 checks, and DB-claimed exactly-once PR comments." },
        { "title": "Agents on one shared registry", "body": "4 OpenAI tool-calling agents share one 7-tool registry, streamed over SSE and exposed through an MCP server over stdio and HTTP/SSE." },
        { "title": "Semantic drift detection", "body": "Each file is embedded into pgvector. Files below 0.72 cosine similarity to their 5 nearest neighbors are flagged as drifting." },
        { "title": "Production plumbing", "body": "Live score updates and PR health comments over Redis Pub/Sub and Socket.IO. Clerk auth, Stripe billing tiers, HMAC-verified webhooks, and hashed API keys." }
      ],
      "results": [
        { "value": "5", "label": "parallel workers" },
        { "value": "6", "label": "run states in PostgreSQL" },
        { "value": "4", "label": "tool-calling agents" },
        { "value": "7", "label": "tools in one registry" }
      ]
    },
    "featured": true,
    "theme": "blue",
    "tech": [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "OpenAI API",
      "pgvector",
      "Clerk",
      "Stripe"
    ],
    "features": [
      "Scores complexity, vulnerabilities, dead code, test coverage, and architectural drift on every push.",
      "4 tool-calling agents share one 7-tool registry and stream over SSE.",
      "Drift detection flags files below 0.72 cosine similarity to their 5 nearest neighbors with pgvector.",
      "A GitHub App delivers PR health comments, with live score updates, SVG badges, and weekly digests.",
      "MCP tools expose the AI agents to Claude and Cursor; Clerk and Stripe support authentication and billing."
    ],
    "github": "https://github.com/HarshilModh/code_Pulse",
    "link": null
  },
  {
    "title": "CoMP Ledger",
    "oneLiner": "Traces AI-generated claims back to the original reporting.",
    "kinds": ["AI"],
    "tagline": "AI content attribution platform",
    "category": "AI / Research",
    "description": "Trace AI-generated claims back to original reporting, with evidence publishers can inspect.",
    "detailedDescription": "An AWS hackathon-winning content attribution platform that decomposes AI answers into factual claims and evaluates the evidence linking those claims to a publisher’s archive.",
    "impact": "AWS Hackathon Winner",
    "stat": "1st",
    "statLabel": "AWS media hackathon, NYC",
    "slug": "comp-ledger",
    "caseStudy": {
      "role": "Winner, AWS Hackathon · Backend & AI pipeline",
      "summary": "A platform that tests whether an AI answer drew on a publisher's reporting, and produces evidence the publisher can use in licensing negotiations.",
      "problem": "When an AI answer reflects original reporting, publishers have no way to show it. Proving attribution means separating original reporting from common knowledge, and keeping a record that holds up.",
      "decisions": [
        { "title": "Claims, not answers", "body": "Claude on AWS Bedrock splits an AI answer into factual claims and matches them to the publisher's archive via Titan embeddings in pgvector. Each claim is then checked against five external sources (Wikipedia, Google Search, OpenAlex, GDELT, and the Wayback Machine) before a Claude judge returns a structured verdict." },
        { "title": "Exclusivity scoring", "body": "Each claim is scored inversely to how many independent sources carry it. Common knowledge scores low and original reporting scores high." },
        { "title": "Ingestion and storage", "body": "RSS-driven corpus ingestion into PostgreSQL with pgvector, behind a Node.js and Express API with 41 REST endpoints, JWT auth, and rate limiting." },
        { "title": "Evidence you can trust", "body": "Scored claims stream to the React client over Server-Sent Events. Exports are hashed with SHA-256 and written to S3 with the hash mirrored in object metadata, making them tamper-evident." }
      ],
      "results": [
        { "value": "1st", "label": "AWS hackathon, NYC" },
        { "value": "41", "label": "REST endpoints" },
        { "value": "5", "label": "verification sources" },
        { "value": "SHA-256", "label": "hashed evidence exports" }
      ]
    },
    "featured": true,
    "theme": "amber",
    "tech": [
      "Node.js",
      "Express",
      "PostgreSQL",
      "pgvector",
      "AWS Bedrock",
      "Claude",
      "SSE",
      "AWS S3"
    ],
    "features": [
      "Claude breaks model answers into factual claims and scores them against a publisher’s reporting.",
      "An exclusivity model scores claims inversely to the number of independent sources.",
      "A research pipeline checks Wikipedia, Google, OpenAlex, GDELT, and the Wayback Machine.",
      "A Claude judge returns structured verdicts streamed over SSE, behind 41 REST endpoints.",
      "SHA-256 hashed evidence exports to S3 provide a tamper-evident licensing record."
    ],
    "github": "https://github.com/HarshilModh/comp_Ledger",
    "link": null
  },
  {
    "title": "CareConnect",
    "oneLiner": "A shared workspace for families and caregivers to coordinate care.",
    "kinds": ["Full stack"],
    "tagline": "Real-time caregiving platform",
    "description": "A shared place for families and caregivers to coordinate care, stay informed, and act together.",
    "detailedDescription": "A full-stack MERN platform for coordinating tasks, medications, vitals, and documents. Membership-level access control keeps care groups isolated, while real-time communication keeps everyone in sync.",
    "impact": "40+ secured endpoints. 5 access roles. 50% fewer database queries.",
    "stat": "−50%",
    "statLabel": "database queries with Redis caching",
    "slug": "careconnect",
    "caseStudy": {
      "role": "Full stack · MERN",
      "summary": "A shared workspace where families and caregivers coordinate tasks, medications, vitals, and documents, with access control that keeps every care group isolated.",
      "problem": "Care is a team effort, but the team is usually split across texts, calls, and paper notes. The platform needed to share sensitive information safely and make sure nothing time-critical, like a missed dose, falls through the gaps.",
      "decisions": [
        { "title": "Access control per membership", "body": "Five roles with permission checks evaluated per care-group membership, across 40+ REST endpoints, using JWT plus Firebase authentication, so access is decided by a user's role inside each care group." },
        { "title": "Caching and stateless sessions", "body": "Redis caching and token-based stateless sessions reduced database queries by 50%." },
        { "title": "Real-time communication", "body": "Socket.IO group chat with edit history, read receipts, and admin-only deletion. One-tap emergency alerts reach every group member through in-app notifications, chat, and email." },
        { "title": "Correct under concurrency", "body": "Four background jobs handle recurring tasks, overdue detection, deduplicated reminders, and cleanup. Medication dose tracking stays accurate when several caregivers write at once." },
        { "title": "Deployment", "body": "A four-service Docker stack on AWS, with S3 pre-signed URLs securing document access." }
      ],
      "results": [
        { "value": "40+", "label": "secured endpoints" },
        { "value": "5", "label": "access roles" },
        { "value": "−50%", "label": "database queries" },
        { "value": "4", "label": "services in Docker" }
      ]
    },
    "metrics": [
      "Real-Time",
      "Full Stack",
      "Auth",
      "Cloud",
      "WebSockets"
    ],
    "featured": true,
    "tech": [
      "React",
      "Node.js",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "Firebase Auth",
      "AWS S3",
      "Docker"
    ],
    "features": [
      "Five-role access control with per-membership permission checks and JWT plus Firebase authentication.",
      "Real-time group chat with edit history, read receipts, and admin-only message deletion.",
      "One-tap emergency alerts reach group members through notifications, chat, and email.",
      "Atomic medication logging and four background jobs keep recurring tasks and reminders accurate.",
      "Redis caching reduces database queries by 50%; a four-service Docker stack runs on AWS."
    ],
    "link": "https://care-connect-five-alpha.vercel.app",
    "github": "https://github.com/HarshilModh/Care_Connect",
    "icon": "activity",
    "visual": {
      "gradient": "from-blue-900 via-cyan-900 to-slate-900",
      "icon": "activity"
    },
    "category": "Full stack / Real time",
    "theme": "green"
  },
  {
    "title": "PeerPrep",
    "oneLiner": "Matches peers for mock interviews, exactly once, under concurrent load.",
    "kinds": ["Full stack"],
    "tagline": "Peer mock-interview matching platform",
    "category": "Backend / Concurrency",
    "description": "A matchmaking queue that pairs two people for a mock interview and runs the session end to end.",
    "detailedDescription": "A peer mock-interview platform. You join a queue with a topic, difficulty, and language; a concurrency-safe pairing engine matches you with a compatible peer exactly once, opens a session with a 60-second accept window, and handles accept and decline, no-show timeouts, feedback exchange, and an AI-synthesized debrief.",
    "impact": "20 simultaneous joins against a real Postgres, paired exactly once.",
    "stat": "20",
    "statLabel": "simultaneous joins, paired exactly once",
    "slug": "peerprep",
    "noMockup": true,
    "caseStudy": {
      "role": "Backend · Java & Spring Boot",
      "summary": "A mock-interview platform whose pairing engine guarantees that nobody is ever matched into two sessions, even with many concurrent joins across several API instances.",
      "problem": "Matchmaking looks simple until two servers pick the same waiting person at the same moment. The pairing had to be correct under real concurrency, fair to people who have waited longest, and never leave someone matched with a partner who already closed the tab.",
      "decisions": [
        { "title": "The database enforces exactly-once", "body": "A partial unique index allows one waiting queue entry per user. Candidates are locked with SELECT ... FOR UPDATE SKIP LOCKED, and every status change is a conditional update where zero affected rows means “lost the race”, never an error." },
        { "title": "Advisory locks across instances", "body": "A per-topic Postgres advisory lock serializes the match attempts that could pair with each other, so behaviour is deterministic with several API instances running." },
        { "title": "The server owns the clock", "body": "Accept windows and no-show detection run as scheduled jobs under ShedLock so exactly one instance fires. Clients never decide that something expired." },
        { "title": "WebSocket events are hints, REST is truth", "body": "Every STOMP event has a REST equivalent the client refetches, and events are sent only after the transaction commits. A lost frame costs latency, never correctness." },
        { "title": "AI stays out of the critical path", "body": "The feedback debrief is synthesized in a background job with three bounded retries. The human feedback flow never waits on the model." }
      ],
      "results": [
        { "value": "20", "label": "simultaneous joins in the concurrency test" },
        { "value": "1", "label": "session per user, enforced by the database" },
        { "value": "60s", "label": "server-authoritative accept window" },
        { "value": "3", "label": "bounded retries for the AI debrief" }
      ]
    },
    "featured": true,
    "tech": ["Java 21", "Spring Boot", "PostgreSQL", "Redis", "WebSocket (STOMP)", "Spring AI", "React", "TypeScript", "Testcontainers", "Docker"],
    "features": [
      "Exactly-once pairing with a partial unique index, FOR UPDATE SKIP LOCKED, and conditional updates.",
      "Search widening from an exact match to one level either side after 30 seconds, and any level after two minutes.",
      "Two-round interview room with swapped roles and a single-writer shared pad mirrored live.",
      "JWT access tokens with rotating refresh tokens and reuse detection.",
      "Integration tests on real Postgres and Redis through Testcontainers."
    ],
    "github": null,
    "link": null
  },
  {
    "title": "PromptStudio",
    "oneLiner": "Turns a plain-language prompt into a running Next.js app.",
    "kinds": ["AI", "Full stack"],
    "tagline": "Agentic AI App Generator",
    "description": "Agentic AI platform that generates and deploys functional Next.js applications from natural language prompts.",
    "detailedDescription": "Built an agentic AI platform that generates and deploys functional Next.js applications from natural language prompts using an agent workflow orchestrated by Inngest and powered by Google Gemini 2.5 Flash.",
    "impact": "Generates production-ready Next.js apps inside isolated E2B sandboxes",
    "stat": "E2B",
    "statLabel": "isolated sandbox per app generation",
    "slug": "promptstudio",
    "caseStudy": {
      "role": "Full stack & AI agents",
      "summary": "Describe an app in plain language and an agent writes it, runs it in an isolated sandbox, and hands back a working Next.js preview in under 60 seconds.",
      "problem": "Generating code is the easy half. The hard half is running code nobody has reviewed, keeping a long multi-step generation alive when something fails, and letting people iterate without losing the version that worked.",
      "decisions": [
        { "title": "A workflow, not a request", "body": "Generation runs as an event-driven Inngest workflow rather than inside an HTTP request, so a long agent run is durable and can recover from failures." },
        { "title": "Untrusted code stays in a sandbox", "body": "Every run gets its own E2B sandbox booted from a Next.js template. The agent writes, executes, and debugs multi-file apps there, and the preview is served from the sandbox URL." },
        { "title": "An agent with three tools", "body": "Gemini 2.5 Flash works through file-write, file-read, and terminal tools, so it can read command output and fix its own errors instead of producing code once and hoping." },
        { "title": "Versions instead of overwrites", "body": "Each result is stored as a fragment linked to its message in PostgreSQL through Prisma, which gives time-travel rollback and lets a session evolve step by step." },
        { "title": "Built to be a product", "body": "Clerk authentication, Stripe billing, and credit-based rate limiting sit in front of the agent." }
      ],
      "results": [
        { "value": "<60s", "label": "prompt to working app" },
        { "value": "3", "label": "agent tools in the sandbox" },
        { "value": "1", "label": "isolated sandbox per run" },
        { "value": "∞", "label": "versions to roll back to" }
      ]
    },
    "metrics": [
      "AI-Powered",
      "Agentic",
      "Full Stack",
      "Payments",
      "Auth"
    ],
    "featured": true,
    "category": "AI / App generation",
    "tech": [
      "Next.js 15",
      "React 19",
      "Inngest",
      "Google Gemini API",
      "E2B Sandboxing",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Stripe"
    ],
    "features": [
      "Agentic AI workflow orchestrated by Inngest with Google Gemini 2.5 Flash for iterative code generation",
      "Autonomous code agent writing, executing, and debugging multi-file apps inside secure E2B sandboxes",
      "Time-travel versioning with PostgreSQL + Prisma for rollback and session-based evolution",
      "Clerk authentication, Stripe billing, and credit-based rate limiting"
    ],
    "link": "https://prompt-studio-liart.vercel.app/",
    "github": "https://github.com/HarshilModh/promptStudio",
    "icon": "brain",
    "visual": {
      "gradient": "from-violet-900 via-fuchsia-900 to-slate-900",
      "icon": "brain"
    }
  },
  {
    "title": "Vibe Code Editor",
    "oneLiner": "A full development environment inside one browser tab.",
    "kinds": ["Dev tools"],
    "tagline": "AI-Powered Web IDE",
    "description": "Cloud-native IDE with Next.js, WebContainers, Monaco Editor, and integrated terminal emulator.",
    "detailedDescription": "Developed a cloud-native IDE with Next.js, WebContainers, Monaco Editor, and integrated terminal emulator, enabling secure execution of 5+ stacks via WASM isolation.",
    "impact": "Cloud IDE supporting 5+ stacks with AI-accelerated coding workflows",
    "stat": "5+",
    "statLabel": "stacks running in the browser",
    "slug": "vibe-code-editor",
    "caseStudy": {
      "role": "Full stack · Cloud IDE",
      "summary": "A development environment that runs entirely in a browser tab: editor, terminal, Node.js runtime, live preview, and an AI assistant, with no local setup.",
      "problem": "An online IDE normally means running other people’s code on your servers, which is expensive to operate and risky to secure. The goal was a real development environment where the code never leaves the user’s browser.",
      "decisions": [
        { "title": "Run the code in the browser", "body": "WebContainers run Node.js, the package manager, and the dev server inside the tab. WASM isolation gives secure execution for 5+ stacks without a server-side sandbox to operate." },
        { "title": "Familiar tools, not custom ones", "body": "Monaco provides the editing model people know from VS Code and xterm.js provides a real terminal, next to a file explorer with create, rename, and delete." },
        { "title": "AI through Ollama", "body": "Inline completions and a chat panel call models served through Ollama from Next.js routes, accelerating coding workflows by about 30%." },
        { "title": "Projects that persist", "body": "Playgrounds and their file trees are stored in MongoDB through Prisma, with Auth.js handling accounts, so a project reopens where it was left." }
      ],
      "results": [
        { "value": "5+", "label": "stacks running in the browser" },
        { "value": "~30%", "label": "faster with AI completions" },
        { "value": "0", "label": "servers executing user code" },
        { "value": "1", "label": "browser tab for everything" }
      ]
    },
    "metrics": [
      "AI-Powered",
      "Cloud-Native",
      "Dockerized"
    ],
    "featured": true,
    "category": "Developer tools / Cloud IDE",
    "tech": [
      "Next.js",
      "TypeScript",
      "WebContainers",
      "Monaco Editor",
      "Ollama",
      "NextAuth",
      "TailwindCSS",
      "MongoDB",
      "Docker"
    ],
    "features": [
      "Cloud-native IDE with WebContainers and Monaco Editor for secure WASM-based execution",
      "AI-powered completions via Ollama LLMs, accelerating coding workflows by ~30%",
      "Scalable developer UI with file explorer, terminal, and persistent MongoDB storage"
    ],
    "link": null,
    "github": "https://github.com/HarshilModh/code_with_vibe",
    "icon": "code",
    "visual": {
      "gradient": "from-indigo-900 via-purple-900 to-slate-900",
      "icon": "code"
    }
  },
  {
    "title": "Ember",
    "oneLiner": "A task and practice log I can update from inside Claude Code.",
    "kinds": ["Dev tools"],
    "tagline": "Task and work log with an MCP server",
    "category": "Developer tools / MCP",
    "description": "A single-user task and work log that an AI coding assistant can read and write through MCP.",
    "detailedDescription": "A personal task and work log built so tasks can be added and completed from inside Claude Code without switching windows. A Next.js app and an MCP server share one PostgreSQL database, so whatever is written from the editor shows up in the UI on the next load. It also tracks LeetCode practice with spaced review.",
    "impact": "One database shared by the web UI and the MCP server, with no state kept anywhere else.",
    "stat": "MCP",
    "statLabel": "tasks logged from inside Claude Code",
    "featured": false,
    "tech": ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "MCP SDK", "Clerk", "Tailwind CSS", "Docker"],
    "features": [
      "MCP tools for adding, listing, and completing tasks and logging notes from the editor.",
      "The UI and the MCP server share one Drizzle client and one database; neither keeps its own cache.",
      "LeetCode practice tracking with SM-2-style review scheduling applied on every attempt.",
      "An idempotent sync that pulls recent accepted submissions and fails without touching the database.",
      "Rows are never deleted; status changes instead, so the full work history survives."
    ],
    "github": "https://github.com/HarshilModh/Ember",
    "link": null
  },
  {
    "title": "Retentia",
    "oneLiner": "A RAG tutor that adapts to what each learner has and hasn’t mastered.",
    "kinds": ["AI"],
    "tagline": "Personalized RAG learning tutor",
    "category": "AI / Agents",
    "description": "A tutoring agent that teaches, checks, grades, and adapts, with a memory of each learner.",
    "detailedDescription": "A prototype learning tutor that runs a teach, check, grade, and adapt loop. A LangGraph ReAct agent retrieves from two places on each turn: a shared subject knowledge base for what to teach, and a per-learner store for how to teach this person. Grading writes back to a learner model that decides what comes next.",
    "impact": "The model judges an answer; mastery and review scheduling are plain, tested code.",
    "stat": "7",
    "statLabel": "agent tools, two retrieval sources",
    "featured": false,
    "tech": ["FastAPI", "LangGraph", "Python", "Gemini", "Qdrant", "PostgreSQL", "SQLAlchemy", "React", "TypeScript"],
    "features": [
      "A LangGraph ReAct agent with seven tools for retrieval, memory, questioning, grading, and choosing the next concept.",
      "Dual retrieval in Qdrant: a subject knowledge base plus a per-learner persona store.",
      "Mastery is an exponential moving average and review intervals double with each streak, both in deterministic code.",
      "A failed answer resets the concept to a near-term review instead of waiting out the schedule.",
      "Streaming chat with a progress dashboard showing mastery per concept."
    ],
    "github": "https://github.com/HarshilModh/Retentia",
    "link": null
  }
];

export const ADDITIONAL_PROJECTS = [
  {
    "title": "Ask Harshil",
    "oneLiner": "A chat agent about me that cites its source or refuses to answer.",
    "kinds": ["AI"],
    "tagline": "Grounded portfolio chat agent",
    "category": "AI / Agents",
    "description": "A grounded chat agent that answers questions about me, shares the right resume, and can book a meeting.",
    "detailedDescription": "A chat agent constrained to a knowledge base of markdown files. Every factual claim must carry a citation to a chunk that retrieval actually returned on that turn, or the agent refuses. It can also hand over contact details, serve a resume, and offer a booking through Cal.com.",
    "impact": "Every factual claim carries a citation that is checked by set membership, with no second model call.",
    "stat": "100%",
    "statLabel": "of claims cited, or it refuses",
    "featured": false,
    "tech": ["FastAPI", "LangGraph", "Python", "Gemini", "BM25", "React", "Cal.com", "Upstash"],
    "features": [
      "A LangGraph flow of guard, agent, tools, ground, and respond, with a degrade path for rate limits.",
      "Grounding is a set-membership check on cited chunk ids, so it costs no extra model request.",
      "BM25 retrieval over about 60 chunks instead of a vector database, tuned for uneven chunk lengths.",
      "Contact and booking are captured through UI components, so personal details never enter a model payload.",
      "A daily request budget is checked on every agent step, and quota errors fall back to the static profile."
    ],
    "github": null,
    "link": null
  },
  {
    "title": "Lumina",
    "oneLiner": "Cloud storage for visual assets with edge-cached delivery.",
    "kinds": ["Full stack"],
    "stat": "60%",
    "statLabel": "faster image delivery",
    "tagline": "High-Definition Cloud Storage",
    "description": "Next-generation cloud storage platform for visual assets with high-definition rendering and smart tagging.",
    "detailedDescription": "Developed a next-generation cloud storage platform for visual assets with high-definition rendering, smart tagging, hierarchical folders, and a modern glassmorphic dashboard.",
    "impact": "60% faster image delivery with edge-cached CDN and smart tagging",
    "metrics": [
      "Full Stack",
      "Auth",
      "Edge-Cached",
      "API-Driven"
    ],
    "featured": false,
    "tech": [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "Drizzle ORM",
      "Neon Database",
      "Clerk Auth",
      "ImageKit",
      "PostgreSQL"
    ],
    "features": [
      "Cloud storage with ImageKit for edge-cached global delivery, 60% faster loads",
      "Enterprise-grade encryption with OTP auth, favorites, trash, and restore workflows",
      "Modern glassmorphic dashboard with analytics, galleries, and folder navigation"
    ],
    "link": null,
    "github": "https://github.com/HarshilModh/lumina",
    "icon": "image",
    "visual": {
      "gradient": "from-emerald-900 via-teal-900 to-slate-900",
      "icon": "image"
    }
  },
  {
    "title": "Stevens Hub",
    "oneLiner": "A campus portal with forums, course reviews, and maps.",
    "kinds": ["Full stack"],
    "stat": "~90%",
    "statLabel": "less unauthorized access",
    "tagline": "Campus Social Ecosystem",
    "description": "Full-stack student portal featuring Reddit-style forums, course reviews, and OAuth integration.",
    "detailedDescription": "Spearheaded a full-stack student portal used by 10+ testers, with forums, reviews, and resource directories.",
    "impact": "Student portal reducing unauthorized access by ~90% with OAuth + 2FA",
    "metrics": [
      "Full Stack",
      "Auth",
      "OAuth",
      "API-Driven"
    ],
    "featured": false,
    "tech": [
      "Node.js",
      "Express",
      "MongoDB",
      "OAuth",
      "Role-based Access",
      "Cloudinary"
    ],
    "features": [
      "Reddit-style forums with rich media, polls, upvotes, and moderation tools",
      "Google OAuth + 2FA cutting unauthorized access by ~90%",
      "Course review engine with anonymized submissions and 5-star ratings",
      "Google Maps integration for campus building navigation"
    ],
    "link": null,
    "github": "https://github.com/HarshilModh/Duck_Hub",
    "icon": "globe",
    "visual": {
      "gradient": "from-amber-900 via-orange-900 to-slate-900",
      "icon": "globe"
    }
  },
  {
    "title": "Interview Master",
    "oneLiner": "Real-time AI voice interviews with scored feedback.",
    "kinds": ["AI"],
    "stat": "<500ms",
    "statLabel": "voice response latency",
    "tagline": "AI Voice Interview Agent",
    "description": "Real-time AI interview platform with bidirectional voice conversations and automated feedback.",
    "detailedDescription": "Architected a real-time AI interview platform with Next.js 14, integrating Vapi.ai and Google Gemini for bidirectional voice conversations with sub-500ms latency.",
    "impact": "Sub-500ms latency voice interviews with automated performance scoring",
    "metrics": [
      "AI-Powered",
      "Real-Time",
      "Voice AI",
      "Auth"
    ],
    "featured": false,
    "tech": [
      "Next.js 14",
      "TypeScript",
      "Vapi.ai",
      "Google Gemini API",
      "Firebase",
      "Tailwind CSS",
      "Zod"
    ],
    "features": [
      "Bidirectional voice interviews via Vapi.ai with sub-500ms latency",
      "Dynamic role-specific question generation using Google Gemini LLMs",
      "Automated feedback pipeline with granular 0-100 scoring and insights",
      "Secure dashboard with Firebase Auth/Firestore and Server Actions"
    ],
    "link": "https://interview-app-virid.vercel.app/",
    "github": "https://github.com/HarshilModh/interview_App",
    "icon": "mic",
    "visual": {
      "gradient": "from-rose-900 via-pink-900 to-slate-900",
      "icon": "mic"
    }
  }
];

export const SKILL_GROUPS = [
  {
    "name": "Languages",
    "items": ["TypeScript", "JavaScript", "Python", "SQL", "Java", "C", "C++"]
  },
  {
    "name": "Databases",
    "items": ["PostgreSQL", "MongoDB", "Redis", "pgvector", "Qdrant", "Prisma"]
  },
  {
    "name": "Backend",
    "items": ["Node.js", "Express", "FastAPI", "REST APIs", "GraphQL", "WebSockets (Socket.IO)", "BullMQ", "Inngest", "Zod", "Spring Boot"]
  },
  {
    "name": "Frontend",
    "items": ["React", "Next.js", "Redux", "Angular", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Recharts"]
  },
  {
    "name": "AI / LLM",
    "items": ["LangChain", "LangGraph", "Vercel AI SDK", "OpenAI", "Claude", "AWS Bedrock", "Gemini", "RAG", "Tool Calling", "MCP"]
  },
  {
    "name": "Cloud / DevOps",
    "items": ["AWS (S3, Bedrock)", "Docker", "Kubernetes", "E2B", "GitHub Actions", "CI/CD", "Vercel", "Linux"]
  },
  {
    "name": "Auth / Testing",
    "items": ["JWT", "OAuth", "RBAC", "HMAC-SHA256", "Rate Limiting", "Clerk", "Firebase Auth", "Stripe", "pytest", "Vitest", "Postman", "Git"]
  }
];
