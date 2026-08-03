/**
 * Single source of truth for every piece of content on the site.
 * Nothing below is rendered from hard-coded strings inside components, so the
 * whole portfolio can be re-pointed at a different person by editing this file.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *  Note: `profile.siteUrl` is mirrored in index.html (canonical, Open Graph,
 *  JSON-LD), public/sitemap.xml and public/robots.txt. Change all four if the
 *  site ever moves to a custom domain.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Madhav Aggarwal',
  firstName: 'Madhav',
  role: 'Software Engineer | Full Stack Developer | Problem Solver',
  roles: ['Software Engineer', 'Full Stack Developer', 'Problem Solver'],
  tagline:
    'B.Tech student at NSUT passionate about building scalable full-stack applications and solving challenging algorithmic problems.',
  location: 'New Delhi, India',
  availability: 'Open to SDE Internships — Summer 2026',
  email: 'madhav23aggarwal@gmail.com',
  github: 'https://github.com/Madhav368',
  githubUser: 'Madhav368',
  linkedin: 'https://www.linkedin.com/in/madhav-aggarwal-b6a46a323/',
  leetcode: 'https://leetcode.com/u/madhavaggarwal23/',
  leetcodeUser: 'madhavaggarwal23',
  // Served straight out of /public — swap the file, keep the path.
  resume: '/Madhav_Aggarwal_Resume.pdf',
  siteUrl: 'https://madhav-portfolio-tau.vercel.app',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  heading: 'Building software that ships, scales and solves real problems.',
  paragraphs: [
    'I am a B.Tech Computer Science (Data Science) undergraduate at Netaji Subhas University of Technology, Delhi, currently holding a CGPA of 8.15. My work sits at the intersection of full-stack engineering and applied AI.',
    'I have solved 1200+ problems on LeetCode, which shaped the way I reason about complexity, edge cases and clean abstractions. I bring that same rigour to product work — designing REST APIs, modelling data and building interfaces that feel fast.',
    'Right now I am most excited about the MERN stack and Generative AI: retrieval-augmented systems, LLM tooling and the engineering discipline needed to make them reliable in production.',
  ],
  // Shown beneath the education card — deliberately complementary to it
  // rather than a repeat of the degree and university.
  highlights: [
    { label: 'Focus', value: 'Full Stack · GenAI · DSA' },
    { label: 'Coursework', value: 'DSA · DBMS · OS · OOP' },
    { label: 'Currently', value: 'Building with MERN + Gemini' },
    { label: 'Based in', value: 'New Delhi, India' },
  ],
}

export const stats = [
  { value: 1200, suffix: '+', label: 'LeetCode Problems', hint: 'Arrays to graphs to DP' },
  { value: 2, suffix: '+', label: 'Full Stack Projects', hint: 'Shipped and deployed' },
  { value: 99.46, suffix: '%', label: 'JEE Main Percentile', decimals: 2, hint: 'AIR 8615' },
  { value: 8.15, suffix: '', label: 'CGPA at NSUT', decimals: 2, hint: 'Consistent across semesters' },
]

/**
 * `level` drives the animated proficiency bars. Values are deliberate
 * self-assessments, not decoration.
 */
