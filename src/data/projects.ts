import financialReports from '@/assets/projects/financial-reports-analysis.webp';
import financialReportsSource from '@/assets/projects/financial-reports-source.webp';
import payramid from '@/assets/projects/payramid.webp';
import payramidLanding from '@/assets/projects/payramid-landing.webp';
import pixelParadise from '@/assets/projects/pixel-paradise-guest.webp';
import jarvis from '@/assets/projects/jarvis.webp';
import jarvisOutput from '@/assets/projects/jarvis-output.webp';
import overclocked from '@/assets/projects/overclocked.webp';
import sclplAst from '@/assets/projects/sclpl-ast.webp';
import fera5Invaders from '@/assets/projects/fera5-invaders.webp';
import triviaGame from '@/assets/projects/trivia-game.webp';
import sclplEditor from '@/assets/projects/sclpl-editor.webp';
import type { Project } from '@/types';

/**
 * Ordered newest first; projects from the same stretch are ranked by how
 * much they show off.
 */
export const projects: Project[] = [
  {
    name: 'Financial Reports Analysis',
    tagline: 'Source-linked financial statement analysis',
    hook: 'Every figure links back to the page it came from.',
    period: 'Sept 2026 → present',
    description:
      'A local app that takes annual or interim financial-report PDFs, finds and extracts the statement pages, and computes metrics with deterministic Decimal rules. Every figure links to a highlighted region of its source page, and anything that fails an identity check is held for review rather than shown as verified.',
    highlights: [
      'Statement page location, PDF conversion with provenance, and period, currency and scale structuring',
      'Deterministic Decimal metrics with accounting identity checks and plain-language review reasons',
      'Evaluation gates split by issuer, plus native and Docker run profiles',
    ],
    keyPoints: ['Finds statement pages in report PDFs and keeps **provenance** for every figure', '**Deterministic Decimal** metrics with accounting identity checks'],
    tech: ['Python', 'FastAPI', 'Docling', 'MLX', 'Docker'],
    skills: ['Python', 'Machine Learning', 'LLMs', 'Docker', 'REST APIs'],
    status: 'ongoing',
    spotlight: true,
    image: financialReports,
    repo: 'https://github.com/noah-mclain/financial-reports-analysis-model',
    writeup: [
      {
        heading: 'Why I built it',
        paragraphs: [
          'This started as a technical interview task: build something that reads a company’s financial report and analyses it. The demo was meant to be live, with someone uploading any English report they found online and watching it run.',
          'It ended up teaching me far more than the brief asked for. I learned how financial statements are actually put together, and where AI and ML help in analysing them and where they really shouldn’t be trusted on their own. That matters beyond this project: we hope to bring this kind of analysis into Payramid as a future update.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'A report goes through four stages. First the app finds the statement pages, using their titles and how dense they are with numbers, with no rules written for any particular company. Then Docling converts those pages and keeps track of where every figure came from. Next it works out the periods, currency, scale and line labels. Finally it computes the metrics with fixed Decimal arithmetic, and the summary is filled into a checked template. No language model writes the summary.',
          'It runs natively on an Apple Silicon Mac, or under Docker Compose on any machine. Scanned reports go through OCR first. So far I have only checked a scanned report end to end once, in the Docker setup.',
        ],
        figures: [{ src: financialReportsSource, caption: 'Each figure opens its source page with the region outlined.' }],
      },
      {
        heading: 'Right, or visibly unsure',
        paragraphs: [
          'The one rule I held the whole design to: on a report it has never seen, the app either shows figures that pass their own checks, or it shows what it extracted, marks what failed and says why. The checks are the accounting ones: the balance sheet has to balance, subtotals have to add up, and the scale has to make sense.',
          'Anything that fails is held for review with a plain-language reason. A partial summary only states the metrics that passed on their own, and it says what it left out.',
        ],
      },
      {
        heading: 'How it scored',
        paragraphs: [
          'I split the reports by company into training, test and blind sets, so the scores come from companies I never tuned against. On the test set (36 English reports from 25 companies), none of the runs failed, 24 reports passed the accounting checks, and all 9 reports with a text layer finished within a minute.',
          'All 36 were still held for review. It is not a production tool and I would not call it accurate in general. What it does reliably is show which figures it could not confirm.',
        ],
      },
      {
        heading: 'What was hard',
        paragraphs: [
          'OCR, by a long way. I needed an engine strong enough for English reports that could also cope with Arabic, and finding one was a challenge on its own. On top of that, statements vary a lot in quality: scans, layouts and print that all need their own tweaks. Dealing with that was a struggle and a half.',
          'It isn’t finished. The scored scope is English for now, and reports that are mainly in Arabic are turned down with a reason rather than guessed at. Arabic support is what I’m still working on.',
        ],
      },
    ],
  },
  {
    name: 'Payramid',
    tagline: 'Blockchain payroll for Egypt',
    hook: 'Payroll for Egyptian businesses, recorded on a blockchain ledger.',
    period: 'Sept 2025 → present',
    description:
      'My graduation project, built by a team of four: a payroll platform for Egyptian businesses that records salary payments on a Hyperledger Fabric ledger, so a payment record can’t be quietly changed later. It is designed around Egypt’s payment channels, but the connections to them are not built yet.',
    highlights: [
      'Salary payment records on a blockchain ledger, with each settlement timed against its payment channel’s target',
      'Designed to reach employees without a smartphone by SMS; the SMS code is written but not yet tested with a real provider',
      'Authored the platform’s SRS and formal test documentation, from requirements through verification',
    ],
    keyPoints: ['Salary payment records on a **Hyperledger Fabric** ledger', 'Designed to reach employees **without a smartphone** by SMS'],
    tech: ['Go', 'TypeScript', 'Blockchain', 'Docker'],
    skills: ['Go', 'TypeScript', 'Hyperledger Fabric', 'Docker', 'REST APIs', 'Technical Documentation'],
    status: 'ongoing',
    featured: true,
    spotlight: true,
    image: payramidLanding,
    writeup: [
      {
        heading: 'What it is',
        paragraphs: [
          'Payramid is my graduation project, built by a team of four. It is a payroll platform for Egyptian businesses that records salary payments on a blockchain ledger, so a payment record can’t be quietly changed after the fact.',
          'It is still in progress. This post covers what exists today and says plainly what doesn’t yet.',
        ],
      },
      {
        heading: 'How it fits together',
        paragraphs: [
          'A React and Vite front end talks to a Node and Express API, with PostgreSQL through Prisma for the app’s data. Payroll records are written to a Hyperledger Fabric network by Go chaincode. Employees get wallets through Privy, which means Payramid never holds their keys.',
          'Employers register, enroll for a certificate, and then submit payroll batches as CSV files. Signing each batch is implemented but not switched on yet, because no client signs batches so far.',
        ],
        figures: [{ src: payramid, caption: "The app's sign-in screen." }],
      },
      {
        heading: 'My part: the chaincode',
        paragraphs: [
          'One teammate and I worked on the backend and the chaincode. My main part was the chaincode, and whenever it changed I adjusted or added to the APIs to match.',
          'The chaincode is where a payroll batch gets checked before it is written to the ledger. I added locks per employer and per wallet, so two batches can’t update the same balances at once. Pay periods are validated in Cairo time, including the daylight-saving change. Each batch carries a sequence number and a hash of its contents, so the same batch can’t be submitted twice, and its declared total has to match its rows. An employer whose totals keep failing to match gets the batch quarantined for review. Rows that fail are stored with the batch, so a retry batch can be built from just those. I also wired certificate identity into the chaincode, so only the right roles can change state, and split settlement into a start and a completion step.',
        ],
      },
      {
        heading: 'HR and payroll',
        paragraphs: [
          'I worked a lot on the HR side: adding employees one by one or in bulk from a CSV or Excel sheet, departments and job history, and keeping HR users inside their own organisation. National ID, tax card and IBAN are stored encrypted, and revealing one is logged. Changes to budgets, salaries, payouts and payroll are written to an audit log, and personal data is masked in the API’s logs.',
          'Payroll works out gross to net using Egypt’s statutory rules, versioned by the date they take effect, including the 2026 social insurance wage band. A payroll run stays a draft until it is locked.',
          'Attendance is still a stub: the HR system’s attendance feed isn’t built yet, so for now attendance is generated per employee and the payroll maths runs on that.',
        ],
      },
      {
        heading: 'Tracking every settlement',
        paragraphs: [
          'Each settlement on the ledger has two timestamps, one when it starts and one when it completes, and once it completes it can’t be reopened. A check runs every minute and compares each payment against the target for its payment channel: 30 seconds for InstaPay, 60 for Meeza, four hours for cash-out. Business hours are counted in Cairo time, without weekends or Central Bank holidays for the channels that follow the calendar. Any payment that misses its target is logged and reported per channel.',
          'To be clear about where this stands: the connections to InstaPay, Meeza and the other payment channels are not built yet, because moving real money over them needs the Central Bank’s regulatory sandbox and a partner bank first. The tracking is ready, but no real money moves through it today.',
        ],
      },
      {
        heading: 'Without a smartphone',
        paragraphs: [
          'Not every employee has a smartphone or a banking app, so the platform is designed to reach them by SMS too. I wrote the SMS service, and it records honestly how far each message got: not sent, handed to the provider, or confirmed on the phone. It runs in a dry-run mode by default and hasn’t been tried against a real SMS provider yet.',
        ],
      },
      {
        heading: 'Deployment and debugging',
        paragraphs: [
          'The deployment was mine. I wrote a one-shot script that sets the whole stack up on a virtual machine and runs tests once it is up, and a hardened Docker Compose setup for demos with the security checks switched on. The chaincode now redeploys whenever its package changes, not only when its version number does.',
          'A lot of my time went into debugging the integration: Fabric’s TLS certificates and block data, setup scripts that work on macOS, Linux and Windows through WSL, a stale database client baked into a Docker image, and getting the integration tests to run in CI against a simulated ledger.',
        ],
      },
      {
        heading: 'Requirements first',
        paragraphs: [
          'I wrote the whole thesis and the software requirements specification myself. The specification has 106 requirements, 54 functional and 52 non-functional. The thesis also narrows what version 1.0 covers: the offline SMS channel and a Kafka event bus are deferred to future work, and moving real money over InstaPay, Meeza and ACH waits on the Central Bank’s regulatory sandbox and a partner bank. In December 2026 I re-audited the code against every requirement in that scope and ran every test suite we have, including against a live Fabric network. It comes to about 59 percent of the in-scope requirements we can verify from the code. I wrote down the evidence for each one, along with the places where the code doesn’t yet match what the thesis describes. An earlier count said 75 percent, but it had been measured against the wrong list, so we withdrew it.',
          'Payramid placed 2nd at FinTech Got Talent 2026 and 3rd at the Arab FinTech Challenge 2026.',
        ],
      },
    ],
    repo: 'https://github.com/Payramid/payramid.github.io',
    site: 'https://payramid.github.io/',
  },
  {
    name: 'Jarvis AI Assistant',
    tagline: 'Modular multimodal AI assistant',
    hook: 'Iron Man had one. Now I do too.',
    period: 'Feb 2025 → on hold',
    description:
      'A Jarvis-style assistant with code generation, image captioning, and voice interaction. Supports prompt-based instruction tuning and custom toolchains for autonomous task execution.',
    highlights: [
      'Fine-tuned DeepSeek-Coder and FLAN-UL2 for multimodal encoder-decoder workflows',
      'Integrated NLP, Whisper-based speech recognition, and intelligent agent orchestration',
    ],
    keyPoints: ['Fine-tuned **DeepSeek-Coder** and **FLAN-UL2** for multimodal workflows', '**Whisper** speech recognition and **agent orchestration**'],
    tech: ['Python', 'DeepSeek-Coder', 'FLAN-UL2', 'HuggingFace', 'Whisper'],
    skills: ['Python', 'LLMs', 'NLP', 'Speech Recognition', 'Deep Learning', 'Hugging Face Transformers'],
    status: 'on-hold',
    image: jarvis,
    gallery: [{ src: jarvisOutput, caption: 'An image generated by the assistant\'s image model (gui branch).' }],
    repo: 'https://github.com/noah-mclain/Jarvis-AI-Assistant',
  },
  {
    name: 'Pixel Paradise',
    tagline: 'Retro arcade gaming website',
    hook: 'Your childhood arcade, minus the quarters.',
    period: 'May 2024 – Feb 2025',
    description:
      'A retro-styled web arcade with playable games wrapped in a handcrafted pixel-art interface. Built with a small team; I was a core developer across gameplay and site features.',
    highlights: [
      'Playable arcade games running in the browser',
      'Full-stack build with accounts and score tracking',
    ],
    keyPoints: ['**Playable arcade games** running in the browser', 'Full-stack build with **accounts** and **score tracking**'],
    tech: ['JavaScript', 'PHP', 'HTML', 'CSS', 'Python'],
    skills: ['JavaScript', 'PHP', 'Python', 'Team Collaboration'],
    status: 'shipped',
    spotlight: true,
    image: pixelParadise,
    repo: 'https://github.com/catsdisownedz/Pixel-Paradise',
    writeup: [
      {
        heading: 'The idea',
        paragraphs: [
          'This was our web programming course project, but the idea was ours. We all loved the retro games we used to play in arcades, and so do plenty of older people, so we wanted a place where anyone could play them again in a browser.',
        ],
      },
      {
        heading: 'What is in it',
        paragraphs: [
          'Pixel Paradise is a retro arcade you play in the browser. The home page links to seven games: Pac-Man, Snake, Pong, Mario Bros, Flappy Bird, Breakout and Tetris, each with a short video preview.',
          'You can sign up, log in or just play as a guest. Scores are saved to a MySQL database, a leaderboard shows the top three for each game, and your level goes up with your total score across all of them.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'We were a team of four. I worked on the home page, built the Mario Bros game screens (title, level and game over), and made Pong in both single-player and two-player modes.',
        ],
      },
      {
        heading: 'Looking back',
        paragraphs: [
          'It runs on XAMPP: drop it into htdocs, start Apache and MySQL, and play. It was built as a fun team project, not a hardened product. Passwords, for one, are stored and checked as plain text, which I would do very differently today.',
        ],
      },
    ],
  },
  {
    name: 'Fera5 Invaders',
    tagline: 'RL agent in an arcade shooter',
    hook: 'An arcade shooter with an agent that learns to play it.',
    period: 'Nov 2024 – Feb 2025',
    description:
      'An arcade-style space shooter where an AI component learns to play the game using reinforcement learning. Players fend off waves of invaders alongside (or against) the agent.',
    highlights: [
      'Reinforcement learning agent trained on game state',
      'Custom Pygame engine with TensorFlow + PyTorch experimentation',
    ],
    keyPoints: ['**Reinforcement learning** agent trained on game state', 'Custom **Pygame** engine with TensorFlow and PyTorch experiments'],
    tech: ['Python', 'Pygame', 'TensorFlow', 'PyTorch', 'NumPy'],
    skills: ['Python', 'Reinforcement Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NumPy'],
    status: 'shipped',
    image: fera5Invaders,
    repo: 'https://github.com/noah-mclain/fera5-invaders',
  },
  {
    name: 'Trivia Game',
    tagline: 'Real-time multiplayer trivia',
    hook: 'Real-time multiplayer trivia.',
    period: 'Apr 2024 – Feb 2025',
    description:
      'A JavaFX trivia game with single-player and real-time multiplayer modes: hosted rooms, live chat with typing indicators, audio cues, and scores synced through an AWS-hosted database.',
    highlights: [
      'Real-time multiplayer rooms backed by a shared AWS database',
      'Waiting room with live chat, typing indicators, and sound design',
    ],
    keyPoints: ['Real-time **multiplayer rooms** backed by a shared **AWS** database', 'Waiting room with **live chat** and typing indicators'],
    tech: ['Java', 'JavaFX', 'AWS', 'SQL'],
    skills: ['Java', 'AWS', 'SQL'],
    status: 'shipped',
    image: triviaGame,
    repo: 'https://github.com/noah-mclain/trivia_game',
  },
  {
    name: 'SCLPL Editor',
    tagline: 'Custom code editor with lexer & parser',
    hook: 'We built our own programming language, then an editor for it.',
    period: 'Nov 2024 – Feb 2025',
    description:
      'A full lexical and syntax analysis pipeline supporting a custom toy language (SCLPL) for educational tooling. Multi-tab IDE with automatic language recognition and syntax highlighting.',
    highlights: [
      'Hand-rolled lexer and parser for the SCLPL language',
      'Multi-tab editor with syntax highlighting and AST visualization',
    ],
    keyPoints: ['Hand-rolled **lexer** and **parser** for the SCLPL language', 'Multi-tab editor with **syntax highlighting** and AST views'],
    tech: ['Python', 'Tkinter', 'Pillow', 'Graphviz', 'Pytest'],
    skills: ['Python', 'Problem Solving'],
    status: 'shipped',
    image: sclplEditor,
    gallery: [{ src: sclplAst, caption: 'The syntax tree the editor draws for a parsed file.' }],
    repo: 'https://github.com/catsdisownedz/Text-Editor',
  },
  {
    name: 'OverClocked',
    tagline: 'System monitoring & optimization',
    hook: 'Know what your machine is really doing.',
    period: 'Dec 2024 – Feb 2025',
    description:
      'A cross-platform system monitoring tool that captures hardware and software performance metrics with logging and visualization. Containerized for repeatable deployment.',
    highlights: [
      'Cross-platform metric collection (Ubuntu + macOS)',
      'Containerized with Docker for repeatable deployment',
    ],
    keyPoints: ['Cross-platform **metric collection** on Ubuntu and macOS', 'Containerized with **Docker** for repeatable deployment'],
    tech: ['Bash', 'Python', 'Zenity', 'Docker'],
    skills: ['Python', 'Linux', 'Docker'],
    status: 'shipped',
    image: overclocked,
    repo: 'https://github.com/noah-mclain/OverClocked',
  },
  {
    name: 'Oribu',
    tagline: 'AI-powered facial recognition',
    hook: 'A Siamese network that spots flagged faces and raises the alarm.',
    period: 'Jan – Jul 2023',
    description:
      'My first ever project: a facial recognition system built around a Siamese Neural Network for criminal detection. Uses contrastive loss for high-accuracy one-shot face verification with real-time SMS alerts.',
    highlights: [
      'One-shot face verification with contrastive Siamese architecture',
      'Real-time recognition pipeline with Twilio SMS alerts on match',
    ],
    keyPoints: ['One-shot **face verification** with a contrastive Siamese network', 'Real-time recognition with **Twilio SMS** alerts on a match'],
    tech: ['Python', 'OpenCV', 'Siamese NN', 'Twilio API'],
    skills: ['Python', 'Computer Vision', 'Deep Learning', 'OpenCV'],
    status: 'shipped',
    repo: 'https://github.com/catsdisownedz/Oribu',
  },
];

/** Stable URL fragment for each project's archive post. */
export const slug = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** A project gets a write-up page, and links to it, only once its post has sections. */
export const hasPost = (project: Project): boolean => Boolean(project.writeup?.length);

/** Projects with a write-up, in archive order; post-to-post navigation walks this list. */
export const postProjects: Project[] = projects.filter(hasPost);

/** Home-page picks, in display order. */
export const spotlightProjects: Project[] = [
  projects.find((p) => p.name === 'Financial Reports Analysis')!,
  projects.find((p) => p.name === 'Payramid')!,
  projects.find((p) => p.name === 'Pixel Paradise')!,
];
