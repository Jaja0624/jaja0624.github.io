// All site text lives here.
export type Job = { company: string; role: string; period: string; location: string; story: string; points: string[]; stack: string }

export const jobs: Job[] = [
  {
    company: 'BitKernel', role: 'Intermediate Frontend Developer', period: 'Jul 2026 – Present', location: 'Vancouver, BC',
    story: 'I came here to get back to frontend work, which is where I do my best. Streaming appealed to me because performance, user experience and reliability matter so much, and I like building platforms that have to hold up across many users and devices.',
    points: [
      'I started and prototyped our move from Vue to React across an 11-app micro frontend, improving UX, performance and code quality, then turned it into an AI playbook for the remaining apps.',
      'As the first developer in our Vancouver office to work on the micro frontend, I gave a presentation on how it works to help the team here learn it.',
      'I built an AI workflow of 10 skills and 5 review-agent gates that takes a Jira ticket from planning to a merged PR, so automated PRs can go out nightly.',
      'With 200+ repositories to find your way around, I built the company’s first knowledge and code dependency graph, which helps new people and our AI tools alike.',
      'I also made a tool that spins up the frontend and backend locally, and worked across teams to get automated iOS and web app configuration and deployment finished.',
    ],
    stack: 'Vue, React, TypeScript, Tailwind CSS, micro frontends, Claude Code',
  },
  {
    company: 'Imagine Everything', role: 'Full Stack Developer', period: 'Aug 2023 – Jun 2026', location: 'Vancouver, BC',
    story: 'Our product, Content Manager, let school staff build their own websites. I joined at around 15 school districts and saw it pass 30. I brought what I’d learned on PGATOUR.com with me, made the case for React in a presentation, and helped new teams start their frontends. When our tech lead moved on to another position, I took on part of that job: harder backend work such as refactoring our file system, the backlog, and working through problems with product, design and clients, some of them face to face at our twice-yearly events.',
    points: [
      'I was frontend lead in a team of three and built features end to end, on a platform used to build over 1,000 school sites.',
      'I moved 99% of the frontend from JavaScript to TypeScript by hand. The fussy part was API types: if the frontend says a value is never null and the backend sends null, a whole feature can break.',
      'I led code review and architecture across several apps, moved us to Vite and pnpm for much faster builds, and added query caching, linting, end-to-end tests, theming and dark mode.',
      'I led our rich text editor built on Lexical, used to write and edit 50k+ web pages.',
      'New features could overwhelm busy school staff, and written docs went stale as the product changed. I built guided tours into the app, and Lexical editor adoption went from 15 to 19 districts in about a week.',
      'I owned the migrator that copies schools’ pages over from their old provider, refactored it and taught two other developers to use it.',
      'I labelled images automatically with the Gemini API so people could find images and documents more easily.',
      'I added Google Analytics and Microsoft Clarity so we could decide from real behaviour, and made the frontend work well on phones.',
    ],
    stack: 'TypeScript, React, Go, PostgreSQL, Lexical, React Query, Zod, Material UI, Vite, ESLint, Playwright, Gemini API, Claude',
  },
  {
    company: 'Ensemble Systems', role: 'Software Developer (Frontend)', period: 'Jun 2022 – Jun 2023', location: 'Vancouver, BC',
    story: 'We were contracted to rebuild PGATOUR.com from the ground up, with about eight of us on the frontend. I had no idea how intense frontend work could get: ads, video and audio, SEO, server rendering, accessibility, localization. Tickets often arrived with gaps, or before the design or API was ready, so I got used to bringing product, design and backend together before writing code.',
    points: [
      'We shipped it in 7 months: a real-time site with millions of monthly users, where ads meant every missed interaction cost money.',
      'I owned the homepage, live leaderboards, player profiles and more, and touched nearly every page, from golf shot trails on course maps to a custom calendar.',
      'I championed end-to-end tests to cut regression and manual QA time, and did a lot of code review.',
      'I dug out an old MacBook running Safari 13, found the site crashed on it, traced it to replaceAll and added a polyfill.',
      'Chrome on Android wouldn’t play our m3u8 audio, so we used an HLS player for those streams and the native player for ordinary files.',
    ],
    stack: 'TypeScript, React, Next.js, GraphQL, Chakra UI, Storybook, Figma, Cypress, Jest, React Testing Library',
  },
  {
    company: 'Realtor.com', role: 'Software Engineer Intern (DevOps)', period: 'Jan 2021 – Aug 2021', location: 'Vancouver, BC',
    story: 'My first real codebase: several repositories, sparse documentation and plenty of sessions with teammates to piece it together. I enjoyed it, and found I like helping other engineers get unstuck.',
    points: [
      'I supported the AWS and Jenkins pipelines used across 50+ projects, debugging builds and answering engineers’ questions.',
      'Monitoring and logging were weak spots, so I asked to take them on, adding logging, metrics, dashboards and alerts to our Kubernetes and Argo pipelines.',
      'I cut AWS costs with a portal for finding unused resources and by multi-threading Python Lambdas (60% average savings).',
      'I learned Open Policy Agent’s Rego language to write and test rules for who can do what in our Kubernetes cluster.',
    ],
    stack: 'Python, Bash, TypeScript, React, AWS, Jenkins, Kubernetes, Helm, Argo, Splunk, New Relic, Prometheus, Grafana',
  },
  {
    company: 'PerfectMind', role: 'QA Intern', period: 'Jan 2020 – Aug 2020', location: 'Vancouver, BC',
    story: 'Hundreds of test cases and bug reports taught me how software breaks. I still watch for the kinds of concurrency and consistency problems I saw there.',
    points: [
      'I automated 80+ end-to-end UI tests, taking regression testing from 3 weeks to 1.',
      'Our automation platform was slow to search, so I built a scraper and a Chrome extension that let QAs and managers filter test cases and read their steps.',
      'I also designed and built payment-validation tooling from scratch.',
    ],
    stack: 'Java, Selenium, Python, JavaScript, Vue.js, Chrome extensions, AWS Lambda, SQL',
  },
]

