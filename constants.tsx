
import React from 'react';
import { Project, Skill, Hobby } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'typography',
    title: 'Typo-graphy',
    shortDesc: 'A typographic exploration with bold colors.',
    longDesc: 'Type investigates how we perceive digital typography. By distorting letterforms and applying high-contrast color combination, this project seeks to evoke a sense of feeling through sight alone. It pushes the boundaries of readability versus emotion.',
    image: 'https://i.ibb.co/GQmBLdtS/T-S-PLAY-3.png',
    gallery: [
      'https://i.ibb.co/ns0yHbkM/T-S-PLAY-2.png',
      'https://i.ibb.co/8D4QcCgy/T-S-PLAY-4.png',
      'https://i.ibb.co/svgd148n/T-S-PLAY-5.png'
    ],
    tags: ['Typography', 'Visual Design', 'Experimental'],
    role: 'Lead Designer',
    year: '2025'
  },
  {
    id: 'character-design',
    title: 'Charachter Design',
    shortDesc: 'Six original characters designed for storytelling.',
    longDesc: 'This character design project explores how form, expression, and styling contribute to narrative depth. Six original characters were created as part of a storytelling assignment, each with distinct visual traits and personalities. The designs focus on silhouette, emotion, and subtle details that hint at backstory, allowing each character to exist beyond a single frame.',
    image: 'https://i.ibb.co/tpCS01qf/Visual-transformaion-1.png',
    gallery: [
      'https://i.ibb.co/N2sp82xZ/Untitled-design-29.png',
      'https://i.ibb.co/vCqsZKzX/Untitled-design-30.png',
      'https://i.ibb.co/gLPHfP1q/Untitled-design-31.png'

    ],
    tags: ['Character Design', 'Storytelling', 'Illustration'],
    role: 'Designer',
    year: '2025'
  },
  {
    id: 'illustration',
    title: 'Illustrative Story',
    shortDesc: 'An illustrated book exploring visual storytelling.',
    longDesc: 'This project is a personal illustration exercise developed as a book, where imagery carries the narrative forward without relying heavily on text. Each illustration is designed to feel like a moment paused in time, allowing the reader to interpret emotion, pace, and meaning visually. The focus lies in atmosphere, composition, and continuity across pages.',
    image: 'https://i.ibb.co/xqMH0mmB/T-S-PLAY-6.png',
    gallery: [
      'https://i.ibb.co/XZ78nGCM/T-S-PLAY-7.png',
      'https://i.ibb.co/kVYdkfKN/T-S-PLAY-8.png',
      'https://i.ibb.co/4RPPYYGP/T-S-PLAY-9.png'
    ],
    tags: ['Illustration', 'Storytelling', 'Editorial'],
    role: 'Illustrator',
    year: '2025'
  },
  {
    id: 'branding',
    title: 'Credible Core',
    shortDesc: 'Brand identity for a modern financial advisory.',
    longDesc: 'Credible Core is a branding exploration for a financial advisory startup focused on trust, clarity, and long-term thinking. The identity balances restraint and confidence, using structured layouts, refined typography, and a muted palette to communicate stability without feeling rigid. The project reflects the idea that credibility is built quietly — through consistency, transparency, and thoughtful design.',
    image: 'https://i.ibb.co/TMhNkn4n/name-logo-blue-white-small-big-1.png',
    gallery: [
      'https://i.ibb.co/dJxXhXHF/logo-blue-2.png',
      'https://i.ibb.co/G4hVkbj8/Untitled-design-28.png'
    ],
    tags: ['Branding', 'Identity Design', 'Finance'],
    role: 'Creator',
    year: '2025'
  }
];

export const PRIMARY_SKILLS: Skill[] = [
  { name: 'Illustration', level: 95 },
  { name: 'Typography', level: 90 },
  { name: 'Storytelling', level: 85 },
  { name: 'Branding', level: 88 }
];

export const EMERGING_SKILLS: string[] = [
  'Basic HTML Coding',
  'Client Servicing',
  'Packaging Design',
  'Content Creation',
  'Foreign Languages'
];

export const HOBBIES: Hobby[] = [
  { name: 'Content Creation', icon: '📸', color: 'bg-pink-100 dark:bg-pink-900/30' },
  { name: 'Learning Languages', icon: '🌍', color: 'bg-blue-100 dark:bg-blue-900/30' },
  { name: 'Visual Exploration', icon: '🎨', color: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { name: 'Vinyl Collecting', icon: '📻', color: 'bg-green-100 dark:bg-green-900/30' }
];
