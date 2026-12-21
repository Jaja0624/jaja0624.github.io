// All site text lives here.
export type Job = { company: string; role: string; period: string; location: string; story: string; points: string[]; stack: string }

export const jobs: Job[] = [
  {
    company: 'BitKernel', role: 'Intermediate Frontend Developer', period: 'Jul 2026 – Present', location: 'Vancouver, BC',
    story: 'Streaming companies are not common in Vancouver so it was a rare opportunity to get to work here. The technology is complex and there were many things to learn. This is where I began to truly “harness” AI to research, learn, plan, build, test and deliver. 🚀',
    points: [
      'I started and prototyped our migration from Vue to React across an 11-app micro frontend. Something like this would have taken months, but in weeks (with AI of course) I was able to create a repeatable method via an AI playbook that was used to migrate the remaining apps. The great part was not only did we migrate to React (because React is better than Vue), the migration ended up improving UX, performance and code quality along the way.',
      'As the first developer in our Vancouver office to work on the micro frontend, I realized many people including myself did not understand how micro-frontends worked and so after learning about our micro-frontend myself I gave a presentation on how it works to help the team here learn (just for fun).',
      'Because our team worked on intense timelines (200 tickets in 1-3 months), I ended up building an automated AI workflow of 10 skills and 5 review-agent gates that takes a Jira ticket from planning to a merged PR. I would categorize simple tickets to run nightly and complex tickets to be done during working hours with my supervision. Of course, I would verify everything myself but over time I ended up quadrupling my ticket velocity.',
      'When I first joined the company there was no onboarding documentation and with 200+ repositories to find your way around I decided to build a knowledge and code dependency graph to understand how everything connected. This graph would tell me the relevant codebases for my role, who to talk to if I had questions, which repositories were actively worked on or dead and more. This would later be provided for future onboarding of technical team members.',
      'I occasionally mentor junior developers.'
    ],
    stack: 'Vue, React, TypeScript, Tailwind CSS, Micro-Frontends, Claude Code',
  },
  {
    company: 'Imagine Everything', role: 'Full Stack Developer', period: 'Aug 2023 – Jun 2026', location: 'Vancouver, BC',
    story: 'As a full stack developer at Imagine Everything I worked on a little bit of everything but almost all the frontend. I helped the company modernize their frontend apps by leveraging my experience at Ensemble Systems and guided the company towards TypeScript (from JavaScript), client caching, styled + generic components, linting, tests, and how to write good frontend code. When our tech lead moved on to another position within the company, I took on part of that job: harder backend work such as refactoring our custom file system, managing the backlog, and working through problems with product, design and clients.',
    points: [
      'I led code review and architecture across several apps, moved us to Vite and pnpm for much faster builds, and added query caching, linting, end-to-end tests, theming and dark mode.',
      'I moved 99% of the frontend from JavaScript to TypeScript by hand. The fussy part was API types: if the frontend says a value is never null and the backend sends null, a whole feature can break. Unfortunately sometimes we had to use "any".',
      'I led the building of our custom rich text editor (we had a plug and play one before), used to write and edit 50k+ web pages. This is a full stack and complex feature especially because of migration and conversion from old data to new. One challenge was adoption for the new editor as school staff were not fond of change.',
      'I owned the migrator that copies schools’ pages over from their old provider, refactored it and taught two other developers to use it.',
      'Our images and document library search were against the filenames only which was not sufficient. I improved it by automatically labeling and indexing both with the Gemini API, making them much more searchable.',
    ],
    stack: 'TypeScript, React, Go, PostgreSQL, Lexical, React Query, Zod, Material UI, Vite, ESLint, Playwright, Gemini API, Claude',
  },
  {
    company: 'Ensemble Systems', role: 'Software Developer (Frontend)', period: 'Jun 2022 – Jun 2023', location: 'Vancouver, BC',
    story: 'We were contracted to rebuild PGATOUR.com from the ground up, with about eight of us on the frontend. I had no idea how intense frontend work could get: ads, video and audio, SEO, server rendering, accessibility, localization, responsiveness and browser compatibility. Tickets often arrived with gaps, or before the design or API was ready, so I got used to bringing product, design and backend together before writing code.',
    points: [
      'We shipped it in 7 months: a real-time site with millions of monthly users, where ads meant every missed interaction cost money.',
      'I owned the homepage, live leaderboards, player profiles and more, and touched nearly every page, from golf shot trails on course maps to a custom calendar.',
      'I championed end-to-end tests to cut regression and manual QA time, and did a lot of code review to catch things other people missed.',
      'I learned to write human-readable code because of the tech lead.',
      'I dug out an old MacBook running Safari 13, found the site crashed on it, traced it to replaceAll and added a polyfill.',
      'Chrome on Android wouldn’t play our m3u8 audio, so we used an HLS player for those streams and the native player for ordinary files.',
    ],
    stack: 'TypeScript, React, Next.js, GraphQL, Chakra UI, Storybook, Figma, Cypress, Jest, React Testing Library',
  },
  {
    company: 'Realtor.com', role: 'Software Engineer Intern (DevOps)', period: 'Jan 2021 – Aug 2021', location: 'Vancouver, BC',
    story: 'My first experience with DevOps, Kubernetes, Jenkins. It was challenging because there were many tools and libraries being used in our pipelines. In addition we were building a new pipeline using Kubernetes. I spent a lot of time debugging, trial and error and writing kubectl to figure out what was going on because there was no documentation. I enjoyed it, and found I like helping other engineers get unstuck.',
    points: [
      'I supported the AWS and Jenkins pipelines used across 50+ projects, debugging builds and answering engineers’ questions. I got to appreciate this role because being able to help fellow developers and unblock their work is always satisfying for both parties.',
      'Did a lot of work surrounding monitoring and logging including configuring Prometheus operator, configuring and automating Grafana dashboards using Helm charts and dashboarding pipeline errors and usage info in Splunk. Failed pipelines cost money because it blocks developers and so with greater tracking we were able to identify some performance issues and intermittent bugs.',
      'Built a web portal to improve AWS observability for the organization by visualizing unused resources. I used an AWS Lambda + Python script that ran every 15 minutes to gather the data, save it to S3 and visualize it in a React app.',
      'I taught myself Open Policy Agent’s Rego language to write and test permission policies for our Kubernetes clusters. The technology was new at the time and the documentation was very sparse. It was a lot of trial and error.',
    ],
    stack: 'Python, Bash, TypeScript, React, AWS, Jenkins, Kubernetes, Helm, Argo, Splunk, New Relic, Prometheus, Grafana',
  },
  {
    company: 'PerfectMind', role: 'QA Intern', period: 'Jan 2020 – Aug 2020', location: 'Vancouver, BC',
    story: 'As my first technical role I learned a lot about the software development life cycle, how critical QA is to business and how much of a challenge building good quality software could be.',
    points: [
      'I automated 80+ end-to-end UI tests, taking regression testing from 3 weeks to 1.',
      'Our automation platform was slow to search, so I built a scraper and a Chrome extension that let QAs and managers filter test cases, read their steps and status.',
    ],
    stack: 'Java, Selenium, Python, JavaScript, Vue.js, Chrome extensions, AWS Lambda, SQL',
  },
]

