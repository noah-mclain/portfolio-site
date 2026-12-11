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
    hook: 'Iron Man had one. We started building ours.',
    period: 'Feb 2025 → on hold',
    description:
      'Our DEPI graduation project, built by a team of four: a desktop assistant with speech, intent, image generation, and text and code generation. I built the text and code generation side and the desktop app.',
    highlights: [
      'Built a LoRA fine-tuning pipeline for DeepSeek-Coder 6.7B and FLAN-UL2; the runs never fully finished',
      'Built the desktop app: React front end, Flask back end, wrapped with PyWebView',
    ],
    keyPoints: ['Built a **LoRA fine-tuning pipeline** for **DeepSeek-Coder** and **FLAN-UL2**', 'Built the **desktop app** in **React** and **Flask**'],
    tech: ['Python', 'Hugging Face', 'DeepSeek-Coder', 'DeepSpeed', 'React', 'Flask'],
    skills: ['Python', 'LLMs', 'NLP', 'Deep Learning', 'Hugging Face Transformers', 'React'],
    status: 'on-hold',
    image: jarvis,
    repo: 'https://github.com/noah-mclain/Jarvis-AI-Assistant',
    writeup: [
      {
        heading: 'What it was',
        paragraphs: [
          'Jarvis was our graduation project for DEPI, with a full submission and a presentation day where we got feedback on it. The idea was a desktop assistant in the spirit of Iron Man’s Jarvis, made of separate parts that one app ties together.',
          'We were a team of four and each of us took one part: speech, working out what you are asking for, image generation, and text and code generation. Text and code generation was mine.',
        ],
      },
      {
        heading: 'My part: text and code generation',
        paragraphs: [
          'I built the pipeline to fine-tune DeepSeek-Coder 6.7B for code with LoRA, using Unsloth and DeepSpeed, plus a trainer for FLAN-UL2 on text. Around it went the less glamorous parts: preprocessing and streaming the datasets, syncing them through Google Drive, scripts for training on Paperspace A6000 machines, logging to Weights & Biases, and a DS-1000 benchmark for the code model.',
          'The runs never fully finished. They kept crashing, and most of my time went into debugging them. We did run evaluations, but I believe some of them ran on training data and not only on held-out test data, so I don’t treat those numbers as a real result.',
        ],
      },
      {
        heading: 'The desktop app',
        paragraphs: [
          'I also built the desktop app the parts plug into: a React and TypeScript front end with Tailwind, a Flask back end, wrapped as a desktop window with PyWebView. I did the UI, added the image generation button and connected the app to the models.',
        ],
        figures: [{ src: jarvisOutput, caption: 'An image from the assistant’s image model, which a teammate built.' }],
      },
      {
        heading: 'Why it is on hold',
        paragraphs: [
          'After DEPI we all went into finals. My teammates graduated and started work, and I went into my final year of university and my graduation project, so Jarvis went on hold. I fully expect to come back to it as a passion project.',
        ],
      },
    ],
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
      'A deep learning course project, built by a team of five: we rebuilt Chicken Invaders from scratch in Pygame, then trained a reinforcement learning agent to play it.',
    highlights: [
      'Rebuilt Chicken Invaders from scratch in Pygame, with the original sprites cut into animations',
      'Deep Q-network agent in TensorFlow, trained on the game’s state',
    ],
    keyPoints: ['Rebuilt **Chicken Invaders** from scratch in **Pygame**', '**Deep Q-network** agent in **TensorFlow**, trained on game state'],
    tech: ['Python', 'Pygame', 'TensorFlow', 'NumPy'],
    skills: ['Python', 'Reinforcement Learning', 'Deep Learning', 'TensorFlow', 'NumPy'],
    status: 'shipped',
    image: fera5Invaders,
    repo: 'https://github.com/noah-mclain/fera5-invaders',
    writeup: [
      {
        heading: 'The brief',
        paragraphs: [
          'This was for our deep learning course. The brief was to train a model with reinforcement learning to play a game. We could use a game that already existed in Pygame or build one ourselves. The one we wanted was Chicken Invaders, and it had no Pygame version, so we rebuilt it from start to finish. Fera5 is Egyptian Arabic for chickens.',
        ],
      },
      {
        heading: 'Rebuilding the game',
        paragraphs: [
          'We wanted it as close to the original as we could get. I searched the internet for the original sprites and broke the sheets down frame by frame so they would play as proper animations.',
          'We were a team of five. My part of the game was the main game loop, the player and laser logic, collisions and the score, the eggs the chickens drop and their breaking animation, the power-up sprites and animation, and XP that brings back lives.',
        ],
      },
      {
        heading: 'The agent',
        paragraphs: [
          'The agent is a deep Q-network in TensorFlow. It sees the positions of the player, the chickens, their eggs and the lasers. It gains reward for hitting chickens and catching food, and loses it for getting hit by an egg, for dying and for missed shots. It learns from a memory of past moves, explores at random at first and relies more on what it has learned as it goes. You can watch it from the menu with Play as AI.',
          'It got better for a couple of rounds, then always ended up in a corner, shooting from there. We joked that it was scared and hiding. We added a penalty for staying near the edges and a small pull toward the centre of the screen.',
        ],
      },
      {
        heading: 'Looking back',
        paragraphs: [
          'Honestly, we were all more impressed with the game than with the model. The agent was pretty stupid, but we loved it anyway. Our section engineer was impressed with how close we got to the original in the time we had. It was a really fun project.',
        ],
      },
    ],
  },
  {
    name: 'Trivia Game',
    tagline: 'Real-time multiplayer trivia',
    hook: 'Real-time multiplayer trivia.',
    period: 'Apr – May 2024',
    description:
      'An Advanced Programming course project, built by a team of four: a JavaFX trivia game with single-player and multiplayer rooms, backed by a MySQL database on AWS.',
    highlights: [
      'Multiplayer rooms through a shared MySQL database on Amazon RDS',
      'Built most of the JavaFX screens and styling, and got hosting a game working',
    ],
    keyPoints: ['**Multiplayer rooms** through a shared **MySQL** database on **AWS**', 'Most of the **JavaFX** screens, and hosting a game'],
    tech: ['Java', 'JavaFX', 'AWS', 'SQL'],
    skills: ['Java', 'AWS', 'SQL'],
    status: 'shipped',
    image: triviaGame,
    repo: 'https://github.com/noah-mclain/trivia_game',
    writeup: [
      {
        heading: 'The course',
        paragraphs: [
          'This was for our Advanced Programming course, where we were learning Java and JavaFX. We were a team of four, and we built a trivia game you can play alone or with friends.',
        ],
      },
      {
        heading: 'How it plays',
        paragraphs: [
          'You sign up or log in, then pick single-player or multiplayer. In single-player you choose a genre and answer questions against a countdown. In multiplayer one player hosts a room and picks the category, and the others join it. Their games check the room every couple of seconds and start when the host does. The waiting room has a chat with typing notices, and there are sound effects throughout.',
          'Accounts, rooms, questions and scores all live in a MySQL database on Amazon RDS, which is how players on different machines end up in the same game. It ran on our university’s free student tier, and the database has since been shut down.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'I built most of the interface: the login, player-select, genre-select, waiting-room, question and score screens, with the styling and colours to match. I also added the questions and got hosting a multiplayer game working, right at the end.',
        ],
      },
      {
        heading: 'Looking back',
        paragraphs: [
          'The database address and password sat right in the code. That was fine for a class project on a database that no longer exists, but it is the first thing I would change today.',
        ],
      },
    ],
  },
  {
    name: 'SCLPL Editor',
    tagline: 'Custom code editor with lexer & parser',
    hook: 'We built our own programming language, then an editor for it.',
    period: 'Nov 2024 – Feb 2025',
    description:
      'A Structure of Programming Languages course project, built by a team of four: our own small language, SCLPL, with a lexer and parser written from scratch and a multi-tab editor that draws the syntax tree.',
    highlights: [
      'Lexer and parser for SCLPL written from scratch, with no parsing library',
      'Multi-tab editor with syntax highlighting that draws each file’s syntax tree',
    ],
    keyPoints: ['Hand-rolled **lexer** and **parser** for the SCLPL language', 'Multi-tab editor with **syntax highlighting** and AST views'],
    tech: ['Python', 'Tkinter', 'Pillow', 'Graphviz', 'Pytest'],
    skills: ['Python', 'Problem Solving'],
    status: 'shipped',
    image: sclplEditor,
    repo: 'https://github.com/catsdisownedz/Text-Editor',
    writeup: [
      {
        heading: 'The course',
        paragraphs: [
          'This was for our Structure of Programming Languages course. We were a team of four, and instead of only studying how languages are read, we made a small one, SCLPL (said like “scalpel”), and an editor to write it in.',
        ],
      },
      {
        heading: 'The language',
        paragraphs: [
          'SCLPL has ints, chars, strings and arrays, assignments including compound ones like +=, arithmetic, while and for loops, conditions, and increments. We wrote its grammar out in BNF first, then built the pipeline from scratch with no parsing library: a lexer that breaks the text into tokens, and a parser that checks them against the grammar and builds a syntax tree.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'I wrote the parser and the syntax tree, including drawing the tree as an image with Graphviz, so you can see exactly how the editor read your code. I also worked on how the editor handles its tabs.',
        ],
        figures: [{ src: sclplAst, caption: 'The syntax tree the editor draws for a parsed file.' }],
      },
      {
        heading: 'The editor',
        paragraphs: [
          'The editor is a Tkinter desktop app with tabs, syntax highlighting, a word and line counter, and a run button that parses the file and draws its tree. Pytest tests cover the lexer and parser. We planned for it to detect other languages on its own too, but that only got as far as a placeholder.',
        ],
      },
    ],
  },
  {
    name: 'OverClocked',
    tagline: 'System monitoring & optimization',
    hook: 'Know what your machine is really doing.',
    period: 'Dec 2024 – Feb 2025',
    description:
      'An Operating Systems course project, built as a pair: Bash scripts that collect system metrics into SQLite, with reports, live graphs and a Zenity GUI. Runs in Docker on Linux.',
    highlights: [
      'Metric collection scripts for Linux and macOS, stored in SQLite',
      'Docker image works on Linux; the macOS version never fully worked in Docker',
    ],
    keyPoints: ['**Metric collection** in **Bash** for Linux and macOS, stored in **SQLite**', 'Reports, **live graphs** and a **Zenity** GUI, in **Docker** on Linux'],
    tech: ['Bash', 'Python', 'Zenity', 'Docker'],
    skills: ['Python', 'Linux', 'Docker'],
    status: 'shipped',
    image: overclocked,
    repo: 'https://github.com/noah-mclain/OverClocked',
    writeup: [
      {
        heading: 'The course',
        paragraphs: [
          'OverClocked was a pair project for our Operating Systems course: a tool that watches what your machine is doing and reports on it.',
        ],
      },
      {
        heading: 'What it does',
        paragraphs: [
          'Bash scripts read the system every ten seconds: CPU use and temperature, RAM, disk space, GPU, network traffic sent and received, and the average time processes wait. Each reading goes into a SQLite database. From there it can draw live graphs and generate HTML and Markdown reports, and a set of Zenity dialogs gives it a simple GUI.',
          'The chart at the top of this page uses real readings from OverClocked’s database on 22 December 2024, redrawn in this site’s colours.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'I wrote most of it: the Linux and macOS collection scripts, the SQLite storage, the report generation, the live graph and the Zenity GUI. My partner added the alerts, the GPU graphs and parts of the database and graphing code.',
        ],
      },
      {
        heading: 'Docker',
        paragraphs: [
          'We packaged it in Docker so it would run the same way anywhere. On Linux it does. macOS never fully worked, because running macOS tooling inside a container was far more painful than we expected.',
        ],
      },
    ],
  },
  {
    name: 'Oribu',
    tagline: 'AI-powered facial recognition',
    hook: 'A Siamese network that looks for wanted faces on a webcam.',
    period: 'Jan – Feb 2023',
    description:
      'My first ever project, built by a team of six: a webcam face recognition system that compares faces against a set of wanted people with a Siamese network, and can text an alert.',
    highlights: [
      'Siamese network comparing a webcam face against each wanted person',
      'Twilio SMS alerts, sent by hand; they were never wired to a match',
    ],
    keyPoints: ['**Siamese network** comparing webcam faces against a wanted list', '**Twilio SMS** alerts, triggered by hand'],
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Kivy', 'Twilio API'],
    skills: ['Python', 'Computer Vision', 'Deep Learning', 'OpenCV'],
    status: 'shipped',
    repo: 'https://github.com/catsdisownedz/Oribu',
    writeup: [
      {
        heading: 'My first project',
        paragraphs: [
          'Oribu was my first ever project, a course project at AAST built by a team of six. The idea: a camera that watches faces and recognises anyone on a list of wanted people.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'It first detects a face on the webcam and saves a few shots of it. Those shots are then compared with each wanted person’s photos by a Siamese network: two copies of the same convolutional network turn each image into features, and the model judges from the distance between them whether the two faces match. If nobody matches, the shots are deleted. If someone does, they are saved to that person’s folder.',
          'We built it in TensorFlow and OpenCV. We did measure how well it matched faces, but I don’t remember the numbers and they are not in the repo, so I won’t guess at them.',
        ],
      },
      {
        heading: 'My part',
        paragraphs: [
          'I wrote the image collection and the split into training and test data, and the small Kivy app that shows an alert. The alert could also go out as a text message through Twilio, and it did send, but we triggered it by hand: the app was never connected to an actual match.',
        ],
      },
    ],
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
