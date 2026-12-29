import React, { useState, useMemo } from 'react';

// ============================================================================
// CUSTOM INLINE SVG ICON SYSTEM (1.5px stroke, geometric, zero glow)
// ============================================================================

const BrandLogoSVG = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="1.5" y="1.5" width="29" height="29" rx="6" fill="#15171A" stroke="#262930" strokeWidth="1.5" />
    <path d="M8.5 22.5L14.5 16.5L18.5 19.5L23.5 10.5" stroke="#E05A3A" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" />
    <circle cx="8.5" cy="22.5" r="2.25" fill="#0E0F11" stroke="#F2F0EA" strokeWidth="1.5" />
    <circle cx="14.5" cy="16.5" r="2" fill="#0E0F11" stroke="#9B9993" strokeWidth="1.5" />
    <circle cx="23.5" cy="10.5" r="2.5" fill="#E05A3A" stroke="#E05A3A" strokeWidth="1" />
  </svg>
);

const Icon = {
  Dashboard: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="2.5" width="6" height="6" rx="1" />
      <rect x="2.5" y="11.5" width="6" height="6" rx="1" />
      <rect x="11.5" y="11.5" width="6" height="6" rx="1" />
    </svg>
  ),
  Roadmaps: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2.5 4.5L7.5 2.5L12.5 4.5L17.5 2.5V15.5L12.5 17.5L7.5 15.5L2.5 17.5V4.5Z" strokeLinejoin="round" />
      <path d="M7.5 2.5V15.5M12.5 4.5V17.5" />
    </svg>
  ),
  Explore: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.5" />
      <polygon points="13.2,6.8 11.4,11.4 6.8,13.2 8.6,8.6" strokeLinejoin="round" />
    </svg>
  ),
  Mentor: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 4.5C3 3.67 3.67 3 4.5 3H15.5C16.33 3 17 3.67 17 4.5V12.5C17 13.33 16.33 14 15.5 14H7.5L3 17.5V4.5Z" strokeLinejoin="round" />
      <path d="M6.5 7.5H13.5M6.5 10.5H10.5" strokeLinecap="round" />
    </svg>
  ),
  Settings: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="2.75" />
      <path d="M10 2.5V4.5M10 15.5V17.5M17.5 10H15.5M4.5 10H2.5M15.3 4.7L13.9 6.1M6.1 13.9L4.7 15.3M15.3 15.3L13.9 13.9M6.1 6.1L4.7 4.7" strokeLinecap="round" />
    </svg>
  ),
  Profile: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="6.5" r="3.25" />
      <path d="M3.5 17C3.5 13.8 6.4 11.75 10 11.75C13.6 11.75 16.5 13.8 16.5 17" strokeLinecap="round" />
    </svg>
  ),
  Search: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="9" cy="9" r="5.75" />
      <path d="M13.5 13.5L17 17" strokeLinecap="round" />
    </svg>
  ),
  Globe: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.5" />
      <ellipse cx="10" cy="10" rx="3.5" ry="7.5" />
      <path d="M2.75 10H17.25" />
    </svg>
  ),
  Plus: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M10 4V16M4 10H16" strokeLinecap="round" />
    </svg>
  ),
  Trash: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3.5 5.5H16.5M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.25 16.5H13.75L14.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 8.5V13.5M11.5 8.5V13.5" strokeLinecap="round" />
    </svg>
  ),
  Clock: ({ className = 'w-3.5 h-3.5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 6V10L12.75 11.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Book: ({ className = 'w-3.5 h-3.5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 4.5C3 3.7 3.7 3 4.5 3H9.5C10 3 10 3.5 10 4V16.5C10 15.8 9.2 15.25 8.25 15.25H3V4.5Z" strokeLinejoin="round" />
      <path d="M17 4.5C17 3.7 16.3 3 15.5 3H10.5C10 3 10 3.5 10 4V16.5C10 15.8 10.8 15.25 11.75 15.25H17V4.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Star: ({ className = 'w-3.5 h-3.5', filled = true }) => (
    <svg className={className} viewBox="0 0 20 20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
      <path d="M10 2.5L12.3 7.2L17.5 7.95L13.75 11.6L14.65 16.8L10 14.35L5.35 16.8L6.25 11.6L2.5 7.95L7.7 7.2L10 2.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Trend: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M2.5 14L7.5 9L11 12.5L17.5 6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13 6H17.5V10.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Check: ({ className = 'w-3.5 h-3.5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4.5 10.5L8.25 14.25L15.75 6.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ArrowRight: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 10H16M11.5 5.5L16 10L11.5 14.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ArrowLeft: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M16 10H4M8.5 5.5L4 10L8.5 14.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Send: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17.5 2.5L9 11M17.5 2.5L12 17.5L9 11L2.5 8L17.5 2.5Z" strokeLinejoin="round" />
    </svg>
  ),
  LogOut: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M7.5 17H4.5C3.67 17 3 16.33 3 15.5V4.5C3 3.67 3.67 3 4.5 3H7.5" strokeLinecap="round" />
      <path d="M13 13.5L16.5 10L13 6.5M16.5 10H7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Flame: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10.5 2.5C10.5 2.5 15 6 15 11C15 14.04 12.76 16.5 10 16.5C7.24 16.5 5 14.04 5 11C5 8.5 6.8 6.5 7.5 5.5C7.5 7.5 9 8.25 9 8.25C9 6 10.5 2.5 10.5 2.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Mail: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" />
      <path d="M3 5.5L10 10.75L17 5.5" strokeLinejoin="round" />
    </svg>
  ),
  Layers: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 2.5L2.5 6.5L10 10.5L17.5 6.5L10 2.5Z" strokeLinejoin="round" />
      <path d="M2.5 10L10 14L17.5 10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 13.5L10 17.5L17.5 13.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Question: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M7.75 7.75C7.75 6.5 8.75 5.75 10 5.75C11.25 5.75 12.25 6.5 12.25 7.75C12.25 9.25 10 9.5 10 11.25" strokeLinecap="round" />
      <circle cx="10" cy="14" r="0.75" fill="currentColor" />
    </svg>
  ),
  Target: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.25" />
      <circle cx="10" cy="10" r="4" />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  CheckCircle: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="10" cy="10" r="7.5" />
      <path d="M6.75 10.25L9 12.5L13.5 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Bookmark: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 3.5C5 2.95 5.45 2.5 6 2.5H14C14.55 2.5 15 2.95 15 3.5V17.5L10 14L5 17.5V3.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Seed: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 19C15.5 19 17.5 16 17.5 12.5C17.5 8 12 4.5 12 4.5C12 4.5 6.5 8 6.5 12.5C6.5 16 8.5 19 12 19Z" strokeLinejoin="round" />
      <path d="M12 19V10.5" strokeLinecap="round" />
    </svg>
  ),
  Plant: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20V10" strokeLinecap="round" />
      <path d="M12 13C12 9.5 14.5 7 18.5 7C18.5 10.5 16 13 12 13Z" strokeLinejoin="round" />
      <path d="M12 15C12 11.5 9.5 9 5.5 9C5.5 12.5 8 15 12 15Z" strokeLinejoin="round" />
      <path d="M8 20H16" strokeLinecap="round" />
    </svg>
  ),
  Tree: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 20V12" strokeLinecap="round" />
      <path d="M12 4L6 12H18L12 4Z" strokeLinejoin="round" />
      <path d="M8 15.5H16" strokeLinecap="round" />
      <path d="M9 20H15" strokeLinecap="round" />
    </svg>
  ),
  Video: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="6" width="13" height="12" rx="1.5" />
      <path d="M16 10L21 7V17L16 14V10Z" strokeLinejoin="round" />
    </svg>
  ),
  Code: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 8L3.5 12L8 16M16 8L20.5 12L16 16M13.5 6L10.5 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Folder: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 6.5C3 5.67 3.67 5 4.5 5H9.5L11.5 7.5H19.5C20.33 7.5 21 8.17 21 9V17.5C21 18.33 20.33 19 19.5 19H4.5C3.67 19 3 18.33 3 17.5V6.5Z" strokeLinejoin="round" />
    </svg>
  ),
  Shuffle: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M16 4H20V8M4 18L20 4M16 20H20V16M14 14L20 20M4 6L9.5 11.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Briefcase: ({ className = 'w-3.5 h-3.5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2.5" y="6" width="15" height="10.5" rx="1.5" />
      <path d="M7 6V4.25C7 3.56 7.56 3 8.25 3H11.75C12.44 3 13 3.56 13 4.25V6" />
    </svg>
  ),
  Cap: ({ className = 'w-3.5 h-3.5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 3.5L2 7.5L10 11.5L18 7.5L10 3.5Z" strokeLinejoin="round" />
      <path d="M5 9.25V14C5 15.25 7.25 16.5 10 16.5C12.75 16.5 15 15.25 15 14V9.25" />
    </svg>
  ),
  Cpu: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="5" y="5" width="10" height="10" rx="1" />
      <rect x="8" y="8" width="4" height="4" />
      <path d="M7.5 2.5V5M12.5 2.5V5M7.5 15V17.5M12.5 15V17.5M2.5 7.5H5M2.5 12.5H5M15 7.5H17.5M15 12.5H17.5" strokeLinecap="round" />
    </svg>
  ),
  Menu: ({ className = 'w-5 h-5' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 5.5H17M3 10H17M3 14.5H17" strokeLinecap="round" />
    </svg>
  ),
  Google: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M16.5 10.2C16.5 14.2 13.7 17 10 17C6.13 17 3 13.87 3 10C3 6.13 6.13 3 10 3C11.9 3 13.5 3.7 14.7 4.85" strokeLinecap="round" />
      <path d="M10 10H16.5" strokeLinecap="round" />
    </svg>
  ),
  GitHub: ({ className = 'w-4 h-4' }) => (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M7.5 16.5C4.5 17.5 4.5 14.75 3 14.25M12.5 17.5V14.75C12.5 13.8 12.6 13.3 12 12.75C14.6 12.45 17 11.45 17 7.5C17 6.3 16.55 5.3 15.8 4.5C16 4 16.1 3 15.6 2C15.6 2 14.6 1.7 12.5 3.1C11.6 2.85 10.6 2.75 9.6 2.75C8.6 2.75 7.6 2.85 6.7 3.1C4.6 1.7 3.6 2 3.6 2C3.1 3 3.2 4 3.4 4.5C2.65 5.3 2.2 6.3 2.2 7.5C2.2 11.45 4.6 12.45 7.2 12.75C6.65 13.25 6.6 13.75 6.6 14.75V17.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

// ============================================================================
// INITIAL DATA (Matches User's Authentic SkillPath AI Workspace)
// ============================================================================

const INITIAL_MY_ROADMAPS = [
  {
    id: 'ml-python',
    title: 'Machine Learning & Python Mastery Path',
    description: 'Master Python and Machine Learning through practical, project-based video learning.',
    level: 'Beginner',
    isPublic: true,
    stars: 0,
    isLatest: true,
    completedTopics: 1,
    totalTopics: 7,
    duration: '~12 weeks',
    accent: 'vermilion',
  },
  {
    id: 'origami',
    title: 'Mastering the Art of Origami: From Core Folds to 20 Iconic Models',
    description: 'Progress from complete novice to mastering 20 diverse origami models with step-by-step techniques and standard folding.',
    level: 'Beginner',
    isPublic: true,
    stars: 0,
    isLatest: false,
    completedTopics: 1,
    totalTopics: 10,
    duration: '~6 weeks',
    accent: 'sage',
  },
  {
    id: 'wood-crafting',
    title: 'wood crafting Mastery Path',
    description: 'Personalized wood crafting roadmap with progressive stages, curated resources, and practice challenges.',
    level: 'Beginner',
    isPublic: true,
    stars: 0,
    isLatest: false,
    completedTopics: 0,
    totalTopics: 8,
    duration: '~10 weeks',
    accent: 'vermilion',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design Mastery Path',
    description: 'Personalized Graphic Design roadmap with progressive stages, curated resources, and practice challenges.',
    level: 'Beginner',
    isPublic: true,
    stars: 0,
    isLatest: false,
    completedTopics: 0,
    totalTopics: 8,
    duration: '~10 weeks',
    accent: 'vermilion',
  },
  {
    id: 'blender-3d',
    title: 'Professional 3D Artist Pathway with Blender',
    description: 'Master Blender from basic navigation to industry-standard 3D modeling, texturing, and rendering.',
    level: 'Beginner',
    isPublic: true,
    stars: 9,
    isLatest: false,
    completedTopics: 0,
    totalTopics: 10,
    duration: '~10 weeks',
    accent: 'vermilion',
  },
  {
    id: 'pro-baker',
    title: 'From Zero to Pro Baker: The Complete Baking Science & Pastry Roadmap',
    description: 'Understand dough fermentation, lamination, and pastry fundamentals from kitchen basics to artisan bakes.',
    level: 'Beginner',
    isPublic: true,
    stars: 0,
    isLatest: false,
    completedTopics: 1,
    totalTopics: 10,
    duration: '~8 weeks',
    accent: 'sage',
  },
];

const INITIAL_COMMUNITY_ROADMAPS = [
  {
    id: 'comm-react',
    trendingRank: 1,
    level: 'Beginner',
    stars: 13,
    title: 'React Development',
    description: 'Master React from zero to production apps',
    topics: 19,
    duration: '~8 Weeks',
    creator: 'You (Creator)',
    creatorInitial: 'P',
    inLibrary: true,
  },
  {
    id: 'comm-guitar',
    trendingRank: 2,
    level: 'Beginner',
    stars: 10,
    title: 'Acoustic Guitar Mastery: Zero to 10-Song Repertoire',
    description: 'Master guitar fundamentals and build a working performance repertoire of 10 complete songs in 15 weeks.',
    topics: 10,
    duration: '~12 Weeks',
    creator: 'You (Creator)',
    creatorInitial: 'P',
    inLibrary: true,
  },
  {
    id: 'comm-blender',
    trendingRank: 3,
    level: 'Beginner',
    stars: 9,
    title: 'Professional 3D Artist Pathway with Blender',
    description: 'Master Blender from basic navigation to industry-standard 3D modeling, texturing, and rendering.',
    topics: 10,
    duration: '~10 Weeks',
    creator: 'Pranay Dara',
    creatorInitial: 'P',
    inLibrary: true,
  },
  {
    id: 'comm-python',
    trendingRank: null,
    level: 'Beginner',
    stars: 7,
    title: 'Python Programming',
    description: 'From beginner to proficient Python developer',
    topics: 21,
    duration: '~8 Weeks',
    creator: 'You (Creator)',
    creatorInitial: 'P',
    inLibrary: true,
  },
  {
    id: 'comm-java',
    trendingRank: null,
    level: 'Intermediate',
    stars: 7,
    title: 'Full-Stack Java Backend Architecture',
    description: 'Transform core Java skills into enterprise-ready full-stack backend development with Spring Boot and Docker.',
    topics: 9,
    duration: '~10 Weeks',
    creator: 'Party Hai',
    creatorInitial: 'P',
    inLibrary: false,
  },
  {
    id: 'comm-uiux',
    trendingRank: null,
    level: 'Beginner',
    stars: 6,
    title: 'UI/UX Design',
    description: 'Design beautiful, user-centered interfaces',
    topics: 24,
    duration: '~10 Weeks',
    creator: 'You (Creator)',
    creatorInitial: 'P',
    inLibrary: true,
  },
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Top-level view state: 'landing' | 'login' | 'dashboard'
  const [appView, setAppView] = useState('landing');

  // Internal dashboard route: 'dashboard' | 'roadmaps' | 'explore' | 'mentor' | 'create' | 'settings' | 'profile'
  const [dashRoute, setDashRoute] = useState('roadmaps');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shared application state
  const [myRoadmaps, setMyRoadmaps] = useState(INITIAL_MY_ROADMAPS);
  const [communityRoadmaps, setCommunityRoadmaps] = useState(INITIAL_COMMUNITY_ROADMAPS);

  // Interactive handlers
  const handleDeleteRoadmap = (id) => {
    setMyRoadmaps((prev) => prev.filter((r) => r.id !== id));
  };

  const handleToggleLibrary = (commId) => {
    setCommunityRoadmaps((prev) =>
      prev.map((item) =>
        item.id === commId ? { ...item, inLibrary: !item.inLibrary } : item
      )
    );
  };

  const handleCreateRoadmap = (newRoadmap) => {
    setMyRoadmaps((prev) => [
      { ...newRoadmap, isLatest: true },
      ...prev.map((r) => ({ ...r, isLatest: false })),
    ]);
    setDashRoute('roadmaps');
  };

  const navigateToDashboard = (route = 'roadmaps') => {
    setDashRoute(route);
    setAppView('dashboard');
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0E0F11] text-[#F2F0EA] selection:bg-[#E05A3A]/30 selection:text-[#F2F0EA]">
      {/* Google Fonts & Custom Design System Utilities */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #0E0F11;
          color: #F2F0EA;
        }
        .font-serif-editorial {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        .font-mono-tech {
          font-family: 'JetBrains Mono', monospace;
        }
        .bg-blueprint-grid {
          background-size: 40px 40px;
          background-image:
            linear-gradient(to right, rgba(38, 41, 48, 0.45) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(38, 41, 48, 0.45) 1px, transparent 1px);
        }
        .bg-blueprint-dots {
          background-size: 24px 24px;
          background-image: radial-gradient(rgba(155, 153, 147, 0.18) 1px, transparent 1px);
        }
        /* Custom crisp range slider */
        input[type='range'].editorial-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 4px;
          background: #262930;
          border-radius: 2px;
          outline: none;
        }
        input[type='range'].editorial-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #E05A3A;
          border: 2px solid #0E0F11;
          cursor: pointer;
        }
      `}</style>

      {/* Subtle Floating Demo View Switcher Pill (Top-Right) */}
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-1 rounded-full bg-[#15171A] border border-[#363A44] p-1 text-[11px] font-mono-tech">
        <span className="px-2 text-[#6C6A65] hidden sm:inline">VIEW:</span>
        {[
          { id: 'landing', label: 'Landing' },
          { id: 'login', label: 'Login' },
          { id: 'dashboard', label: 'Workspace' },
        ].map((v) => (
          <button
            key={v.id}
            onClick={() => setAppView(v.id)}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              appView === v.id
                ? 'bg-[#E05A3A] text-[#0E0F11] font-medium'
                : 'text-[#9B9993] hover:text-[#F2F0EA]'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      {/* Render Active Top-Level View */}
      {appView === 'landing' && (
        <LandingPage
          onSignIn={() => setAppView('login')}
          onStartMapping={() => setAppView('login')}
          onExploreCommunity={() => navigateToDashboard('explore')}
        />
      )}

      {appView === 'login' && (
        <LoginPage
          onBack={() => setAppView('landing')}
          onSuccess={() => navigateToDashboard('roadmaps')}
        />
      )}

      {appView === 'dashboard' && (
        <DashboardShell
          dashRoute={dashRoute}
          setDashRoute={setDashRoute}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          myRoadmaps={myRoadmaps}
          communityRoadmaps={communityRoadmaps}
          onDeleteRoadmap={handleDeleteRoadmap}
          onToggleLibrary={handleToggleLibrary}
          onCreateRoadmap={handleCreateRoadmap}
          onLogOut={() => setAppView('login')}
        />
      )}
    </div>
  );
}

// ============================================================================
// VIEW 1: LANDING PAGE (Cartographic Editorial Dark)
// ============================================================================

function LandingPage({ onSignIn, onStartMapping, onExploreCommunity }) {
  // Interactive state for the Live Blueprint Roadmap Preview Card
  const [previewNodes, setPreviewNodes] = useState([
    { id: '01', title: 'Core Mental Models', meta: '4 Topics • 2.5h', status: 'done' },
    { id: '02', title: 'State & Async Patterns', meta: '6 Topics • 4.0h', status: 'active' },
    { id: '03', title: 'Production Deployment', meta: '5 Topics • 3.5h', status: 'locked' },
  ]);

  const togglePreviewNode = (id) => {
    setPreviewNodes((prev) =>
      prev.map((n) => {
        if (n.id !== id) return n;
        const nextStatus = n.status === 'done' ? 'active' : n.status === 'active' ? 'done' : 'done';
        return { ...n, status: nextStatus };
      })
    );
  };

  const completedCount = previewNodes.filter((n) => n.status === 'done').length;
  const progressPct = Math.round((completedCount / previewNodes.length) * 100);

  return (
    <div className="min-h-screen bg-[#0E0F11] text-[#F2F0EA]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0E0F11]/95 backdrop-blur-sm border-b border-[#262930]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogoSVG size={28} />
            <span className="text-[15px] font-semibold tracking-tight text-[#F2F0EA]">
              SkillPath <span className="text-[#E05A3A]">AI</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[13px] text-[#9B9993]">
            <a href="#architecture" className="hover:text-[#F2F0EA] transition-colors">Architecture</a>
            <a href="#catalog" className="hover:text-[#F2F0EA] transition-colors">Catalog</a>
            <a href="#mentor" className="hover:text-[#F2F0EA] transition-colors">AI Mentor</a>
            <a href="#how-it-works" className="hover:text-[#F2F0EA] transition-colors">How It Works</a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={onSignIn}
              className="px-3.5 py-2 text-[13px] font-medium text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={onStartMapping}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[13px] font-semibold transition-colors cursor-pointer"
            >
              Start Mapping <Icon.ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative border-b border-[#262930] bg-blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#15171A] border border-[#262930] font-mono-tech text-[11px] tracking-wider text-[#9B9993]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E05A3A]" />
              STRUCTURED LEARNING ARCHITECTURE
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-[#F2F0EA]">
              Stop wandering tutorials.
              <br />
              <span className="font-serif-editorial italic font-normal text-[#E05A3A] text-5xl sm:text-6xl lg:text-[68px]">
                Architect your mastery.
              </span>
            </h1>

            <p className="text-[16px] text-[#9B9993] max-w-xl leading-relaxed">
              Generate precision, milestone-driven skill roadmaps calibrated to your weekly hours, current level, and learning style — backed by a mentor synced to every topic you complete.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onStartMapping}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors cursor-pointer"
              >
                Build Your First Path <Icon.ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onExploreCommunity}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[#F2F0EA] text-[14px] font-medium transition-colors cursor-pointer"
              >
                <Icon.Globe className="w-4 h-4 text-[#9B9993]" /> Explore Community
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#262930] font-mono-tech text-[11px] text-[#6C6A65]">
              <span>5-Step Precision Intake</span>
              <span className="text-[#363A44]">•</span>
              <span>Synced AI Mentor</span>
              <span className="text-[#363A44]">•</span>
              <span>Community Verified</span>
            </div>
          </div>

          {/* Right Column: Interactive Live Blueprint Roadmap Preview Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
              <div className="h-[2px] w-full bg-[#E05A3A]" />
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-wider text-[#9B9993] uppercase mb-1">
                      LIVE BLUEPRINT // INTERACTIVE
                    </div>
                    <h3 className="text-[18px] font-semibold tracking-tight text-[#F2F0EA]">
                      Systems Architecture & React
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] font-mono-tech text-[11px] text-[#3E9B6F]">
                    {progressPct}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono-tech text-[11px] text-[#6C6A65]">
                    <span>PROGRESS</span>
                    <span>{completedCount} / {previewNodes.length} STAGES</span>
                  </div>
                  <div className="h-1.5 w-full bg-[#1C1F24] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E05A3A] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                {/* Clickable Checklist Nodes with SVG Connector Line */}
                <div className="relative pl-6 space-y-3 pt-1">
                  <svg className="absolute left-[11px] top-3 bottom-3 w-[2px] h-[calc(100%-24px)]" aria-hidden="true">
                    <line x1="1" y1="0" x2="1" y2="100%" stroke="#262930" strokeWidth="1.5" strokeDasharray="3 3" />
                  </svg>

                  {previewNodes.map((node) => {
                    const isDone = node.status === 'done';
                    const isActive = node.status === 'active';
                    return (
                      <button
                        key={node.id}
                        onClick={() => togglePreviewNode(node.id)}
                        className={`relative w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                          isDone
                            ? 'bg-[#1C1F24] border-[#3E9B6F]/35'
                            : isActive
                            ? 'bg-[#1C1F24] border-[#E05A3A]/45'
                            : 'bg-[#121418] border-[#262930] hover:border-[#363A44]'
                        }`}
                      >
                        {/* Node Dot on Vertical Axis */}
                        <span
                          className={`absolute -left-[20px] w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                            isDone
                              ? 'bg-[#3E9B6F] border-[#3E9B6F] text-[#0E0F11]'
                              : isActive
                              ? 'bg-[#0E0F11] border-[#E05A3A]'
                              : 'bg-[#0E0F11] border-[#363A44]'
                          }`}
                        >
                          {isDone && <Icon.Check className="w-2.5 h-2.5" />}
                          {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#E05A3A]" />}
                        </span>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono-tech text-[11px] text-[#6C6A65]">{node.id}</span>
                            <span className={`text-[13.5px] font-medium ${isDone ? 'text-[#F2F0EA]' : 'text-[#F2F0EA]'}`}>
                              {node.title}
                            </span>
                          </div>
                          <div className="font-mono-tech text-[11px] text-[#6C6A65] mt-0.5 pl-6">{node.meta}</div>
                        </div>

                        <span
                          className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-sm border uppercase ${
                            isDone
                              ? 'bg-[#3E9B6F]/12 text-[#3E9B6F] border-[#3E9B6F]/30'
                              : isActive
                              ? 'bg-[#E05A3A]/12 text-[#E05A3A] border-[#E05A3A]/35'
                              : 'bg-[#15171A] text-[#6C6A65] border-[#262930]'
                          }`}
                        >
                          {isDone ? 'Done' : isActive ? 'Active' : 'Locked'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[#262930] flex items-center justify-between text-[11px] font-mono-tech text-[#6C6A65]">
                  <span>CLICK ANY NODE TO SIMULATE PROGRESS</span>
                  <span className="text-[#9B9993]">~10 WEEKS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Typographic Proof Strip */}
      <section className="border-b border-[#262930] bg-[#121418]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#262930]">
          {[
            { num: '12,400+', label: 'Roadmaps Built' },
            { num: '5 Steps', label: 'Custom Intake Engine' },
            { num: '100%', label: 'Context-Synced Mentor' },
            { num: '0', label: 'Passive Fluff' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 lg:p-8">
              <div className="font-mono-tech text-2xl sm:text-3xl font-medium text-[#F2F0EA]">{stat.num}</div>
              <div className="text-[13px] text-[#9B9993] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architectural Feature Grid */}
      <section id="architecture" className="max-w-7xl mx-auto px-6 py-20">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] text-[#E05A3A] tracking-wider uppercase mb-2">
            SYSTEM ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F2F0EA]">
            Built like a technical blueprint, not a generic chat wrapper.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tag: '01 / PERSONALIZATION ENGINE',
              title: 'Calibrated to your real constraints',
              desc: 'Adapts to your profession, weekly hours, existing skills, and preferred learning style before generating a single milestone.',
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none">
                  <line x1="16" y1="24" x2="224" y2="24" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="72" cy="24" r="5" fill="#E05A3A" />
                  <line x1="16" y1="48" x2="224" y2="48" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="156" cy="48" r="5" fill="#3E9B6F" />
                  <line x1="16" y1="68" x2="224" y2="68" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="110" cy="68" r="5" fill="#F2F0EA" />
                </svg>
              ),
            },
            {
              tag: '02 / COMMUNITY SKILL CATALOG',
              title: 'Verified peer-built pathways',
              desc: 'Fork verified skill architectures created by real learners across software engineering, music, 3D art, and hands-on crafts.',
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none">
                  <rect x="20" y="16" width="56" height="48" rx="3" stroke="#262930" strokeWidth="1.5" fill="#121418" />
                  <rect x="92" y="16" width="56" height="48" rx="3" stroke="#E05A3A" strokeWidth="1.5" fill="#1C1F24" />
                  <rect x="164" y="16" width="56" height="48" rx="3" stroke="#262930" strokeWidth="1.5" fill="#121418" />
                  <path d="M76 40H92M148 40H164" stroke="#363A44" strokeWidth="1.5" />
                </svg>
              ),
            },
            {
              tag: '03 / CONTEXT-AWARE MENTOR',
              title: 'Synced to every completed topic',
              desc: 'Directly connected to your active roadmaps and completed topics for targeted drills, doubt resolution, and mastery quizzes.',
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none">
                  <circle cx="48" cy="40" r="14" stroke="#3E9B6F" strokeWidth="1.5" />
                  <circle cx="120" cy="40" r="18" stroke="#E05A3A" strokeWidth="1.5" fill="#1C1F24" />
                  <circle cx="192" cy="40" r="14" stroke="#363A44" strokeWidth="1.5" />
                  <path d="M62 40H102M138 40H178" stroke="#363A44" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>
              ),
            },
          ].map((feat) => (
            <div key={feat.tag} className="bg-[#15171A] border border-[#262930] rounded-lg p-6 flex flex-col justify-between">
              <div>
                <div className="mb-5 rounded-md bg-[#0E0F11] border border-[#262930] p-2">
                  {feat.schematic}
                </div>
                <div className="font-mono-tech text-[11px] text-[#E05A3A] mb-2">{feat.tag}</div>
                <h3 className="text-[17px] font-semibold text-[#F2F0EA] mb-2">{feat.title}</h3>
                <p className="text-[13.5px] text-[#9B9993] leading-relaxed">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Community Paths Strip */}
      <section id="catalog" className="border-t border-b border-[#262930] bg-[#121418] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-[11px] text-[#9B9993] tracking-wider uppercase mb-2">
                COMMUNITY SKILL CATALOG
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#F2F0EA]">
                Trending architectures ready to fork
              </h2>
            </div>
            <button
              onClick={onExploreCommunity}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#E05A3A] hover:text-[#C94B2D] cursor-pointer"
            >
              Browse full catalog <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_COMMUNITY_ROADMAPS.slice(0, 3).map((item) => (
              <div
                key={item.id}
                onClick={onExploreCommunity}
                className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div className="h-[2px] w-full bg-[#E05A3A]" />
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                      #{item.trendingRank} TRENDING
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#D4A14A]">
                      <Icon.Star className="w-3 h-3" /> {item.stars}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#F2F0EA]">{item.title}</h3>
                  <p className="text-[13px] text-[#9B9993] line-clamp-2">{item.description}</p>
                  <div className="pt-3 border-t border-[#262930] flex items-center justify-between font-mono-tech text-[11px] text-[#6C6A65]">
                    <span>{item.topics} TOPICS</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Editorial CTA & Minimal Footer */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-24 text-center space-y-6">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F2F0EA]">
          Ready to map your next{' '}
          <span className="font-serif-editorial italic font-normal text-[#E05A3A]">breakthrough?</span>
        </h2>
        <p className="text-[15px] text-[#9B9993] max-w-lg mx-auto">
          Create a custom roadmap in under 60 seconds and start tracking real, structured progress today.
        </p>
        <div className="pt-2">
          <button
            onClick={onStartMapping}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors cursor-pointer"
          >
            Start Mapping Now <Icon.ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <footer className="border-t border-[#262930] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6C6A65] font-mono-tech">
          <div className="flex items-center gap-2">
            <BrandLogoSVG size={20} />
            <span>SKILLPATH AI // LEARNING ARCHITECTURE ENGINE</span>
          </div>
          <div>© 2026 SKILLPATH AI. ALL RIGHTS RESERVED.</div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// VIEW 2: SPLIT-SCREEN ARCHITECTURAL LOGIN PAGE
// ============================================================================

function LoginPage({ onBack, onSuccess }) {
  const [authTab, setAuthTab] = useState('signin');
  const [email, setEmail] = useState('pranaydara09@gmail.com');
  const [password, setPassword] = useState('••••••••••••');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#0E0F11]">
      {/* Left Identity Panel */}
      <div className="bg-[#121418] border-b lg:border-b-0 lg:border-r border-[#262930] bg-blueprint-dots p-8 lg:p-12 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
          >
            <Icon.ArrowLeft className="w-4 h-4" /> Back to SkillPath
          </button>
          <div className="flex items-center gap-2">
            <BrandLogoSVG size={24} />
            <span className="text-[14px] font-semibold">
              SkillPath <span className="text-[#E05A3A]">AI</span>
            </span>
          </div>
        </div>

        {/* Center Geometric 3-Stage Mastery Diagram */}
        <div className="my-12 lg:my-0 space-y-8 max-w-md mx-auto w-full">
          <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6">
            <svg className="w-full h-36" viewBox="0 0 360 120" fill="none" aria-hidden="true">
              {/* Coordinate baseline ticks */}
              <line x1="20" y1="100" x2="340" y2="100" stroke="#262930" strokeWidth="1" />
              <line x1="60" y1="96" x2="60" y2="104" stroke="#363A44" strokeWidth="1.5" />
              <line x1="180" y1="96" x2="180" y2="104" stroke="#363A44" strokeWidth="1.5" />
              <line x1="300" y1="96" x2="300" y2="104" stroke="#363A44" strokeWidth="1.5" />

              {/* Hairline progression curve */}
              <path d="M60 76 C 110 76, 130 52, 180 52 C 230 52, 250 28, 300 28" stroke="#E05A3A" strokeWidth="1.75" />

              {/* Stage Nodes */}
              <circle cx="60" cy="76" r="7" fill="#0E0F11" stroke="#3E9B6F" strokeWidth="2" />
              <circle cx="180" cy="52" r="7" fill="#0E0F11" stroke="#E05A3A" strokeWidth="2" />
              <circle cx="300" cy="28" r="8" fill="#E05A3A" />

              {/* Monospace Labels */}
              <text x="60" y="116" textAnchor="middle" fill="#9B9993" fontSize="9" fontFamily="JetBrains Mono">01 SEED</text>
              <text x="180" y="116" textAnchor="middle" fill="#F2F0EA" fontSize="9" fontFamily="JetBrains Mono">02 PLANT</text>
              <text x="300" y="116" textAnchor="middle" fill="#E05A3A" fontSize="9" fontFamily="JetBrains Mono">03 TREE</text>
            </svg>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#F2F0EA]">
            Every skill has a structure.{' '}
            <span className="font-serif-editorial italic font-normal text-[#E05A3A]">We map yours.</span>
          </h2>
        </div>

        <div className="font-mono-tech text-[11px] text-[#6C6A65] tracking-wider">
          SYS.VER 2.4 // LEARNING ARCHITECTURE ENGINE
        </div>
      </div>

      {/* Right Auth Panel */}
      <div className="p-8 lg:p-16 flex items-center justify-center">
        <div className="w-full max-w-md space-y-6">
          {/* Tab Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-md bg-[#15171A] border border-[#262930]">
            {[
              { id: 'signin', label: 'Sign In' },
              { id: 'signup', label: 'Create Account' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setAuthTab(tab.id)}
                className={`py-2 text-[13px] font-medium rounded-sm transition-colors cursor-pointer ${
                  authTab === tab.id
                    ? 'bg-[#1C1F24] text-[#F2F0EA] border border-[#363A44]'
                    : 'text-[#9B9993] hover:text-[#F2F0EA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block font-mono-tech text-[11px] text-[#9B9993] uppercase">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pranaydara09@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-md bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] outline-none text-[14px] text-[#F2F0EA] transition-colors"
                required
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block font-mono-tech text-[11px] text-[#9B9993] uppercase">
                  Password
                </label>
                {authTab === 'signin' && (
                  <button type="button" className="text-[12px] text-[#E05A3A] hover:underline cursor-pointer">
                    Forgot password?
                  </button>
                )}
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] outline-none text-[14px] text-[#F2F0EA] transition-colors"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors cursor-pointer mt-2"
            >
              {authTab === 'signin' ? 'Sign In to Workspace' : 'Create Workspace Account'}
              <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-[#262930]" />
            <span className="flex-shrink mx-3 font-mono-tech text-[10px] text-[#6C6A65] tracking-wider">
              OR CONTINUE WITH
            </span>
            <div className="flex-grow border-t border-[#262930]" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onSuccess}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[13px] font-medium text-[#F2F0EA] transition-colors cursor-pointer"
            >
              <Icon.Google className="w-4 h-4 text-[#9B9993]" /> Google
            </button>
            <button
              type="button"
              onClick={onSuccess}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[13px] font-medium text-[#F2F0EA] transition-colors cursor-pointer"
            >
              <Icon.GitHub className="w-4 h-4 text-[#9B9993]" /> GitHub
            </button>
          </div>

          <p className="text-center font-mono-tech text-[11px] text-[#6C6A65] pt-2">
            Demo Mode: Click Sign In to explore the redesigned workspace.
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VIEW 3: DASHBOARD SHELL (Exact Sidebar Structure + All 7 Screens)
// ============================================================================

function DashboardShell({
  dashRoute,
  setDashRoute,
  mobileMenuOpen,
  setMobileMenuOpen,
  myRoadmaps,
  communityRoadmaps,
  onDeleteRoadmap,
  onToggleLibrary,
  onCreateRoadmap,
  onLogOut,
}) {
  const primaryNav = [
    { id: 'dashboard', label: 'Dashboard', icon: Icon.Dashboard },
    { id: 'roadmaps', label: 'My Roadmaps', icon: Icon.Roadmaps },
    { id: 'explore', label: 'Explore', icon: Icon.Explore },
    { id: 'mentor', label: 'AI Mentor', icon: Icon.Mentor },
  ];

  const handleNavClick = (id) => {
    setDashRoute(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex bg-[#0E0F11] text-[#F2F0EA]">
      {/* Mobile Header Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-[#121418] border-b border-[#262930] px-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <BrandLogoSVG size={24} />
          <span className="text-[15px] font-semibold">
            SkillPath <span className="text-[#E05A3A]">AI</span>
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md bg-[#15171A] border border-[#262930] text-[#F2F0EA] cursor-pointer"
          aria-label="Toggle Menu"
        >
          <Icon.Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Persistent Left Sidebar (248px fixed on desktop) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-[248px] shrink-0 bg-[#121418] border-r border-[#262930] flex flex-col justify-between transition-transform duration-200 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Top Brand Header */}
          <div className="h-16 px-5 flex items-center gap-2.5 border-b border-[#262930]">
            <BrandLogoSVG size={26} />
            <span className="text-[15px] font-semibold tracking-tight text-[#F2F0EA]">
              SkillPath <span className="text-[#E05A3A]">AI</span>
            </span>
          </div>

          {/* Primary Nav Links */}
          <nav className="p-3 space-y-1">
            {primaryNav.map((item) => {
              const IconComp = item.icon;
              const isActive = dashRoute === item.id || (dashRoute === 'create' && item.id === 'roadmaps');
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13.5px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1C1F24] text-[#F2F0EA]'
                      : 'text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#15171A]'
                  }`}
                >
                  {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E05A3A] rounded-r" />}
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-[#E05A3A]' : 'text-[#6C6A65]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Pinned Section */}
        <div className="p-3 border-t border-[#262930] space-y-1.5">
          {/* User Identity Box */}
          <div
            onClick={() => handleNavClick('profile')}
            className="flex items-center gap-3 p-2.5 rounded-md bg-[#15171A] border border-[#262930] hover:border-[#363A44] transition-colors cursor-pointer mb-2"
          >
            <div className="w-8 h-8 rounded-full bg-[#E05A3A] text-[#0E0F11] font-bold text-[13px] flex items-center justify-center shrink-0">
              P
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-semibold text-[#F2F0EA] truncate">Pranay Dara</div>
              <div className="font-mono-tech text-[11px] text-[#6C6A65] truncate">@pranaydara09</div>
            </div>
          </div>

          <button
            onClick={() => handleNavClick('settings')}
            className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium transition-colors cursor-pointer ${
              dashRoute === 'settings'
                ? 'bg-[#1C1F24] text-[#F2F0EA]'
                : 'text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#15171A]'
            }`}
          >
            {dashRoute === 'settings' && <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E05A3A] rounded-r" />}
            <Icon.Settings className={`w-4 h-4 ${dashRoute === 'settings' ? 'text-[#E05A3A]' : 'text-[#6C6A65]'}`} />
            <span>Settings</span>
          </button>

          <button
            onClick={() => handleNavClick('profile')}
            className={`relative w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium transition-colors cursor-pointer ${
              dashRoute === 'profile'
                ? 'bg-[#1C1F24] text-[#F2F0EA]'
                : 'text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#15171A]'
            }`}
          >
            {dashRoute === 'profile' && <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E05A3A] rounded-r" />}
            <Icon.Profile className={`w-4 h-4 ${dashRoute === 'profile' ? 'text-[#E05A3A]' : 'text-[#6C6A65]'}`} />
            <span>Profile</span>
          </button>
        </div>
      </aside>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
        />
      )}

      {/* Main Scrollable Content Area */}
      <main className="flex-1 min-w-0 pt-14 lg:pt-0 overflow-y-auto">
        {dashRoute === 'dashboard' && (
          <DashboardOverviewScreen
            myRoadmaps={myRoadmaps}
            onNavigate={setDashRoute}
          />
        )}
        {dashRoute === 'roadmaps' && (
          <MyRoadmapsScreen
            roadmaps={myRoadmaps}
            onDelete={onDeleteRoadmap}
            onExplore={() => setDashRoute('explore')}
            onCreateNew={() => setDashRoute('create')}
          />
        )}
        {dashRoute === 'explore' && (
          <ExploreScreen
            communityRoadmaps={communityRoadmaps}
            onToggleLibrary={onToggleLibrary}
            onGenerateOwn={() => setDashRoute('create')}
          />
        )}
        {dashRoute === 'mentor' && (
          <AIMentorScreen roadmapCount={myRoadmaps.length} />
        )}
        {dashRoute === 'create' && (
          <CreateRoadmapWizard
            onCancel={() => setDashRoute('roadmaps')}
            onComplete={onCreateRoadmap}
          />
        )}
        {dashRoute === 'settings' && (
          <SettingsScreen
            roadmaps={myRoadmaps}
            onDelete={onDeleteRoadmap}
            onLogOut={onLogOut}
          />
        )}
        {dashRoute === 'profile' && (
          <ProfileScreen roadmapCount={myRoadmaps.length} />
        )}
      </main>
    </div>
  );
}

// ============================================================================
// SCREEN 1: DASHBOARD OVERVIEW (/dashboard)
// ============================================================================

function DashboardOverviewScreen({ myRoadmaps, onNavigate }) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8 lg:py-10 space-y-8">
      <div>
        <div className="font-mono-tech text-[11px] text-[#9B9993] uppercase tracking-wider mb-1">
          WORKSPACE OVERVIEW
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
          Welcome back, Pranay
        </h1>
        <p className="text-[14px] text-[#9B9993] mt-1">
          Track your active learning architectures and pick up right where you left off.
        </p>
      </div>

      {/* 3 Matte Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#15171A] border border-[#262930] rounded-lg p-5">
          <div className="flex items-center justify-between text-[#9B9993] text-[12px] font-mono-tech uppercase">
            <span>Current Streak</span>
            <Icon.Flame className="w-4 h-4 text-[#D4A14A]" />
          </div>
          <div className="mt-3 text-2xl font-bold font-mono-tech text-[#F2F0EA]">3 Days</div>
          <div className="text-[12px] text-[#6C6A65] mt-1">Active daily momentum</div>
        </div>

        <div className="bg-[#15171A] border border-[#262930] rounded-lg p-5">
          <div className="flex items-center justify-between text-[#9B9993] text-[12px] font-mono-tech uppercase">
            <span>Active Roadmaps</span>
            <Icon.Roadmaps className="w-4 h-4 text-[#E05A3A]" />
          </div>
          <div className="mt-3 text-2xl font-bold font-mono-tech text-[#F2F0EA]">{myRoadmaps.length}</div>
          <div className="text-[12px] text-[#6C6A65] mt-1">In your personal library</div>
        </div>

        <div className="bg-[#15171A] border border-[#262930] rounded-lg p-5">
          <div className="flex items-center justify-between text-[#9B9993] text-[12px] font-mono-tech uppercase">
            <span>Topics Completed</span>
            <Icon.CheckCircle className="w-4 h-4 text-[#3E9B6F]" />
          </div>
          <div className="mt-3 text-2xl font-bold font-mono-tech text-[#F2F0EA]">40</div>
          <div className="text-[12px] text-[#6C6A65] mt-1">Synced with AI Mentor</div>
        </div>
      </div>

      {/* Continue Learning (Top 2 Roadmaps) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-[#F2F0EA]">Continue Learning</h2>
          <button
            onClick={() => onNavigate('roadmaps')}
            className="text-[13px] text-[#E05A3A] hover:underline cursor-pointer"
          >
            View all roadmaps →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myRoadmaps.slice(0, 2).map((rm) => {
            const pct = Math.round((rm.completedTopics / rm.totalTopics) * 100);
            return (
              <div key={rm.id} className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
                <div className={`h-[2px] w-full ${rm.accent === 'sage' ? 'bg-[#3E9B6F]' : 'bg-[#E05A3A]'}`} />
                <div className="p-5 space-y-4">
                  <div>
                    <div className="font-mono-tech text-[10px] text-[#9B9993] uppercase mb-1.5">
                      {rm.level} • {rm.duration}
                    </div>
                    <h3 className="text-[15px] font-semibold text-[#F2F0EA]">{rm.title}</h3>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono-tech text-[11px]">
                      <span className="text-[#F2F0EA]">{pct}%</span>
                      <span className="text-[#6C6A65]">{rm.completedTopics} / {rm.totalTopics} topics</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1C1F24] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${rm.accent === 'sage' ? 'bg-[#3E9B6F]' : 'bg-[#E05A3A]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate('create')}
          className="text-left p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#E05A3A]/50 transition-colors cursor-pointer flex items-center justify-between"
        >
          <div>
            <div className="text-[15px] font-semibold text-[#F2F0EA]">+ Create New Roadmap</div>
            <div className="text-[13px] text-[#9B9993] mt-0.5">Launch the 5-step precision intake wizard</div>
          </div>
          <Icon.ArrowRight className="w-4 h-4 text-[#E05A3A]" />
        </button>

        <button
          onClick={() => onNavigate('mentor')}
          className="text-left p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] transition-colors cursor-pointer flex items-center justify-between"
        >
          <div>
            <div className="text-[15px] font-semibold text-[#F2F0EA]">Open AI Mentor</div>
            <div className="text-[13px] text-[#9B9993] mt-0.5">Ask doubts, take quizzes, or summarize progress</div>
          </div>
          <Icon.Mentor className="w-4 h-4 text-[#9B9993]" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// SCREEN 2: MY ROADMAPS (/dashboard/roadmaps — Exact Match to Screenshot)
// ============================================================================

function MyRoadmapsScreen({ roadmaps, onDelete, onExplore, onCreateNew }) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All Levels');

  const filtered = useMemo(() => {
    return roadmaps.filter((rm) => {
      const matchesSearch =
        rm.title.toLowerCase().includes(search.toLowerCase()) ||
        rm.description.toLowerCase().includes(search.toLowerCase());
      const matchesLevel = levelFilter === 'All Levels' || rm.level === levelFilter;
      return matchesSearch && matchesLevel;
    });
  }, [roadmaps, search, levelFilter]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 lg:py-10 space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/30 font-mono-tech text-[11px] text-[#E05A3A] mb-2">
            Your Skill Library
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
            My Roadmaps
          </h1>
          <p className="text-[13.5px] text-[#9B9993] mt-1">
            Explore, manage, and track all your custom learning paths
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onExplore}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[13px] font-medium text-[#F2F0EA] transition-colors cursor-pointer"
          >
            <Icon.Globe className="w-4 h-4 text-[#9B9993]" /> Explore Community
          </button>
          <button
            onClick={onCreateNew}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[13px] font-semibold transition-colors cursor-pointer"
          >
            <Icon.Plus className="w-4 h-4" /> Create New
          </button>
        </div>
      </div>

      {/* Filter Bar Container */}
      <div className="p-2.5 rounded-lg bg-[#15171A] border border-[#262930] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Icon.Search className="w-4 h-4 text-[#6C6A65] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by roadmap name or topic..."
            className="w-full pl-9 pr-3 py-2 rounded-md bg-[#0E0F11] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65]"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto">
          {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-3 py-1.5 rounded-md text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-[#E05A3A] text-[#0E0F11] font-semibold'
                  : 'text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Grid of Roadmap Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((rm) => {
          const pct = Math.round((rm.completedTopics / rm.totalTopics) * 100);
          return (
            <div
              key={rm.id}
              className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors flex flex-col justify-between"
            >
              <div className={`h-[2px] w-full ${rm.accent === 'sage' ? 'bg-[#3E9B6F]' : 'bg-[#E05A3A]'}`} />
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  {/* Row 1: Tags + Trash */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                        {rm.level}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#D4A14A]/10 border border-[#D4A14A]/30 text-[#D4A14A]">
                        Public <Icon.Star className="w-2.5 h-2.5" /> {rm.stars}
                      </span>
                      {rm.isLatest && (
                        <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[#E05A3A]">
                          LATEST
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => onDelete(rm.id)}
                      title="Delete roadmap"
                      className="p-1.5 rounded-md text-[#6C6A65] hover:text-[#D64545] hover:bg-[#D64545]/10 transition-colors cursor-pointer"
                    >
                      <Icon.Trash className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title & Description */}
                  <h3 className={`text-[16px] font-semibold leading-snug mb-1.5 ${rm.isLatest ? 'text-[#E05A3A]' : 'text-[#F2F0EA]'}`}>
                    {rm.title}
                  </h3>
                  <p className="text-[13px] text-[#9B9993] line-clamp-2 leading-relaxed">
                    {rm.description}
                  </p>
                </div>

                {/* Progress Row */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[#F2F0EA] font-medium">{pct}%</span>
                    <span className="inline-flex items-center gap-1 text-[#6C6A65]">
                      <Icon.Book className="w-3.5 h-3.5" /> {rm.completedTopics} / {rm.totalTopics} topics
                    </span>
                  </div>
                  <div className="h-1 w-full bg-[#1C1F24] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${rm.accent === 'sage' ? 'bg-[#3E9B6F]' : 'bg-[#E05A3A]'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Footer Row */}
                <div className="pt-3 border-t border-[#262930] flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#6C6A65]">
                    <Icon.Clock className="w-3.5 h-3.5" /> {rm.duration}
                  </span>
                  <button className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#E05A3A] hover:text-[#C94B2D] cursor-pointer">
                    Open Roadmap <Icon.ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="p-12 text-center bg-[#15171A] border border-[#262930] rounded-lg text-[#9B9993] text-[14px]">
          No roadmaps match your current filter.
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SCREEN 3: EXPLORE (/dashboard/explore — Exact Match to Screenshot)
// ============================================================================

function ExploreScreen({ communityRoadmaps, onToggleLibrary, onGenerateOwn }) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All Levels');
  const [sortBy, setSortBy] = useState('Most Popular');

  const trending = communityRoadmaps.filter((c) => c.trendingRank !== null);

  const filtered = useMemo(() => {
    let list = communityRoadmaps.filter((c) => {
      const q = search.toLowerCase();
      const matchesQ =
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.creator.toLowerCase().includes(q);
      const matchesLvl = levelFilter === 'All Levels' || c.level === levelFilter;
      return matchesQ && matchesLvl;
    });
    if (sortBy === 'Most Popular') {
      list = [...list].sort((a, b) => b.stars - a.stars);
    } else if (sortBy === 'Most Topics') {
      list = [...list].sort((a, b) => b.topics - a.topics);
    }
    return list;
  }, [communityRoadmaps, search, levelFilter, sortBy]);

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 lg:py-10 space-y-6">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/30 font-mono-tech text-[11px] text-[#E05A3A] mb-2">
            Community Skill Catalog
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
            Explore Roadmaps
          </h1>
          <p className="text-[13.5px] text-[#9B9993] mt-1">
            Discover verified skill architectures created by community learners. Add any roadmap directly to your personal library and start mastering skills.
          </p>
        </div>

        <button
          onClick={onGenerateOwn}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[13px] font-medium text-[#F2F0EA] transition-colors shrink-0 cursor-pointer"
        >
          <Icon.Plus className="w-4 h-4 text-[#E05A3A]" /> Generate Your Own Path
        </button>
      </div>

      {/* Featured Container: MOST POPULAR SKILL PATHS */}
      <div className="p-5 rounded-lg bg-[#15171A] border border-[#262930] space-y-4">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-wider text-[#E05A3A] uppercase">
          <Icon.Trend className="w-4 h-4" /> MOST POPULAR SKILL PATHS
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {trending.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-md bg-[#121418] border border-[#262930] flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#E05A3A]">
                    #{item.trendingRank} TRENDING
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#D4A14A]">
                    <Icon.Star className="w-3 h-3" /> {item.stars}
                  </span>
                </div>
                <h3 className="text-[14.5px] font-semibold text-[#F2F0EA] line-clamp-1">{item.title}</h3>
                <p className="text-[12.5px] text-[#9B9993] line-clamp-2 mt-1">{item.description}</p>
              </div>
              <div className="pt-2 border-t border-[#262930] flex items-center justify-between font-mono-tech text-[11px]">
                <span className="text-[#6C6A65]">{item.topics} topics</span>
                <span className="inline-flex items-center gap-1 text-[#3E9B6F]">
                  <Icon.Check className="w-3 h-3" /> In Library
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-2.5 rounded-lg bg-[#15171A] border border-[#262930] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Icon.Search className="w-4 h-4 text-[#6C6A65] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search community roadmaps by skill, keywords, or creator..."
            className="w-full pl-9 pr-3 py-2 rounded-md bg-[#0E0F11] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3 py-1.5 rounded-md text-[12px] font-medium transition-colors cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-[#E05A3A] text-[#0E0F11] font-semibold'
                    : 'text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 rounded-md bg-[#0E0F11] border border-[#262930] text-[12px] text-[#F2F0EA] outline-none cursor-pointer"
          >
            <option value="Most Popular">Most Popular</option>
            <option value="Most Topics">Most Topics</option>
          </select>
        </div>
      </div>

      {/* 3-Column Grid of Community Roadmap Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors flex flex-col justify-between"
          >
            <div className="h-[2px] w-full bg-[#E05A3A]" />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                    {item.level}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] px-2 py-0.5 rounded-sm bg-[#D4A14A]/10 border border-[#D4A14A]/30 text-[#D4A14A]">
                    <Icon.Star className="w-3 h-3" /> {item.stars}
                  </span>
                </div>

                <h3 className="text-[15.5px] font-semibold text-[#F2F0EA] line-clamp-1 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[#9B9993] line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-4 font-mono-tech text-[11px] text-[#6C6A65]">
                <span className="inline-flex items-center gap-1">
                  <Icon.Book className="w-3.5 h-3.5" /> {item.topics} Topics
                </span>
                <span className="inline-flex items-center gap-1">
                  <Icon.Clock className="w-3.5 h-3.5" /> {item.duration}
                </span>
              </div>

              <div className="pt-3 border-t border-[#262930] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-6 h-6 rounded-full bg-[#E05A3A] text-[#0E0F11] text-[11px] font-bold flex items-center justify-center shrink-0">
                    {item.creatorInitial}
                  </div>
                  <span className="text-[12px] text-[#9B9993] truncate">{item.creator}</span>
                </div>

                <button
                  onClick={() => onToggleLibrary(item.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium border transition-colors cursor-pointer shrink-0 ${
                    item.inLibrary
                      ? 'bg-[#3E9B6F]/12 border-[#3E9B6F]/35 text-[#3E9B6F]'
                      : 'bg-[#1C1F24] border-[#363A44] text-[#F2F0EA] hover:border-[#E05A3A]'
                  }`}
                >
                  {item.inLibrary ? (
                    <>
                      <Icon.Check className="w-3 h-3" /> In Library
                    </>
                  ) : (
                    <>
                      <Icon.Plus className="w-3 h-3" /> Add to Library
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// SCREEN 4: AI MENTOR (/dashboard/mentor — Exact Match to Screenshot)
// ============================================================================

function AIMentorScreen({ roadmapCount }) {
  const [selectedScope, setSelectedScope] = useState('All Roadmaps');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const promptCards = [
    {
      title: 'Summarize a Roadmap',
      desc: 'Get a live progress card & next milestone.',
      icon: Icon.Book,
      reply:
        'Synced Progress Summary: You are 14% through "Machine Learning & Python Mastery Path" (1/7 topics complete). Next recommended milestone: NumPy Vectorization & Linear Algebra Foundations (~2.5 hrs).',
    },
    {
      title: 'Clear a Doubt',
      desc: 'Explain any concept using skills you already know.',
      icon: Icon.Question,
      reply:
        'Ready to break down any concept. Since you are actively working on React Development and Python, tell me which topic is blocking you and I will map it directly to mental models you already know.',
    },
    {
      title: 'Practice Questions',
      desc: 'Get targeted drills tailored to your goals.',
      icon: Icon.Target,
      reply:
        'Drill 01 (Python / ML): Given a 2D NumPy matrix of shape (1000, 12), how would you normalize each feature column to zero mean and unit variance without using a Python for-loop?',
    },
    {
      title: 'Quiz Me',
      desc: 'Take a quick multiple-choice mastery check.',
      icon: Icon.CheckCircle,
      reply:
        'Mastery Check [1/3]: In React, why should state updates that depend on the previous state value use a functional updater like setCount(c => c + 1)?\nA) It avoids stale closures during batched updates\nB) It forces synchronous DOM flushing\nC) It bypasses reconciliation',
    },
  ];

  const handleSend = (text, customReply) => {
    const trimmed = (text || input).trim();
    if (!trimmed) return;
    const reply =
      customReply ||
      `Context synced (${selectedScope}). Here is a structured breakdown for "${trimmed}": Focus on isolating the core mental model first, then validate it with one 15-minute hands-on exercise before moving to the next roadmap node.`;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: reply },
    ]);
    setInput('');
  };

  return (
    <div className="h-[calc(100vh-3.5rem)] lg:h-screen flex flex-col bg-[#0E0F11]">
      {/* Top Bar */}
      <div className="px-6 py-3.5 border-b border-[#262930] bg-[#121418] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-[16px] font-semibold text-[#F2F0EA]">AI Mentor</h1>
          <span className="font-mono-tech text-[11px] text-[#6C6A65]">
            {roadmapCount} roadmaps synced • 40 topics done • 3d streak
          </span>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedScope}
            onChange={(e) => setSelectedScope(e.target.value)}
            className="px-3 py-1.5 rounded-md bg-[#15171A] border border-[#262930] text-[12.5px] text-[#F2F0EA] outline-none cursor-pointer"
          >
            <option>All Roadmaps</option>
            <option>Machine Learning & Python</option>
            <option>React Development</option>
            <option>Blender 3D Pathway</option>
          </select>

          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] text-[12.5px] text-[#9B9993] hover:text-[#F2F0EA] cursor-pointer">
            <Icon.Bookmark className="w-3.5 h-3.5" /> Saved
          </button>

          <button
            onClick={() => setMessages([])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] text-[12.5px] text-[#F2F0EA] cursor-pointer"
          >
            <Icon.Plus className="w-3.5 h-3.5" /> New Chat
          </button>
        </div>
      </div>

      {/* Center Area */}
      <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col">
        {messages.length === 0 ? (
          <div className="my-auto max-w-2xl w-full mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                How can I help you learn today?
              </h2>
              <p className="text-[14px] text-[#9B9993]">
                Ask doubts, request practice questions, or generate a roadmap summary card.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promptCards.map((card) => {
                const IconComp = card.icon;
                return (
                  <button
                    key={card.title}
                    onClick={() => handleSend(card.title, card.reply)}
                    className="text-left p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] transition-colors cursor-pointer space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-[14.5px] font-semibold text-[#F2F0EA]">
                      <IconComp className="w-4 h-4 text-[#E05A3A]" />
                      <span>{card.title}</span>
                    </div>
                    <p className="text-[13px] text-[#9B9993]">{card.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl w-full mx-auto space-y-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border text-[14px] leading-relaxed whitespace-pre-line ${
                  m.role === 'user'
                    ? 'bg-[#1C1F24] border-[#363A44] text-[#F2F0EA] ml-auto max-w-xl'
                    : 'bg-[#15171A] border-[#262930] text-[#F2F0EA] mr-auto max-w-2xl'
                }`}
              >
                <div className="font-mono-tech text-[10px] uppercase text-[#6C6A65] mb-1.5">
                  {m.role === 'user' ? 'PRANAY DARA' : 'SKILLPATH AI MENTOR'}
                </div>
                {m.text}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Pinned Composer Bar */}
      <div className="p-4 sm:p-6 border-t border-[#262930] bg-[#0E0F11]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="max-w-3xl mx-auto flex items-center gap-2 p-2 rounded-lg bg-[#15171A] border border-[#262930] focus-within:border-[#E05A3A] transition-colors"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a doubt, request practice questions, or ask for a summary..."
            className="flex-1 bg-transparent px-3 py-2 text-[13.5px] text-[#F2F0EA] placeholder:text-[#6C6A65] outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[13px] font-semibold transition-colors cursor-pointer"
          >
            Send <Icon.Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// SCREEN 5: CREATE ROADMAP WIZARD (/dashboard/create — Exact Match Steps 1–5)
// ============================================================================

function CreateRoadmapWizard({ onCancel, onComplete }) {
  const [step, setStep] = useState(2); // Starts at Step 2 or Step 1 — user can go back/forward
  const [skill, setSkill] = useState('TypeScript & Systems Design');
  const [level, setLevel] = useState('Beginner');
  const [hours, setHours] = useState('5–10 hrs/week');
  const [goal, setGoal] = useState('');
  const [style, setStyle] = useState('Hands-on');

  const handleBack = () => {
    if (step === 1) onCancel();
    else setStep((s) => s - 1);
  };

  const handleGenerate = () => {
    onComplete({
      id: `custom-${Date.now()}`,
      title: `${skill || 'Custom Skill'} Mastery Path`,
      description: goal.trim() || `Personalized ${skill} roadmap tailored for ${style.toLowerCase()} learning at ${hours}.`,
      level,
      isPublic: true,
      stars: 0,
      completedTopics: 0,
      totalTopics: 8,
      duration: '~8 weeks',
      accent: 'vermilion',
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      {/* Top Stepper Row */}
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 text-[13px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer mr-2"
        >
          <Icon.ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex items-center">
          {[1, 2, 3, 4, 5].map((num, i) => {
            const isDone = num < step;
            const isActive = num === step;
            return (
              <React.Fragment key={num}>
                <button
                  onClick={() => setStep(num)}
                  className={`w-8 h-8 rounded-full font-mono-tech text-[12px] font-semibold flex items-center justify-center transition-colors cursor-pointer ${
                    isDone
                      ? 'bg-[#3E9B6F] text-[#0E0F11]'
                      : isActive
                      ? 'bg-[#E05A3A] text-[#0E0F11]'
                      : 'bg-[#1C1F24] border border-[#262930] text-[#6C6A65]'
                  }`}
                >
                  {isDone ? <Icon.Check className="w-3.5 h-3.5" /> : num}
                </button>
                {i < 4 && (
                  <div
                    className={`w-8 sm:w-12 h-[1.5px] ${
                      num < step ? 'bg-[#3E9B6F]' : 'bg-[#262930]'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Step 1: Skill */}
      {step === 1 && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              What skill do you want to master?
            </h1>
            <p className="text-[14px] text-[#9B9993]">
              Enter any technical, creative, or hands-on discipline
            </p>
          </div>
          <input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="e.g. Rust Systems Programming, Watercolor, Music Theory..."
            className="w-full px-4 py-3.5 rounded-lg bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] outline-none text-[15px] text-[#F2F0EA]"
          />
          <div className="flex flex-wrap gap-2">
            {['React & Next.js', 'Python for AI', '3D Modeling', 'Acoustic Guitar'].map((sug) => (
              <button
                key={sug}
                onClick={() => setSkill(sug)}
                className="px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] text-[12px] text-[#9B9993] hover:text-[#F2F0EA] cursor-pointer"
              >
                + {sug}
              </button>
            ))}
          </div>
          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold cursor-pointer"
            >
              Continue <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Current Level (Exact Match to Screenshot) */}
      {step === 2 && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              What&apos;s your current level?
            </h1>
            <p className="text-[14px] text-[#9B9993]">
              This helps us tailor the starting point of your roadmap
            </p>
          </div>

          <div className="space-y-3">
            {[
              { id: 'Beginner', stage: 'SEED STAGE', desc: "I've never done this before", icon: Icon.Seed },
              { id: 'Intermediate', stage: 'PLANT STAGE', desc: 'I know the fundamentals', icon: Icon.Plant },
              { id: 'Advanced', stage: 'TREE STAGE', desc: 'I already have experience', icon: Icon.Tree },
            ].map((opt) => {
              const IconComp = opt.icon;
              const selected = level === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setLevel(opt.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-colors flex items-center gap-4 cursor-pointer ${
                    selected
                      ? 'bg-[#1C1F24] border-[#E05A3A]'
                      : 'bg-[#15171A] border-[#262930] hover:border-[#363A44]'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${
                    selected ? 'bg-[#E05A3A]/12 border-[#E05A3A] text-[#E05A3A]' : 'bg-[#121418] border-[#262930] text-[#9B9993]'
                  }`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#F2F0EA]">{opt.id}</span>
                      <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#121418] border border-[#262930] text-[#9B9993]">
                        {opt.stage}
                      </span>
                    </div>
                    <div className="text-[13px] text-[#9B9993] mt-0.5">{opt.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold cursor-pointer"
            >
              Continue <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Weekly Time Commitment */}
      {step === 3 && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              How much time can you commit?
            </h1>
            <p className="text-[14px] text-[#9B9993]">
              We&apos;ll pace your milestones to match your weekly schedule
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: '2–4 hrs/week', label: 'Casual', sub: '2–4 hrs / week' },
              { id: '5–10 hrs/week', label: 'Steady', sub: '5–10 hrs / week' },
              { id: '15+ hrs/week', label: 'Intensive', sub: '15+ hrs / week' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setHours(t.id)}
                className={`p-5 rounded-lg border text-center transition-colors cursor-pointer ${
                  hours === t.id
                    ? 'bg-[#1C1F24] border-[#E05A3A]'
                    : 'bg-[#15171A] border-[#262930] hover:border-[#363A44]'
                }`}
              >
                <div className="text-[15px] font-semibold text-[#F2F0EA]">{t.label}</div>
                <div className="font-mono-tech text-[11px] text-[#9B9993] mt-1">{t.sub}</div>
              </button>
            ))}
          </div>
          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(4)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold cursor-pointer"
            >
              Continue <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Goal (Exact Match to Screenshot) */}
      {step === 4 && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              What&apos;s your goal?
            </h1>
            <p className="text-[14px] text-[#9B9993]">
              Tell us what you want to achieve
            </p>
          </div>

          <textarea
            rows={5}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g. Become a professional frontend developer"
            className="w-full p-4 rounded-lg bg-[#15171A] border border-[#E05A3A] outline-none text-[14.5px] text-[#F2F0EA] placeholder:text-[#6C6A65] resize-none"
          />

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setStep(5)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold cursor-pointer"
            >
              Continue <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Step 5: Learning Style (Exact Match to Screenshot) */}
      {step === 5 && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              How do you like to learn?
            </h1>
            <p className="text-[14px] text-[#9B9993]">
              We&apos;ll prioritize resources that match your style
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { id: 'Video', icon: Icon.Video },
              { id: 'Reading', icon: Icon.Book },
              { id: 'Hands-on', icon: Icon.Code },
              { id: 'Projects', icon: Icon.Folder },
              { id: 'Mixed', icon: Icon.Shuffle },
            ].map((s) => {
              const IconComp = s.icon;
              const selected = style === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setStyle(s.id)}
                  className={`p-5 rounded-lg border flex flex-col items-center justify-center gap-2.5 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#1C1F24] border-[#E05A3A] text-[#F2F0EA]'
                      : 'bg-[#15171A] border-[#262930] hover:border-[#363A44] text-[#9B9993]'
                  }`}
                >
                  <IconComp className={`w-5 h-5 ${selected ? 'text-[#E05A3A]' : 'text-[#9B9993]'}`} />
                  <span className="text-[13.5px] font-medium">{s.id}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={handleGenerate}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Generate My Roadmap <Icon.ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// SCREEN 6: SETTINGS (/dashboard/settings — Exact Match to Screenshot)
// ============================================================================

function SettingsScreen({ roadmaps, onDelete, onLogOut }) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 lg:py-10 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
          Account & System Settings
        </h1>
        <p className="text-[13.5px] text-[#9B9993] mt-1">
          Manage your account session, data storage, and custom roadmaps
        </p>
      </div>

      {/* Card 1: Account & Authentication */}
      <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-5">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
          <Icon.Profile className="w-4 h-4 text-[#E05A3A]" />
          <span>Account & Authentication</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#262930]">
          <div>
            <div className="text-[15px] font-semibold text-[#F2F0EA]">Pranay Dara</div>
            <div className="text-[13px] text-[#9B9993]">pranaydara09@gmail.com</div>
            <div className="font-mono-tech text-[11px] text-[#E05A3A] mt-0.5">@pranaydara09</div>
          </div>

          <button
            onClick={onLogOut}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#D64545]/10 hover:bg-[#D64545]/20 border border-[#D64545]/40 text-[#D64545] text-[13px] font-medium transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Icon.LogOut className="w-4 h-4" /> Log Out
          </button>
        </div>
      </div>

      {/* Card 2: Roadmaps List */}
      <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
            <Icon.Layers className="w-4 h-4 text-[#E05A3A]" />
            <span>Roadmaps ({roadmaps.length})</span>
          </div>
          <span className="text-[12px] text-[#6C6A65]">Delete any individual roadmap</span>
        </div>

        <div className="divide-y divide-[#262930]">
          {roadmaps.map((rm) => (
            <div key={rm.id} className="py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[14px] font-medium text-[#F2F0EA] truncate">{rm.title}</div>
                <div className="font-mono-tech text-[11px] text-[#6C6A65] mt-0.5">
                  Level: {rm.level.toLowerCase()} • {rm.completedTopics}/{rm.totalTopics} topics
                </div>
              </div>

              <button
                onClick={() => onDelete(rm.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D64545]/10 hover:bg-[#D64545]/20 border border-[#D64545]/35 text-[#D64545] text-[12px] font-medium transition-colors cursor-pointer shrink-0"
              >
                <Icon.Trash className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SCREEN 7: PROFILE (/dashboard/profile — Exact Match to Screenshots)
// ============================================================================

function ProfileScreen({ roadmapCount }) {
  const [weeklyHours, setWeeklyHours] = useState(5);
  const [interestInput, setInterestInput] = useState('');
  const [interests, setInterests] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [skills, setSkills] = useState([]);
  const [goals, setGoals] = useState('');

  const addInterest = (val) => {
    const clean = val.trim();
    if (clean && !interests.includes(clean)) {
      setInterests((prev) => [...prev, clean]);
    }
    setInterestInput('');
  };

  const addSkill = (val) => {
    const clean = val.trim();
    if (clean && !skills.includes(clean)) {
      setSkills((prev) => [...prev, clean]);
    }
    setSkillInput('');
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 lg:py-10 space-y-6">
      {/* Top Profile Header Card */}
      <div className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
        <div className="h-[2px] w-full bg-[#E05A3A]" />
        <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-[#E05A3A] text-[#0E0F11] text-2xl font-bold flex items-center justify-center shrink-0">
            P
          </div>
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-bold text-[#F2F0EA]">Pranay Dara</h1>
              <span className="font-mono-tech text-[11px] px-2 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[#E05A3A]">
                @pranaydara09
              </span>
            </div>
            <div className="text-[13px] text-[#9B9993]">pranaydara09@gmail.com</div>
            <div className="flex flex-wrap items-center gap-5 pt-1 font-mono-tech text-[11.5px] text-[#9B9993]">
              <span className="inline-flex items-center gap-1.5">
                <Icon.Flame className="w-3.5 h-3.5 text-[#D4A14A]" /> <strong className="text-[#F2F0EA]">3 Days</strong> Streak
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon.Book className="w-3.5 h-3.5 text-[#3E9B6F]" /> <strong className="text-[#F2F0EA]">{roadmapCount}</strong> Roadmaps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon.CheckCircle className="w-3.5 h-3.5 text-[#E05A3A]" /> <strong className="text-[#F2F0EA]">40</strong> Topics Completed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 1: Basic Account Information */}
      <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-5">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
          <Icon.Profile className="w-4 h-4 text-[#E05A3A]" />
          <span>Basic Account Information</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
              USERNAME *
            </label>
            <div className="flex items-center px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px]">
              <span className="text-[#6C6A65] mr-1.5">@</span>
              <input
                type="text"
                defaultValue="pranaydara09"
                className="bg-transparent text-[#F2F0EA] outline-none w-full"
              />
            </div>
            <p className="text-[11px] text-[#6C6A65]">
              Unique handle used for your profile and shared paths
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
              FULL NAME
            </label>
            <input
              type="text"
              defaultValue="Pranay Dara"
              className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px] text-[#F2F0EA] outline-none focus:border-[#E05A3A]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
            EMAIL ADDRESS
          </label>
          <div className="flex items-center justify-between px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930]">
            <div className="flex items-center gap-2 text-[13.5px] text-[#9B9993]">
              <Icon.Mail className="w-4 h-4 text-[#6C6A65]" />
              <span>pranaydara09@gmail.com</span>
            </div>
            <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#3E9B6F]/12 border border-[#3E9B6F]/35 text-[#3E9B6F]">
              VERIFIED
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: AI Personalization Engine */}
      <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
            <Icon.Cpu className="w-4 h-4 text-[#E05A3A]" />
            <span>AI Personalization Engine</span>
          </div>
          <p className="text-[12.5px] text-[#9B9993] mt-1">
            Information here helps SkillPath AI build fine-tuned, custom roadmaps adapted to your background.
          </p>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
              <Icon.Briefcase className="w-3.5 h-3.5 text-[#E05A3A]" /> CURRENT PROFESSION / OCCUPATION
            </label>
            <select className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px] text-[#F2F0EA] outline-none">
              <option>Select your occupation...</option>
              <option>Software Engineer</option>
              <option>Student</option>
              <option>Product Designer</option>
              <option>Independent Creator</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
              <Icon.Cap className="w-3.5 h-3.5 text-[#E05A3A]" /> ACADEMIC / CAREER LEVEL
            </label>
            <select className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px] text-[#F2F0EA] outline-none">
              <option>Select level...</option>
              <option>Undergraduate</option>
              <option>Junior / Entry-Level</option>
              <option>Mid-Level</option>
              <option>Senior / Lead</option>
            </select>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
              <Icon.Book className="w-3.5 h-3.5 text-[#E05A3A]" /> PREFERRED LEARNING STYLE
            </label>
            <select className="w-full px-3 py-2.5 rounded-md bg-[#1C1F24] border border-[#262930] text-[13.5px] text-[#F2F0EA] outline-none">
              <option>Mixed & Balanced (Recommended)</option>
              <option>Hands-on Projects First</option>
              <option>Deep Reading & Docs</option>
              <option>Video-Guided</option>
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase">
              <span className="flex items-center gap-1.5 text-[#9B9993]">
                <Icon.Clock className="w-3.5 h-3.5 text-[#E05A3A]" /> WEEKLY LEARNING HOURS:
              </span>
              <span className="text-[#E05A3A] font-semibold">{weeklyHours} HRS/WEEK</span>
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(Number(e.target.value))}
              className="w-full editorial-slider"
            />
            <div className="flex justify-between font-mono-tech text-[10px] text-[#6C6A65]">
              <span>Casual (1h)</span>
              <span>Steady (10h)</span>
              <span>Intensive (20h)</span>
            </div>
          </div>
        </div>

        {/* Areas of Interest */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase">
            <span className="text-[#9B9993]">AREAS OF INTEREST & PASSIONS</span>
            <span className="text-[#6C6A65]">{interests.length} SELECTED</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={interestInput}
              onChange={(e) => setInterestInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addInterest(interestInput)}
              placeholder="Type an interest (e.g. Next.js, Robotics, Chess)..."
              className="flex-1 px-3 py-2 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65]"
            />
            <button
              onClick={() => addInterest(interestInput)}
              className="px-4 py-2 rounded-md bg-[#1C1F24] hover:bg-[#262930] border border-[#363A44] text-[12.5px] font-medium text-[#F2F0EA] cursor-pointer"
            >
              + Add
            </button>
          </div>
          {interests.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {interests.map((item) => (
                <span
                  key={item}
                  onClick={() => setInterests((prev) => prev.filter((x) => x !== item))}
                  className="px-2.5 py-1 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[11.5px] text-[#E05A3A] cursor-pointer"
                >
                  {item} ×
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6C6A65]">
            <span>Suggestions:</span>
            {['Web Development', 'Artificial Intelligence', 'Data Science', 'Mobile Apps', 'Cloud & DevOps'].map((s) => (
              <button
                key={s}
                onClick={() => addInterest(s)}
                className="px-2.5 py-0.5 rounded-sm bg-[#121418] hover:bg-[#1C1F24] border border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] cursor-pointer"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>

        {/* Current Skills */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between font-mono-tech text-[10.5px] uppercase">
            <span className="text-[#9B9993]">CURRENT SKILLS ALREADY LEARNED</span>
            <span className="text-[#6C6A65]">{skills.length} SKILLS</span>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSkill(skillInput)}
              placeholder="Type a skill you know (e.g. Python, Figma, Tailwind)..."
              className="flex-1 px-3 py-2 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65]"
            />
            <button
              onClick={() => addSkill(skillInput)}
              className="px-4 py-2 rounded-md bg-[#1C1F24] hover:bg-[#262930] border border-[#363A44] text-[12.5px] font-medium text-[#F2F0EA] cursor-pointer"
            >
              + Add
            </button>
          </div>
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {skills.map((item) => (
                <span
                  key={item}
                  onClick={() => setSkills((prev) => prev.filter((x) => x !== item))}
                  className="px-2.5 py-1 rounded-sm bg-[#3E9B6F]/12 border border-[#3E9B6F]/35 text-[11.5px] text-[#3E9B6F] cursor-pointer"
                >
                  {item} ×
                </span>
              ))}
            </div>
          )}
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-[#6C6A65]">
            <span>Suggestions:</span>
            {['JavaScript', 'Python', 'React', 'HTML & CSS', 'Node.js', 'Git / GitHub'].map((s) => (
              <button
                key={s}
                onClick={() => addSkill(s)}
                className="px-2.5 py-0.5 rounded-sm bg-[#121418] hover:bg-[#1C1F24] border border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] cursor-pointer"
              >
                + {s}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Learning Goals */}
        <div className="space-y-1.5">
          <label className="block font-mono-tech text-[10.5px] text-[#9B9993] uppercase">
            PRIMARY LEARNING GOALS & NOTES
          </label>
          <textarea
            rows={3}
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
            placeholder="e.g. Preparing for an upcoming junior full-stack developer role, or learning how to train local LLMs from scratch."
            className="w-full p-3 rounded-md bg-[#1C1F24] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] resize-none"
          />
        </div>
      </div>
    </div>
  );
}