type Project = { name: string; year: string; text: string; points?: string[]; stack: string; image?: string; gallery?: string[]; link?: string }

export const projects: Project[] = [
  { name: 'Grocery Prices', year: '2026', gallery: ['grocery', 'grocery-scan', 'grocery-items', 'grocery-item', 'grocery-chat'],
    text: 'Currently working on an Android + iOS (Kotlin Multiplatform) mobile application that helps users track grocery prices.',
    points: [
      'Reads item and price tags with a fine-tuned, local PaddleOCR model, removing the dependency on a server and guaranteeing privacy',
      'Built training, validation and test sets from real-world photos I took, using Claude to generate extra samples',
      'A rule-driven chat allows users to ask questions about grocery prices, such as "Is $4.99/lb a good price for broccoli?", and input new prices, such as "broccoli $2.99/lb at Safeway"',
    ],
    stack: 'Kotlin Multiplatform, Compose Multiplatform, SQLDelight, PaddleOCR, ML Kit, llama.cpp' },
  { name: 'Lia', year: '2021', gallery: ['lia', 'lia-group', 'lia-share', 'lia-contact', 'lia-schedule'],
    text: 'A scheduled check-in app with deep-link invites, push notifications and photo sharing. I built it for my own and my family’s use, then released it on the Play Store, where it got about 200 downloads.', stack: 'React Native, Firebase, Cloud Functions' },
  { name: 'Spotify group sessions', year: '2020', image: 'flamingo', link: 'https://github.com/Jaja0624/470spotify',
    text: 'A team course project for listening to Spotify together. As lead developer, I built its core feature, live sessions: each one copies a chosen playlist into a new collaborative playlist, and Socket.IO rooms relay play, pause, skip and seek to every listener’s own Spotify player, with join, leave and disconnect handling.', stack: 'React, TypeScript, Express, Socket.IO, PostgreSQL, Spotify Web Playback SDK' },
  { name: 'Cradle', year: '2019', image: 'cradle',
    text: 'Patient management on web and Android for a non-profit. I implemented the core functionality: offline SMS communication between Android clients using Twilio.', stack: 'Java, Spring Boot, MySQL, Vue, Twilio' },
  { name: 'Tesla price movement', year: '2020', image: 'tesla',
    text: 'An LSTM experiment using Twitter sentiment to forecast stock movement. It overfit, likely from too little data.', stack: 'Python, Keras, NLTK, pandas' },
  { name: 'RFD Tracker', year: '2017', image: 'rfd',
    text: 'Follows new RedFlagDeals forum posts and notifies you about saved keywords. I implemented a custom JavaScript scraper that updates the data every 5 minutes.', stack: 'Node, Express, MongoDB' },
  { name: 'Movie data analysis', year: '2019', image: 'movies',
    text: 'Analyzing and predicting movie trends with statistical and machine learning techniques.', stack: 'Python, pandas, NumPy, scikit-learn, Matplotlib' },
  { name: 'Learn with Sudoku', year: '2019', image: 'sudoku',
    text: 'An Android vocabulary game built on sudoku, with a backtracking solver, CSV import and a speech recognition quiz.', stack: 'Java, Android, JUnit' },
  { name: 'Dogs in Space', year: '2017', image: 'dogs',
    text: 'A 2D browser collecting game with animation, movement and hitbox math.', stack: 'JavaScript, HTML, CSS' },
  { name: 'Gladius', year: '2017', image: 'gladius',
    text: 'A 2D side-scrolling shooter with hit detection, high scores and power-ups, leaning heavily on object-oriented design.', stack: 'Java, 2D graphics' },
]