export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    blurb: 'Day-to-day tools for problem solving and production code.',
    accent: 'sky',
    skills: [
      { name: 'Java', level: 92 },
      { name: 'JavaScript', level: 90 },
      { name: 'C++', level: 85 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Accessible, responsive interfaces with a focus on performance.',
    accent: 'accent',
    skills: [
      { name: 'React', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'REST services, auth flows and data modelling end to end.',
    accent: 'teal',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express', level: 88 },
      { name: 'MongoDB', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT / Auth', level: 84 },
    ],
  },
  {
    id: 'ai',
    title: 'AI & GenAI',
    blurb: 'Shipping LLM features that stay grounded and useful.',
    accent: 'violet',
    skills: [
      { name: 'LangChain', level: 82 },
      { name: 'RAG Pipelines', level: 80 },
      { name: 'Prompt Engineering', level: 86 },
    ],
  },
  {
    id: 'core',
    title: 'Core CS',
    blurb: 'The fundamentals every interview and every system relies on.',
    accent: 'accent',
    skills: [
      { name: 'Data Structures & Algorithms', level: 94 },
      { name: 'DBMS', level: 85 },
      { name: 'OOP', level: 88 },
      { name: 'Operating Systems', level: 82 },
    ],
  },
]

export const projects = [
  {
    id: 'mediconnect',
    name: 'MediConnect',
    subtitle: 'Full Stack Healthcare Platform',
    year: '2026',
    summary:
      'A role-based healthcare platform connecting patients, doctors and administrators — from booking an appointment to receiving a digital prescription and filing the insurance claim.',
    tech: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'JWT',
      'Firebase',
      'Gemini API',
      'Google Maps',
    ],
    features: [
      'Separate patient, doctor and admin dashboards with role-based access control',
      'JWT auth over httpOnly cookies with bcrypt hashing and doctor approval flow',
      'Email OTP signup and password reset, plus Google sign-in via Firebase',
      'Appointment booking, medical history and digital prescriptions',
      'Gemini assistant that explains prescriptions in plain Hindi or English',
      'Google Maps hospital search by coordinates or city (Geocoding + Places)',
      'Insurance policies and claims, with admin approve/reject review',
      'Medicine catalog and ordering, with admin order status management',
    ],
    deployment: 'Vercel (client) + Render (API)',
    live: 'https://medi-connect-two-eta.vercel.app/',
    repo: 'https://github.com/Madhav368/MediConnect-',
    accent: 'sky',
    featured: true,
  },
  {
    id: 'devhub-ai',
    name: 'DevHub AI',
    subtitle: 'AI Developer Analytics Dashboard',
    year: '2026',
    summary:
      'A career-development workspace for developers: it reads your GitHub, reviews your resume against a target role, and lets you hold a grounded conversation with any public repository using retrieval-augmented generation.',
    tech: [
      'React',
      'Redux Toolkit',
      'Node.js',
      'Express',
      'MongoDB',
      'GitHub REST API',
      'LangChain',
      'Gemini API',
    ],
    features: [
      'Chat with any public repo — RAG over embedded code chunks, answers cite the source files',
      'LangChain pipeline: fetch the file tree, split into ~1k-char chunks, embed, similarity search',
      'GitHub analytics: language mix, stars and forks, activity timeline, topic frequency',
      'AI profile review scoring your GitHub presence, strengths and gaps',
      'Resume upload and PDF parsing, then an ATS-style review with rewritten bullets',
      'Skill-gap analysis against a target role, plus a phased learning roadmap',
    ],
    deployment: 'Vercel (client) + Render (API)',
    live: 'https://dev-hub-ai.vercel.app/',
    repo: 'https://github.com/Madhav368/DevHub-AI',
    accent: 'violet',
    featured: true,
  },
]

export const experience = [
  {
    id: 'nsut-placement-cell',
    role: 'Assistant Placement Coordinator',
    org: 'NSUT Placement Cell',
    period: '2026 — Present',
    type: 'Leadership',
    points: [
      'Coordinating internship and placement drives across engineering branches',
      'Managing recruiter communication from first outreach through offer rollout',
      'Supporting recruitment operations: scheduling, logistics and candidate pipelines',
    ],
  },
  {
    id: 'physics-wallah',
    role: 'JEE Doubt Solver',
    org: 'Physics Wallah',
    period: '2025 — 2026',
    type: 'Mentorship',
    points: [
      'Mentored 40+ students preparing for JEE Main and Advanced',
      'Resolved academic doubts across Physics, Chemistry and Mathematics',
      'Conducted one-on-one sessions to close conceptual gaps before mock tests',
    ],
  },
]

export const achievements = [
  {
    id: 'leetcode',
    metric: '1200+',
    title: 'LeetCode Problems Solved',
    description:
      'Consistent daily practice across arrays, graphs, dynamic programming and system-style design questions.',
    icon: 'code',
    href: profile.leetcode,
  },
  {
    id: 'jee-percentile',
    metric: '99.46%',
    title: 'JEE Main Percentile',
    description:
      'Placed in the top 0.54% of roughly 1.2 million candidates in one of the most competitive engineering examinations.',
    icon: 'target',
  },
  {
    id: 'jee-rank',
    metric: 'AIR 8615',
    title: 'All India Rank — JEE Main',
    description:
      'Rank secured admission into Netaji Subhas University of Technology for Computer Science (Data Science).',
    icon: 'trophy',
  },
  {
    id: 'shipped',
    metric: '2',
    title: 'Full Stack Apps Shipped',
    description:
      'Built and deployed two production MERN applications with live AI integrations, authentication and third-party APIs.',
    icon: 'rocket',
  },
]

export const timeline = [
  {
    year: '2024',
    title: 'Started B.Tech at NSUT',
    description:
      'Joined Netaji Subhas University of Technology for Computer Science with a Data Science specialisation.',
    tag: 'Education',
  },
  {
    year: '2025',
    title: 'Physics Wallah Mentor',
    description:
      'Became a JEE doubt solver, mentoring 40+ aspirants through one-on-one conceptual sessions.',
    tag: 'Mentorship',
  },
  {
    year: '2026',
    title: 'Assistant Placement Coordinator',
    description:
      'Selected for the NSUT Placement Cell to run recruiter relations and drive operations.',
    tag: 'Leadership',
  },
  {
    year: '2026',
    title: 'Built MediConnect',
    description:
      'Shipped a full-stack healthcare platform with three role-based dashboards and a Gemini assistant.',
    tag: 'Project',
  },
  {
    year: '2026',
    title: 'Built DevHub AI',
    description:
      'Shipped an AI developer analytics dashboard with LangChain RAG over GitHub repositories.',
    tag: 'Project',
  },
]

export const education = {
  degree: 'B.Tech, Computer Science & Engineering (Data Science)',
  school: 'Netaji Subhas University of Technology',
  period: '2024 — 2028',
  score: 'CGPA 8.15 / 10.0',
}

/**
 * Optional Formspree (or any POST-to-JSON) endpoint for the contact form.
 * Set VITE_CONTACT_ENDPOINT in Vercel to enable real submissions; without it
 * the form falls back to opening the visitor's mail client with the message
 * pre-filled, so it never silently drops a lead.
 *
 * Optional chaining keeps this module importable from plain Node too, which is
 * how the résumé generator reuses the same content.
 */
export const contactEndpoint = import.meta.env?.VITE_CONTACT_ENDPOINT ?? ''