export const pattern = 'A habit you’ll see below: I look for gaps nobody is covering and take them on. On class projects that meant picking up the parts nobody wanted, which usually ended with me leading.'

type Project = { name: string; year: string; text: string; stack: string; image?: string; gallery?: string[]; link?: string }

export const projects: Project[] = [
  { name: 'Lia', year: '2020', gallery: ['lia', 'lia-group', 'lia-share', 'lia-contact', 'lia-schedule'], link: 'https://play.google.com/store/apps/details?id=com.j.lia',
    text: 'A scheduled check-in app with deep-link invites, push notifications and photo sharing. I built it for my own and my family’s use, then released it on the Play Store, where it got about 200 downloads.', stack: 'React Native, Firebase, Cloud Functions' },
  { name: 'Spotify group sessions', year: '2020', image: 'flamingo', link: 'https://github.com/Jaja0624/470spotify',
    text: 'A team course project for listening to Spotify together. As lead developer, I built its core feature, live sessions: each one copies a chosen playlist into a new collaborative playlist, and Socket.IO rooms relay play, pause, skip and seek to every listener’s own Spotify player, with join, leave and disconnect handling.', stack: 'React, TypeScript, Express, Socket.IO, PostgreSQL, Spotify Web Playback SDK' },
  { name: 'Cradle', year: '2019', image: 'cradle',
    text: 'Patient management on web and Android for a non-profit. Offline Android clients could still reach the web app over SMS.', stack: 'Java, Spring Boot, MySQL, Vue, Twilio' },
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

export const skills =
  'I’m comfortable across the whole stack, and happiest designing frontends in TypeScript and React for multi-tenant products, with AI tools as part of how I work and Go on the backend. I’ve also worked with React Native, Python, Node.js, REST and GraphQL APIs, HTML5, CSS, SQL (MySQL, PostgreSQL), NoSQL (Firebase, MongoDB), AWS, Docker, Kubernetes, Git, Linux and CI/CD.'
