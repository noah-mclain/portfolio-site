import financialReports from '@/assets/projects/financial-reports.webp';
import payramid from '@/assets/projects/payramid.webp';
import pixelParadise from '@/assets/projects/pixel-paradise.webp';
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
    period: 'Sept – Oct 2026',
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
    status: 'shipped',
    spotlight: true,
    image: financialReports,
    repo: 'https://github.com/noah-mclain/financial-reports-analysis-model',
  },
  {
    name: 'Payramid',
    tagline: 'Blockchain payroll for Egypt',
    hook: 'Blockchain payroll for Egypt, from attendance to payslips.',
    period: 'Sept 2025 → present',
    description:
      'My graduation project: a blockchain-based payroll platform that lets employers pay salaries instantly over Egypt’s national payment rails, with verifiable payment records, designed to work within local banking regulation.',
    highlights: [
      'Instant salary disbursement with tamper-evident, verifiable payment records',
      'Inclusive by design: salary access works even without a smartphone or banking app',
      'Authored the platform’s SRS and formal test documentation, from requirements through verification',
    ],
    keyPoints: ['Instant salary disbursement with **verifiable payment records**', 'Salary access works **without a smartphone** or banking app'],
    tech: ['Go', 'TypeScript', 'Blockchain', 'Docker'],
    skills: ['Go', 'TypeScript', 'Hyperledger Fabric', 'Docker', 'REST APIs', 'Technical Documentation'],
    status: 'ongoing',
    featured: true,
    spotlight: true,
    image: payramid,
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

/** Home-page picks, in display order. */
export const spotlightProjects: Project[] = [
  projects.find((p) => p.name === 'Financial Reports Analysis')!,
  projects.find((p) => p.name === 'Payramid')!,
  projects.find((p) => p.name === 'Pixel Paradise')!,
];