export const links = [
  { label: 'GitHub', href: 'https://github.com/Jaja0624' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jacksonsitu' },
  { label: 'Resume', href: '/Jackson-Situ-Resume.pdf' },
]

export const skills = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Go, Python, Java, SQL, Bash, Rego' },
  { group: 'Frontend', items: 'React, Next.js, Vue, React Native, Android, Micro-Frontends, Lexical, React Query, Zod, Tailwind CSS, Material UI, Chakra UI, HTML5, CSS, Vite, pnpm, ESLint, Storybook, Figma, Chrome extensions' },
  { group: 'Backend and data', items: 'Node.js, Express, Spring Boot, REST, GraphQL, Socket.IO, Cloud Functions, Twilio, Spotify Web Playback SDK, PostgreSQL, MySQL, MongoDB, Firebase' },
  { group: 'Cloud and DevOps', items: 'AWS (Lambda, S3), Docker, Kubernetes, Helm, Argo, Jenkins, CI/CD, Open Policy Agent, Git, Linux, Splunk, New Relic, Prometheus, Grafana' },
  { group: 'Testing', items: 'Playwright, Cypress, Jest, React Testing Library, Selenium, JUnit' },
  { group: 'AI and ML', items: 'Claude Code, Claude, Gemini API, pandas, NumPy, scikit-learn, Keras, NLTK, Matplotlib' },
]
