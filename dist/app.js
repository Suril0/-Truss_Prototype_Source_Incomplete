'use strict';

const app = document.getElementById('app');
const storageKey = 'truss-wireframes-v2';
const defaultUserAvatar = 'assets/avatar-ansh.jpg';

/* ============================================================================
 * TRUSS UNIFIED ICON SYSTEM — Lucide 24x24 (Token-Scaled)
 * All UI icons inherit stroke-width from --icon-stroke-regular (1.75),
 * size from --icon-size-xs/sm/md/lg/xl (14/16/18/20/24px), and currentColor.
 * Single canonical Back icon (TRUSS_ICONS.arrowLeft) used on EVERY screen.
 * ========================================================================== */
const lucide = (body, cls = 'ic-md') => `<svg class="lucide ${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const TRUSS_ICONS = {
  // Navigation (single unified Back arrow across the entire platform)
  arrowLeft: lucide('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', 'ic-lg'),
  arrowRight: lucide('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 'ic-sm'),
  arrowUpRight: lucide('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>', 'ic-sm'),
  chevronDown: lucide('<path d="m6 9 6 6 6-6"/>', 'ic-sm'),
  chevronRight: lucide('<path d="m9 18 6-6-6-6"/>', 'ic-sm'),
  x: lucide('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 'ic-md'),
  xSmall: lucide('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', 'ic-xs'),

  // Core Actions
  search: lucide('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', 'ic-md'),
  listFilter: lucide('<path d="M3 6h18"/><path d="M7 12h10"/><path d="M10 18h4"/>', 'ic-sm'),
  plus: lucide('<path d="M5 12h14"/><path d="M12 5v14"/>', 'ic-md'),
  plusSmall: lucide('<path d="M5 12h14"/><path d="M12 5v14"/>', 'ic-xs'),
  plusCircle: lucide('<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>', 'ic-md'),
  check: lucide('<path d="M20 6 9 17l-5-5"/>', 'ic-xs'),
  checkCircle: lucide('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', 'ic-md'),
  circle: lucide('<circle cx="12" cy="12" r="10"/>', 'ic-md'),
  moreHorizontal: lucide('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>', 'ic-md'),
  moreVertical: lucide('<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>', 'ic-md'),
  pencil: lucide('<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>', 'ic-md'),
  squarePen: lucide('<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>', 'ic-md'),
  trash2: lucide('<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>', 'ic-md'),

  // App Shell & People
  home: lucide('<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', 'ic-xl'),
  searchNav: lucide('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>', 'ic-xl'),
  plusNav: lucide('<path d="M5 12h14"/><path d="M12 5v14"/>', 'ic-xl'),
  users: lucide('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', 'ic-md'),
  usersNav: lucide('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', 'ic-xl'),
  user: lucide('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', 'ic-md'),
  userNav: lucide('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>', 'ic-xl'),
  userPlus: lucide('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/>', 'ic-md'),
  userMinus: lucide('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" x2="16" y1="11" y2="11"/>', 'ic-md'),
  bell: lucide('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>', 'ic-lg'),
  bellRing: lucide('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/><path d="M22 8c0-2.3-.8-4.3-2-6"/>', 'ic-md'),

  // Social & Engagement
  heart: lucide('<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>', 'ic-sm'),
  messageCircle: lucide('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>', 'ic-sm'),
  bookmark: lucide('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>', 'ic-sm'),
  share2: lucide('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>', 'ic-sm'),
  share: lucide('<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/>', 'ic-md'),
  externalLink: lucide('<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>', 'ic-sm'),
  eye: lucide('<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>', 'ic-sm'),
  sparkles: lucide('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>', 'ic-xs'),

  // Utility, Media, Settings & Disciplines
  mapPin: lucide('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>', 'ic-xs'),
  calendar: lucide('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>', 'ic-md'),
  clock: lucide('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', 'ic-sm'),
  camera: lucide('<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>', 'ic-sm'),
  link: lucide('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>', 'ic-md'),
  copy: lucide('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>', 'ic-sm'),
  settings: lucide('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>', 'ic-md'),
  shield: lucide('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>', 'ic-md'),
  shieldCheck: lucide('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>', 'ic-md'),
  lock: lucide('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', 'ic-sm'),
  logOut: lucide('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>', 'ic-md'),
  qrCode: lucide('<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>', 'ic-md'),
  download: lucide('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>', 'ic-sm'),
  fileText: lucide('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>', 'ic-sm'),
  mail: lucide('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>', 'ic-md'),
  globe: lucide('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>', 'ic-sm'),
  helpCircle: lucide('<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>', 'ic-md'),
  alertTriangle: lucide('<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>', 'ic-md'),
  banknote: lucide('<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>', 'ic-md'),
  barChart2: lucide('<line x1="18" x2="18" y1="20" y2="10"/><line x1="12" x2="12" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="14"/>', 'ic-sm'),
  trendingUp: lucide('<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>', 'ic-md'),
  sun: lucide('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>', 'ic-md'),
  wrench: lucide('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', 'ic-md'),
  box: lucide('<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>', 'ic-md'),
  compass: lucide('<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>', 'ic-md'),
  audioLines: lucide('<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>', 'ic-md'),
  idCard: lucide('<path d="M16 10h2"/><path d="M16 14h2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect x="2" y="5" width="20" height="14" rx="2"/>', 'ic-md'),
  network: lucide('<rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/>', 'ic-md'),
  diamond: lucide('<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>', 'ic-xs'),
  briefcase: lucide('<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>', 'ic-md'),
  rotateCcw: lucide('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>', 'ic-sm'),
  star: lucide('<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>', 'ic-md')
};
const defaultCrewsSeed = [
  {
    id: 'crew-stage-rigging',
    name: 'Event Setup & Decor Crew',
    photo: 'assets/post-flow/step1_media_picker_01.jpg',
    description: 'Full-service event setup, stage decor, lighting, and venue production crew.',
    location: 'Mumbai, India',
    memberIds: ['ansh-kapadia', 'rohan-varma', 'kabir', 'aarav-mehta', 'rahul', 'pooja-sundaram'],
    adminId: 'ansh-kapadia'
  },
  {
    id: 'crew-foh-audio',
    name: 'Live Sound & DJ Crew',
    photo: 'assets/post-sound-stage.jpg',
    description: 'Live sound setup, music mixing, and audio production for weddings and events.',
    location: 'Bengaluru, India',
    memberIds: ['pooja-sundaram', 'keshav', 'ananya-roy', 'aarav-mehta'],
    adminId: 'pooja-sundaram'
  },
  {
    id: 'crew-light-dmx',
    name: 'DMX & Visuals',
    photo: 'assets/post-flow/step1_media_picker_07.jpg',
    description: 'Timecode show programming, robotic beam arrays, and stage visual engines.',
    location: 'New Delhi, India',
    memberIds: ['rahul', 'sid', 'rohan-varma', 'elena-rostova', 'yash'],
    adminId: 'rahul'
  },
  {
    id: 'c1',
    name: 'Need crew',
    photo: 'assets/home-photo-1.png',
    description: '36-hour creative hackathon at IIT Delhi bringing together designers, stage managers, and storytellers.',
    location: 'IIT Delhi, New Delhi',
    memberIds: ['rahul', 'anika-rao', 'ansh-kapadia', 'sid', 'vikram-patel', 'maya-sen', 'tara-mehta', 'aradhya', 'kabir', 'keshav', 'pooja-sundaram', 'aarav-mehta'],
    adminId: 'rahul'
  }
];
const seed = {
  profile: { signedIn: true, name: 'Ansh Kapadia', handle: '@ansh.intent', role: 'Event Design & Experience', primaryCategory: 'Event Design & Experience', extraDisciplines: ['Event / Experience Designer', 'Stage & Set Designer', 'Lighting / Spatial Experience Designer'], hardSkills: ['Stage, set & floor-plan planning', 'Decor & spatial design', 'Graphic / 3D design', 'Lighting & sound operation', 'Production management'], softSkills: ['Creativity', 'Teamwork & collaboration', 'Attention to detail', 'Problem-solving', 'Client handling'], city: 'Greenpoint, Brooklyn • NY', extraLocations: ['Mumbai'], bio: 'founder of intent studio, designer by profession', website: 'https://intentstudio.design', contacts: { instagram: '@ansh.intent', whatsapp: '+1 917 555 0148', email: 'ansh@intentstudio.design' }, affiliations: ['Intent Studio'], showVerifiedBadge: true, showDisciplineBadge: true, avatar: defaultUserAvatar, interests: ['Design', 'Venue Acoustics', 'Rigging'], stats: { projects: '42', followers: '3.4k', following: '582' } },
  events: [
    { id: 'e1', title: 'seedhe maut show', category: 'Show', date: 'Tonight, 10 PM', venue: 'JNS Stadium, Delhi', venueId: 'v3', price: '$24', detail: 'Tier 2', image: 'assets/event-1.png', lineup: ['encore', 'calm', '+2 more'], spots: '180 spots left', saved: false },
    { id: 'e2', title: 'design workshop', category: 'Design', date: 'Saturday, 4 PM', venue: 'IIT Delhi · Innovation Park', venueId: 'v2', price: 'Free', detail: 'Limited entry', image: 'assets/event-2.png', lineup: ['Studio Truss', 'ansh'], spots: 'Limited entry', saved: false },
    { id: 'e3', title: 'Afterlight Live', category: 'Music', date: 'Friday, 8 PM', venue: 'The Black Box Annex, Mumbai', venueId: 'v1', price: '$18', detail: 'General admission', image: 'assets/event-1.png', lineup: ['Afterlight', 'Rhea'], spots: 'Tickets available', saved: false }
  ],
  feedPosts: [
    {
      id: 'fp1', kind: 'event', audience: 'Designer', author: 'Ansh Kapadia', handle: '@ansh.intent', time: '18m ago',
      category: 'FIGCOM', title: 'Designer Jamming', location: 'Bengaluru, Karnataka',
      tag: 'CONFERENCE', tags: ['#designer', '#figma', '#conference'],
      avatar: defaultUserAvatar,
      image: 'assets/post-design-studio.jpg',
      images: ['assets/post-design-studio.jpg', 'assets/home-photo-1.png', 'assets/post-gallery-night.jpg'],
      body: 'Had an opportunity to work for figma to organize figcom as an event speaker. had great experience',
      projectMeta: { timeline: 'Nov 2026 · 1-day sprint', team: 'Ansh + 6 people', deliverables: 'Live talk, Figma kit & showcase' },
      likes: 142, comments: 28, liked: false, saved: false, featured: true, eventId: 'e1'
    },
    {
      id: 'fp-sid', kind: 'event', audience: 'Designer', author: 'Sid', handle: '@sid.intent', time: '20m ago',
      category: 'FIGCOM', title: 'Designer Jamming', location: 'Bengaluru, Karnataka',
      tag: 'CONFERENCE', tags: ['#designer', '#figma', '#conference'],
      avatar: 'assets/profile.png',
      image: 'assets/post-gallery-night.jpg',
      images: ['assets/post-gallery-night.jpg', 'assets/post-design-studio.jpg', 'assets/home-photo-2.png'],
      body: 'Had an opportunity to work for figma to organize figcom as an event speaker. had great experience',
      projectMeta: { timeline: 'Nov 2026 · Community panel', team: 'Sid + 4 people', deliverables: 'Design systems talk & live critique' },
      likes: 142, comments: 28, liked: false, saved: false, featured: true, eventId: 'e2'
    },
    {
      id: 'fp2', kind: 'crew', audience: 'Manager', author: 'Rahul', handle: '@rahul.collective', time: '2h ago',
      category: 'HACKATHON', title: 'Need crew', location: 'IIT Delhi, New Delhi',
      tag: 'CREW CALL', tags: ['#hackathon', '#manager', '#crew'],
      image: 'assets/home-photo-1.png',
      images: ['assets/home-photo-1.png', 'assets/home-photo-2.png', 'assets/home-photo-3.png', 'assets/post-design-studio.jpg'],
      body: 'We are organizing a 36-hour creative hackathon at IIT Delhi Innovation Park bringing together product designers, stage managers, speakers, and visual storytellers. Looking for hands-on crew members to co-run stage ops, hospitality, and live documentation.',
      projectMeta: { timeline: 'Dec 2026 · Weekend build', team: 'Rahul + 12 people', deliverables: 'Stage ops, mentorship & showcase night' },
      likes: 89, comments: 12, liked: false, saved: false, circleId: 'c1'
    },
    {
      id: 'fp3', kind: 'event', audience: 'Musician', author: 'Keshav', handle: '@keshav.sound', time: '3h ago',
      category: 'LIVE SET', title: 'Afterhours Warehouse', location: 'The Black Box Annex, Mumbai',
      tag: 'MUSIC', tags: ['#musician', '#live', '#synth'],
      image: 'assets/post-sound-stage.jpg',
      images: ['assets/post-sound-stage.jpg', 'assets/home-feature.png', 'assets/event-1.png'],
      body: 'Dialed in a quadraphonic analog synth and percussion rig inside The Black Box Annex for an intimate late-night live session. Blending deep house textures with live modular loops and reactive beam lighting.',
      projectMeta: { timeline: 'Friday · 9 PM – 2 AM', team: 'Keshav + Afterlight AV', deliverables: '90-min live set & spatial audio mix' },
      likes: 196, comments: 31, liked: false, saved: false, featured: true, eventId: 'e3'
    },
    {
      id: 'fp4', kind: 'crew', audience: 'Filmmaker', author: 'Maya Sen', handle: '@maya.frames', time: '4h ago',
      category: 'SHORT FILM', title: 'Twilight Rooftop Reel', location: 'Hauz Khas Terrace, Delhi',
      tag: 'CINEMA', tags: ['#filmmaker', '#cinema', '#bts'],
      image: 'assets/post-film-set.jpg',
      images: ['assets/post-film-set.jpg', 'assets/home-photo-2.png', 'assets/post-sound-stage.jpg', 'assets/post-gallery-night.jpg'],
      body: 'Wrapped golden-hour principal photography for a 7-minute visual essay capturing Delhi’s independent rooftop music and art spaces. Shot anamorphic with a compact 5-person handheld crew.',
      projectMeta: { timeline: 'In post-production', team: 'Maya Sen + 4-person camera unit', deliverables: '7-min short film & 35mm stills' },
      likes: 164, comments: 19, liked: false, saved: false
    },
    {
      id: 'fp5', kind: 'event', audience: 'Curator', author: 'Tara Mehta', handle: '@tara.curates', time: '5h ago',
      category: 'EXHIBITION', title: 'Terracotta & Light', location: 'Ballard Estate Loft, Mumbai',
      tag: 'CURATION', tags: ['#curator', '#exhibition', '#sculpture'],
      image: 'assets/post-gallery-night.jpg',
      images: ['assets/post-gallery-night.jpg', 'assets/home-photo-1.png', 'assets/venue-1.png'],
      body: 'Curated a three-night pop-up exhibition pairing tactile terracotta sculptures with frosted glass and warm tungsten light installations by nine independent makers from Mumbai and Pune.',
      projectMeta: { timeline: 'Open through Sunday', team: 'Tara Mehta · 9 featured artists', deliverables: 'Pop-up gallery & catalog zine' },
      likes: 218, comments: 24, liked: false, saved: false, featured: true
    },
    {
      id: 'fp6', kind: 'event', audience: 'Anchor', author: 'Aradhya', handle: '@aradhya.live', time: '6h ago',
      category: 'STAGE NIGHT', title: 'Open Mic & Conversations', location: 'Indiranagar Courtyard, Bengaluru',
      tag: 'ANCHOR', tags: ['#anchor', '#hosting', '#community'],
      image: 'assets/home-feature.png',
      images: ['assets/home-feature.png', 'assets/home-photo-3.png', 'assets/post-sound-stage.jpg'],
      body: 'Hosted an unscripted night of indie performances, rapid-fire founder stories, and live Q&A sessions with a packed courtyard crowd in Indiranagar.',
      projectMeta: { timeline: 'Bi-weekly series · Vol. 6', team: 'Aradhya + Courtyard Collective', deliverables: 'Live hosting & community recap' },
      likes: 112, comments: 15, liked: false, saved: false
    },
    {
      id: 'fp7', kind: 'crew', audience: 'Photographer', author: 'Vikram Patel', handle: '@vikram.lens', time: '8h ago',
      category: 'PHOTO WALK', title: 'Golden Hour Portrait Series', location: 'Lodhi Art District, Delhi',
      tag: 'EDITORIAL', tags: ['#photographer', '#portraits', '#editorial'],
      image: 'assets/post-film-set.jpg',
      images: ['assets/post-film-set.jpg', 'assets/post-gallery-night.jpg', 'assets/home-photo-1.png', 'assets/post-design-studio.jpg'],
      body: 'Documented fourteen neighborhood artists, muralists, and musicians across Lodhi Colony during twilight using natural bounce light and medium-format film stocks.',
      projectMeta: { timeline: 'Editorial zine · Issue 03', team: 'Vikram Patel + 2 photo assistants', deliverables: '42-frame print series & digital gallery' },
      likes: 134, comments: 17, liked: false, saved: false
    },
    {
      id: 'fp8', kind: 'event', audience: 'Producer', author: 'Kabir', handle: '@kabir.stage', time: '11h ago',
      category: 'PRODUCTION', title: 'Modular Stage Build 04', location: 'Lower Parel Warehouse, Mumbai',
      tag: 'PRODUCER', tags: ['#producer', '#stage', '#lighting'],
      image: 'assets/venue-1.png',
      images: ['assets/venue-1.png', 'assets/post-sound-stage.jpg', 'assets/home-photo-2.png'],
      body: 'Designed and produced a full 360-degree timber-and-steel stage build with overhead warm tungsten trusses, acoustic baffling, and modular bar seating for 400 guests.',
      projectMeta: { timeline: '48-hour load-in', team: 'Kabir Stage Works · 18 crew', deliverables: 'Spatial design, rigging & lighting plot' },
      likes: 178, comments: 21, liked: false, saved: false, featured: true
    },
    {
      id: 'fp9', kind: 'event', audience: 'Sound Artist', author: 'Ananya Roy', handle: '@ananya.audio', time: '1d ago',
      category: 'SOUND LAB', title: 'ANALOG SYNTH SESSION', location: 'Baner Sound Studio, Pune',
      tag: 'SOUND', tags: ['#soundartist', '#modular', '#audio'],
      image: 'assets/event-1.png',
      images: ['assets/event-1.png', 'assets/post-sound-stage.jpg', 'assets/home-feature.png'],
      body: 'Recorded an all-hardware ambient and percussive soundscape built for an upcoming architectural light projection. Open patch notes and stems shared with studio attendees.',
      projectMeta: { timeline: 'Studio residency · Week 2', team: 'Ananya Roy + acoustic engineer', deliverables: 'Spatial audio score & live stem pack' },
      likes: 151, comments: 14, liked: false, saved: false
    },
    {
      id: 'fp10', kind: 'crew', audience: 'Designer', author: 'Sofia', handle: '@sofia.type', time: '1d ago',
      category: 'PRINT JAM', title: 'Type & Risograph Workshop', location: 'Jubilee Hills Studio, Hyderabad',
      tag: 'DESIGN', tags: ['#designer', '#typography', '#print'],
      image: 'assets/post-design-studio.jpg',
      images: ['assets/post-design-studio.jpg', 'assets/post-gallery-night.jpg', 'assets/event-2.png', 'assets/home-photo-3.png'],
      body: 'Ran a weekend risograph and kinetic poster jam exploring bilingual Devanagari-Latin display typography. Every participant printed a limited edition of 25 posters to trade.',
      projectMeta: { timeline: 'Weekend workshop · 24 makers', team: 'Sofia Type Studio', deliverables: '120 limited risograph prints' },
      likes: 205, comments: 29, liked: false, saved: false, eventId: 'e2'
    },
    {
      id: 'fp11', kind: 'event', audience: 'Manager', author: 'Siddharth', handle: '@sid.produces', time: '2d ago',
      category: 'POP-UP', title: 'INDEPENDENT MAKERS MARKET', location: 'Dhan Mill Compound, Delhi',
      tag: 'COMMUNITY', tags: ['#manager', '#popup', '#makers'],
      image: 'assets/event-2.png',
      images: ['assets/event-2.png', 'assets/home-photo-1.png', 'assets/post-gallery-night.jpg'],
      body: 'Coordinated 32 independent studios, vinyl selectors, and specialty coffee counters across Dhan Mill Compound for a sunlit Sunday showcase.',
      projectMeta: { timeline: '1,200+ visitors', team: 'Studio Truss Ops', deliverables: 'Vendor curation, layout & schedule' },
      likes: 129, comments: 11, liked: false, saved: false
    },
    {
      id: 'fp12', kind: 'event', audience: 'Anchor', author: 'Yash', handle: '@yash.hosts', time: '2d ago',
      category: 'FIRESIDE', title: 'CREATIVE FOUNDERS NIGHT', location: 'Koramangala Loft, Bengaluru',
      tag: 'DIALOGUE', tags: ['#anchor', '#founders', '#design'],
      image: 'assets/home-photo-2.png',
      images: ['assets/home-photo-2.png', 'assets/post-design-studio.jpg', 'assets/venue-1.png'],
      body: 'Moderated an intimate fireside conversation with independent studio founders, venue owners, and festival directors on building sustainable creative collectives.',
      projectMeta: { timeline: 'Sold-out evening · 80 seats', team: 'Yash + Koramangala Loft', deliverables: 'Moderated panel & audio archive' },
      likes: 94, comments: 9, liked: false, saved: false
    }
  ],
  venues: [
    { id: 'v1', name: 'The Black Box Annex', area: 'Mumbai · Multi-Tier Soundspace', image: 'assets/venue-1.png', rating: '4.9', events: '1 sample event', hours: 'Hours not verified' },
    { id: 'v2', name: 'Innovation Park Spot', area: 'IIT Delhi · Delhi', image: 'assets/home-photo-1.png', rating: 'Not verified', events: '1 sample event', hours: 'Hours not verified' },
    { id: 'v3', name: 'JNS Stadium', area: 'Delhi · Live events', image: 'assets/home-photo-2.png', rating: 'Not verified', events: '1 sample event', hours: 'Hours not verified' }
  ],
  artists: [
    { id: 'a1', name: 'rahul singh', role: 'founder · designer', city: 'Delhi', followers: '18.4K', shows: '2 shows organising' },
    { id: 'a2', name: 'siddharth singh', role: 'cfo · advisor', city: 'Mumbai', followers: '9.1K', shows: 'Exhibition team' },
    { id: 'a3', name: 'keshav', role: 'deep house · artist', city: 'Delhi', followers: '32.2K', shows: 'Playing Saturday' }
  ],
  notifications: [
    { id: 'n-credit-1', type: 'credit-request', actor: 'Rohan Varma', avatar: 'assets/avatar-rohan.jpg', text: 'Rohan Varma requested project credit on Designer Jamming', time: '4m ago', page: 'post', targetId: 'fp1', unread: true },
    { id: 'n1', type: 'system', text: 'Your profile is ready to share.', time: '2h ago', page: 'profile' },
    { id: 'n2', type: 'system', text: 'New events were added near Delhi.', time: 'Yesterday', page: 'events' }
  ],
  incomingCreditRequests: {
    fp1: [
      { id: 'cr-rohan', personId: 'rohan-varma', name: 'Rohan Varma', handle: '@rohan.varma', role: 'Stage & Lighting Tech', avatar: 'assets/avatar-rohan.jpg', requestedAt: '4m ago' }
    ]
  },
  recentSearches: ['rahul singh', 'JNS Stadium', 'design'],
  commentsByPost: {
    fp1: [{ author: 'Mira Shah', text: 'This looks like a great night for the design community.', time: '12m ago' }],
    fp2: [{ author: 'Anika Rao', text: 'I can help with visual identity. What dates are you planning for?', time: '34m ago' }]
  },
  reservations: [],
  circleMembers: [],
  customCrews: structuredClone(defaultCrewsSeed),
  creditRequests: {},
  settings: {
    notifications: true,
    publicProfile: true,
    location: false,
    trussVisibility: 'Circle Only',
    dockCheckin: true,
    loadCellXp: true,
    strictTourVerification: true,
    callSheetAccess: 'Any Verified Lead',
    decibelWarning: true,
    vendorEscrowPing: true,
    twoFactorActive: true
  },
  following: ['crew-pooja-sundaram'],
  profileCardDismissed: false,
  version: 6
};

const homeFields = [
  'All Spots',
  'Event Production',
  'Event Design',
  'Photography & Film',
  'Entertainment',
  'Beauty & Styling',
  'Hospitality',
  'Marketing & Media'
];

const extraFieldDirectory = [
  { name: 'Wedding Planner', detail: 'End-to-end weddings, decor, and family coordination' },
  { name: 'Lighting & Sound', detail: 'Event lighting, DJ setup, and live sound' },
  { name: 'Corporate Events', detail: 'Conferences, product launches, and brand activations' },
  { name: 'Makeup & Styling', detail: 'Bridal makeup, hair styling, and wardrobe direction' }
];

const crewPeople = [
  {
    name: 'Ansh Kapadia', handle: '@ansh.intent', role: 'Event Design & Experience', city: 'Mumbai',
    verified: false, image: defaultUserAvatar,
    contacts: { instagram: '@ansh.intent', whatsapp: '+1 917 555 0148', email: 'ansh@intentstudio.design' },
    bioHtml: 'Founder of <strong>Intent Studio.</strong> Event design, venue styling &amp; creative direction • Mumbai',
    bio: 'Founder of Intent Studio. Event design, venue styling & creative direction • Mumbai',
    stats: { spots: '42', followers: '3.4k', following: '582', mutuals: '21', curated: '18' },
    mutualNames: '<strong>Vikram Malhotra</strong>, <strong>Rahul</strong> &amp; 19 crew',
    interests: ['Event Design', 'Lighting & Sound', 'Event Planning']
  },
  {
    name: 'Aarav Mehta', handle: '@aarav.mehta', role: 'Event Design & Experience', city: 'Mumbai',
    verified: false, featuredDiscover: true, image: 'assets/avatar-aarav.jpg',
    contacts: { instagram: '@aarav.mehta', whatsapp: '+91 98201 44120', email: 'aarav@studioform.in' },
    bioHtml: 'Lead at <strong>Studio Form.</strong> Event branding, exhibition booths &amp; decor design • Mumbai',
    bio: 'Lead at Studio Form. Event branding, exhibition booths & decor design • Mumbai',
    stats: { spots: '28', followers: '2.1k', following: '410', mutuals: '14', curated: '12' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Pooja</strong> &amp; 12 crew',
    interests: ['Event Design', 'Exhibition Booths', 'Brand Events']
  },
  {
    name: 'Pooja Sundaram', handle: '@pooja.sundaram', role: 'Entertainment & Performing Arts', city: 'Bengaluru',
    verified: false, featuredDiscover: true, image: 'assets/avatar-pooja.jpg',
    contacts: { instagram: '@pooja.wavecraft', email: 'pooja@wavecraft.in' },
    bioHtml: 'Founder of <strong>Wavecraft Lab.</strong> Live music curation, DJs &amp; sound production • Bengaluru',
    bio: 'Founder of Wavecraft Lab. Live music curation, DJs & sound production • Bengaluru',
    stats: { spots: '34', followers: '4.2k', following: '390', mutuals: '18', curated: '15' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Rohan</strong> &amp; 16 crew',
    interests: ['Live Music', 'Sound Setup', 'DJ Curation']
  },
  {
    name: 'Rohan Varma', handle: '@rohan.varma', role: 'Event Production & Planning', city: 'New Delhi',
    verified: false, featuredDiscover: true, image: 'assets/avatar-rohan.jpg',
    contacts: { whatsapp: '+91 98112 77890', email: 'rohan@trussstageworks.in' },
    bioHtml: 'Director at <strong>Truss Events.</strong> Weddings, corporate events &amp; full production • New Delhi',
    bio: 'Director at Truss Events. Weddings, corporate events & full production • New Delhi',
    stats: { spots: '39', followers: '2.9k', following: '512', mutuals: '16', curated: '11' },
    mutualNames: '<strong>Vikram Malhotra</strong>, <strong>Ansh</strong> &amp; 14 crew',
    interests: ['Event Production', 'Lighting Design', 'Corporate Events']
  },
  {
    name: 'Elena Rostova', handle: '@elena.rostova', role: 'Photography & Filmmaking', city: 'Goa',
    verified: false, featuredDiscover: true, image: 'assets/avatar-elena.jpg',
    contacts: { instagram: '@elena.saltline', whatsapp: '+91 98230 11204' },
    bioHtml: 'Lead Photographer at <strong>Saltline Studio.</strong> Destination weddings &amp; event films • Goa',
    bio: 'Lead Photographer at Saltline Studio. Destination weddings & event films • Goa',
    stats: { spots: '24', followers: '1.8k', following: '305', mutuals: '9', curated: '14' },
    mutualNames: '<strong>Tara Mehta</strong>, <strong>Pooja</strong> &amp; 7 crew',
    interests: ['Wedding Photography', 'Event Films', 'Drone Coverage']
  },
  {
    name: 'Rahul', handle: '@rahul.collective', role: 'Event Production & Planning', city: 'New Delhi',
    verified: false, image: 'assets/avatar-rahul.jpg',
    contacts: { instagram: '@rahul.collective', whatsapp: '+91 98100 55432', email: 'rahul@collective.in' },
    bioHtml: 'Organizer at <strong>Rahul Collective.</strong> Corporate events, venue ops &amp; production teams • New Delhi',
    bio: 'Organizer at Rahul Collective. Corporate events, venue ops & production teams • New Delhi',
    stats: { spots: '31', followers: '1.9k', following: '448', mutuals: '19', curated: '10' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Sid</strong> &amp; 17 crew',
    interests: ['Corporate Events', 'Event Operations', 'Community']
  },
  { name: 'Sid', handle: '@sid.intent', role: 'Event Design & Experience', city: 'Delhi', verified: false, featuredDiscover: true, image: 'assets/avatar-siddharth.jpg' },
  { name: 'Keshav', handle: '@keshav.sound', role: 'Entertainment & Performing Arts', city: 'Mumbai', verified: false, image: 'assets/avatar-keshav.jpg' },
  { name: 'Mohit' },
  { name: 'Aradhya', handle: '@aradhya.live', role: 'Hospitality & Guest Experience', city: 'Bengaluru', verified: false, image: 'assets/avatar-aradhya.jpg' },
  { name: 'Rudra' },
  { name: 'Manvendra' },
  { name: 'Monty', online: true },
  { name: 'Ginni' },
  { name: 'Yash', handle: '@yash.hosts', role: 'Entertainment & Performing Arts', city: 'Bengaluru', verified: false },
  { name: 'Mi' },
  { name: 'Kabir', handle: '@kabir.stage', role: 'Event Production & Planning', city: 'Mumbai', verified: false, image: 'assets/avatar-kabir.jpg' },
  { name: 'Uma' },
  { name: 'Aditya' },
  { name: 'Maya Sen', handle: '@maya.frames', role: 'Photography & Filmmaking', city: 'Delhi', verified: false, image: 'assets/avatar-maya.jpg' },
  { name: 'David Zhang' },
  { name: 'Tara Mehta', handle: '@tara.curates', role: 'Curator', city: 'Mumbai' },
  { name: 'Leo Vance' },
  { name: 'Ananya Roy', handle: '@ananya.audio', role: 'Sound Artist', city: 'Pune', verified: true },
  { name: 'Marcus Bell' },
  { name: 'Sofia', handle: '@sofia.type', role: 'Designer', city: 'Hyderabad', verified: true },
  { name: 'Vikram Patel', handle: '@vikram.lens', role: 'Photographer', city: 'Delhi' },
  { name: 'Varisha', verified: true },
  { name: 'Anika Rao', handle: '@anika.design', role: 'Event Design & Experience', city: 'Delhi', verified: false, image: 'assets/avatar-anika.jpg' }
];

const crewProfileSamples = [
  { role: 'Visual Designer', city: 'Delhi', bio: 'I create visual identities and digital experiences, and enjoy collaborating with people who care about thoughtful design.', interests: ['Visual identity', 'Typography', 'Community'], update: 'Exploring new creative collaborations and building clearer, more welcoming visual experiences.' },
  { role: 'Community Producer', city: 'Mumbai', bio: 'Bringing creative people together through events, shared ideas, and community-led projects.', interests: ['Events', 'Creative communities', 'Production'], update: 'Planning a new gathering for independent creatives and looking to meet more collaborators.' },
  { role: 'Photographer', city: 'Bengaluru', bio: 'Documenting people, places, and the details that make a creative project memorable.', interests: ['Portraits', 'Live events', 'Storytelling'], update: 'Putting together a small photo story about the people behind local creative spaces.' },
  { role: 'Creative Technologist', city: 'Pune', bio: 'Experimenting with digital tools and playful ways to help ideas become real experiences.', interests: ['Prototyping', 'Digital art', 'Interaction'], update: 'Trying out new ways to bring design and technology together in community projects.' },
  { role: 'Art Director', city: 'Hyderabad', bio: 'Helping teams shape a clear creative direction across campaigns, spaces, and experiences.', interests: ['Art direction', 'Culture', 'Brand systems'], update: 'Open to meeting makers and teams working on culture and independent creative projects.' },
  { role: 'Sound Artist', city: 'Jaipur', bio: 'Making music and sound for gatherings, visual work, and stories that bring people together.', interests: ['Sound design', 'Live music', 'Collaboration'], update: 'Developing new sounds for upcoming community events and creative collaborations.' }
];

let state;
let storageLoadError = '';
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  const isV6 = saved && saved.version === 6;
  state = saved && (saved.version >= 2 && saved.version <= 6) ? saved : structuredClone(seed);
  state.profile = isV6
    ? {
        ...seed.profile,
        ...(state.profile || {}),
        signedIn: state.profile && state.profile.signedIn !== undefined ? state.profile.signedIn : true,
        avatar: (state.profile && state.profile.avatar) ? state.profile.avatar : seed.profile.avatar,
        primaryCategory: (state.profile && state.profile.primaryCategory) ? state.profile.primaryCategory : seed.profile.primaryCategory,
        extraDisciplines: Array.isArray(state.profile && state.profile.extraDisciplines) ? state.profile.extraDisciplines : structuredClone(seed.profile.extraDisciplines),
        hardSkills: Array.isArray(state.profile && state.profile.hardSkills) ? state.profile.hardSkills : structuredClone(seed.profile.hardSkills),
        softSkills: Array.isArray(state.profile && state.profile.softSkills) ? state.profile.softSkills : structuredClone(seed.profile.softSkills),
        extraLocations: Array.isArray(state.profile && state.profile.extraLocations) ? state.profile.extraLocations : structuredClone(seed.profile.extraLocations),
        affiliations: Array.isArray(state.profile && state.profile.affiliations) ? state.profile.affiliations : structuredClone(seed.profile.affiliations),
        stats: { ...seed.profile.stats, ...((state.profile && state.profile.stats) || {}) }
      }
    : structuredClone(seed.profile);
  const savedEvents = Array.isArray(state.events) ? state.events : [];
  state.events = seed.events.map(defaultEvent => ({
    ...defaultEvent,
    ...(savedEvents.find(item => item.id === defaultEvent.id) || {})
  })).concat(savedEvents.filter(item => !seed.events.some(defaultEvent => defaultEvent.id === item.id)));
  state.venues = structuredClone(seed.venues);
  state.artists = structuredClone(seed.artists);
  const savedPosts = Array.isArray(state.feedPosts) ? state.feedPosts : [];
  const customPosts = savedPosts.filter(item => !seed.feedPosts.some(seedPost => seedPost.id === item.id));
  state.feedPosts = [
    ...customPosts,
    ...seed.feedPosts.map(seedPost => {
      const existing = savedPosts.find(item => item.id === seedPost.id);
      if (!existing) return structuredClone(seedPost);
      return isV6
        ? { ...structuredClone(seedPost), ...existing, handle: String(existing.handle || seedPost.handle).trim().toLowerCase() }
        : { ...structuredClone(seedPost), liked: Boolean(existing.liked), saved: Boolean(existing.saved), likes: existing.likes ?? seedPost.likes, comments: existing.comments ?? seedPost.comments };
    })
  ];
  state.feedPosts.forEach(post => {
    if (post.handle) post.handle = String(post.handle).trim().toLowerCase();
    if (post.author && post.author.trim() === 'ANSH') post.author = 'Ansh Kapadia';
    if (post.title && post.title === post.title.toUpperCase() && post.title.length > 3) {
      post.title = post.title.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
    }
    if (post.location) post.location = String(post.location).replace(/\s*[·•]\s*[\d.]+\s*mi(?:les?)?\s*away/gi, '').replace(/\s*·\s*Innovation Park Spot/gi, ', New Delhi').trim();
    if (post.projectMeta && post.projectMeta.team) {
      post.projectMeta.team = String(post.projectMeta.team).replace(/ANSH\s*\+\s*6\s*workshop\s*mentors/i, 'Ansh + 6 people');
    }
  });
  state.notifications = Array.isArray(state.notifications) ? state.notifications.map((item, index) => typeof item === 'string' ? { id: `migrated-${index}`, text: item, page: 'notifications' } : item) : [];
  state.recentSearches = Array.isArray(state.recentSearches) ? state.recentSearches : structuredClone(seed.recentSearches);
  state.commentsByPost = { ...seed.commentsByPost, ...(state.commentsByPost || {}) };
  state.reservations = Array.isArray(state.reservations) ? state.reservations : [];
  state.circleMembers = Array.isArray(state.circleMembers) ? state.circleMembers : [];
  state.customCrews = Array.isArray(state.customCrews) && state.customCrews.length ? state.customCrews : structuredClone(defaultCrewsSeed);
  state.creditRequests = state.creditRequests && typeof state.creditRequests === 'object' ? state.creditRequests : {};
  if (!state.incomingCreditRequests || typeof state.incomingCreditRequests !== 'object') {
    state.incomingCreditRequests = structuredClone(seed.incomingCreditRequests);
    if (!state.notifications.some(n => n.id === 'n-credit-1')) {
      state.notifications.unshift(structuredClone(seed.notifications[0]));
    }
  }
  state.settings = { ...seed.settings, ...(state.settings || {}) };
  delete state.messages;
  state.following = Array.isArray(state.following)
    ? (isV6 ? state.following : Array.from(new Set([...state.following, ...seed.following])))
    : structuredClone(seed.following);
  state.profileCardDismissed = isV6 ? Boolean(state.profileCardDismissed) : false;
  state.version = 6;
} catch (error) {
  state = structuredClone(seed);
  storageLoadError = error.name === 'SecurityError' ? 'Browser storage is unavailable; changes will not persist.' : 'Saved demo data could not be read; starting with fresh data.';
}

let page = 'splash';
let authState = {
  fullName: '',
  email: 'ansh@truss.network',
  password: '••••••••••',
  otp: ['5', '0', '0', '3', '4', '5'],
  resetDone: false,
  error: ''
};
let splashTimer = null;
let historyStack = [];
let query = '';
let activeFilter = 'All';
let homeFilter = 'All Spots';
let searchCategory = 'All';
let searchType = 'All';
let searchCity = 'All locations';
let searchSort = 'Relevance';
let showFilterSheet = false;
let shareModalProfile = null;
let shareCopied = false;
let connectModalProfile = null;
let moreMenuPostId = null;
let mutedPostIds = [];
let editEntryDraft = null;
let projectDetailsExpanded = { scope: false, credits: false };
let showcaseExtraOpen = false;
let crewDraft = null;
let searchExpanded = false;
let activeSuggestionIndex = -1;
let createAudience = 'Designer';
let profileTab = 'projects';
let profileSubCategory = 'All';
let profilePlaceFilter = 'All Places';
let profileSearchOpen = false;
let profileSearchQuery = '';
let profileFilterOpen = false;
let otherProfileSearchOpen = false;
let otherProfileSearchQuery = '';
let otherProfileFilterOpen = false;
let otherProfileCategoryFilter = 'All';
let otherProfilePlaceFilter = 'All Places';
let savedTab = 'events';
let circleTab = 'overview';
let crewCategory = 'All';
let crewSearch = '';
let crewSearchOpen = false;
let crewVerifiedOnly = false;
let crewProfileTab = 'catalog';
let crewProfileFilter = 'All';
let selectedId = '';
let savedCatalogItems = new Set();
let likedCatalogItems = new Set();

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const normalizeHandle = value => String(value || '').trim().toLowerCase();
const cleanLocation = value => String(value || '')
  .replace(/\s*[·•]\s*[\d.]+\s*mi(?:les?)?\s*away/gi, '')
  .replace(/\s*·\s*[\d.]+\s*km\s*away/gi, '')
  .replace(/\s+Spot\b/gi, '')
  .trim();
const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase();
const crewPersonId = person => person.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const profileAvatar = () => esc(state.profile.avatar || defaultUserAvatar);

function toast(message) {
  const node = document.getElementById('toast');
  node.textContent = message;
  node.classList.add('show');
  clearTimeout(window.trussToastTimer);
  window.trussToastTimer = setTimeout(() => node.classList.remove('show'), 2400);
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    return true;
  } catch (error) {
    toast(error.name === 'QuotaExceededError' ? 'Storage is full. Try a smaller image.' : 'Could not save your changes.');
    return false;
  }
}

function addNotification(text, pageName, targetId = '') {
  if (state.settings && state.settings.notifications === false) return;
  state.notifications.unshift({ id: `n${Date.now()}`, text, page: pageName, targetId });
  state.notifications = state.notifications.slice(0, 50);
}

function addRecentSearch(value) {
  const term = String(value || '').trim();
  if (!term) return;
  state.recentSearches = [term, ...state.recentSearches.filter(item => item.toLowerCase() !== term.toLowerCase())].slice(0, 6);
  save();
}

async function shareLink(title, text, url) {
  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
      return;
    }
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
      toast('Link copied');
      return;
    }
  } catch (error) {
    if (error.name === 'AbortError') return;
    toast('Sharing is unavailable in this browser.');
    return;
  }
  toast(url);
}

function shareUrl(route, id = '') {
  const url = new URL(window.location.href);
  url.hash = id ? `${route}=${encodeURIComponent(id)}` : route;
  return url.href;
}

function resetEditProfileDrafts() {
  editProfileDraftAffiliations = null;
  editProfileDraftExtraDisciplines = null;
  editProfileDraftVerified = null;
  editProfileDraftShowBadge = null;
  editProfileDraftAvatar = null;
  editProfileDraftFields = null;
}

const postFlowPages = new Set(['create', 'create-project', 'create-media', 'create-post', 'create-post-light', 'create-details', 'create-tag-people', 'create-event-dir', 'create-prod-shift', 'edit-entry']);
const bottomNavOrder = ['home', 'search', 'create', 'crews', 'profile'];
const zoomOpenPages = new Set(['profile', 'crew-person', 'artist', 'edit-profile']);
let disciplineReturnTarget = 'edit-profile';
let navBarAnimate = true;
let lastRenderedPage = '';
let lastStepProgress = 0;
let currentRenderBarAnimate = true;
let currentStepFromPct = 0;
let nextPageTransition = '';

function resolvePageTransition(fromPage, toPage, direction = 'forward') {
  if (direction === 'back') {
    if (fromPage === 'create' || fromPage === 'create-post') return 'anim-fade-up';
    return 'anim-slide-right';
  }
  if ((toPage === 'create' || toPage === 'create-post') && !postFlowPages.has(fromPage)) {
    return 'anim-sheet-up';
  }
  if (zoomOpenPages.has(toPage) && toPage !== fromPage) {
    return 'anim-zoom-open';
  }
  const fromIdx = bottomNavOrder.indexOf(fromPage);
  const toIdx = bottomNavOrder.indexOf(toPage);
  if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
    return toIdx > fromIdx ? 'anim-slide-left' : 'anim-slide-right';
  }
  return 'anim-slide-left';
}

function spawnTapRipple(event) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!event || (event.clientX === 0 && event.clientY === 0)) return;
  const ripple = document.createElement('span');
  ripple.className = 'truss-tap-ripple';
  ripple.style.left = `${event.clientX}px`;
  ripple.style.top = `${event.clientY}px`;
  document.body.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 820);
}

function getStepBarProgress() {
  if (page === 'create' || page === 'create-post') return 35;
  if (page === 'create-details') return 72;
  if (page === 'create-tag-people' || page === 'create-event-dir') return 86;
  if (page === 'create-prod-shift') return 92;
  if (page === 'primary-discipline' && disciplineReturnTarget === 'create-details') return 86;
  return null;
}

function screenLoadingBar(mode = 'nav', progressPct = 100) {
  if (mode === 'step') {
    const target = Math.max(8, Math.min(100, Number(progressPct) || 35));
    const from = currentRenderBarAnimate ? currentStepFromPct : target;
    return `<div class="truss-load-bar is-step ${currentRenderBarAnimate ? 'is-animating' : ''}" role="progressbar" aria-label="Post creation progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${target}">
      <span class="truss-load-bar-fill" style="--load-from:${from}%;--load-target:${target}%"></span>
    </div>`;
  }
  return `<div class="truss-load-bar is-nav ${currentRenderBarAnimate ? 'is-animating' : 'is-settled'}" role="progressbar" aria-label="Screen loading indicator" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
    <span class="truss-load-bar-fill"></span>
  </div>`;
}

function scrollScreenTop() {
  const scroller = document.getElementById('phone-screen-scroll');
  if (scroller) scroller.scrollTop = 0;
  window.scrollTo(0, 0);
}

function updateAndroidClock() {
  const clockEl = document.getElementById('asb-time');
  if (!clockEl) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}`;
}

let isPopStateNav = false;

function go(nextPage, id) {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  shareModalProfile = null;
  shareCopied = false;
  connectModalProfile = null;
  crewMoreMenuOpen = false;
  crewSettingsModalCrewId = null;
  if (postFlow) postFlow.albumMenuOpen = false;
  navBarAnimate = true;
  nextPageTransition = resolvePageTransition(page, nextPage, 'forward');
  const editFlow = new Set(['edit-profile', 'primary-discipline']);
  if (!editFlow.has(page) && nextPage === 'edit-profile') resetEditProfileDrafts();
  if (editFlow.has(page) && !editFlow.has(nextPage) && !postFlowPages.has(nextPage)) resetEditProfileDrafts();
  if ((nextPage === 'create' || nextPage === 'create-post') && !postFlowPages.has(page) && page !== 'primary-discipline') {
    resetPostFlowState();
  }
  if (nextPage === 'events') { activeFilter = 'All'; }
  if (nextPage === 'search') { query = ''; searchCategory = 'All'; searchType = 'All'; searchCity = 'All locations'; searchSort = 'Relevance'; }
  if (nextPage === 'circle') { circleTab = 'overview'; crewInlineSearchOpen = false; crewInlineSearchQuery = ''; }
  if (nextPage === 'crew-add-people') { crewAddPeopleQuery = ''; }
  if (nextPage === 'crews') { crewCategory = 'All'; crewSearch = ''; crewSearchOpen = false; crewVerifiedOnly = false; }
  if (nextPage === 'crew-person' || nextPage === 'artist') { crewProfileTab = 'catalog'; crewProfileFilter = 'All'; }
  historyStack.push({ page, id: selectedId });
  page = nextPage;
  selectedId = id || '';
  if (!isPopStateNav && window.history && typeof window.history.pushState === 'function') {
    try { window.history.pushState({ truss: true, page, id: selectedId }, '', `#${page}${selectedId ? `=${encodeURIComponent(selectedId)}` : ''}`); } catch (_) {}
  }
  render();
  scrollScreenTop();
}

function back() {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  shareModalProfile = null;
  shareCopied = false;
  connectModalProfile = null;
  crewMoreMenuOpen = false;
  crewSettingsModalCrewId = null;
  if (postFlow) postFlow.albumMenuOpen = false;
  navBarAnimate = true;
  const popped = historyStack.pop();
  const prevPage = popped ? (typeof popped === 'string' ? popped : popped.page) : 'home';
  const prevId = popped && typeof popped === 'object' ? (popped.id || '') : '';
  nextPageTransition = resolvePageTransition(page, prevPage, 'back');
  const editFlow = new Set(['edit-profile', 'primary-discipline']);
  if (editFlow.has(page) && !editFlow.has(prevPage) && !postFlowPages.has(prevPage)) resetEditProfileDrafts();
  page = prevPage;
  if (prevId || prevPage === 'circle') selectedId = prevId || selectedId;
  render();
  scrollScreenTop();
}

const activeFilterSparkleSvg = TRUSS_ICONS.sparkles;
const bellIconSvg = TRUSS_ICONS.bell;

const homeSliderHeader = () => `
  <header class="home-slider-header" aria-label="Browse creative fields">
    <div class="home-filters" role="tablist" aria-label="Creative fields">
      ${homeFields.map(filter => {
        const isActive = homeFilter === filter;
        return `<button class="home-filter ${isActive ? 'active' : ''}" data-home-filter="${esc(filter)}" role="tab" aria-selected="${isActive}">${isActive ? activeFilterSparkleSvg : ''}<span>${esc(filter)}</span></button>`;
      }).join('')}
      <button class="home-filter home-filter-more" data-page="fields" aria-label="See more creative fields"><span>See More →</span></button>
    </div>
    <button class="home-notifications" data-page="notifications" aria-label="Notifications">${bellIconSvg}${state.notifications.length && state.settings.notifications ? '<span class="bubble"></span>' : ''}</button>
    ${screenLoadingBar('nav')}
  </header>`;

const authPages = new Set(['splash', 'login', 'signup', 'verify-email', 'forgot-password', 'reset-password']);
const customHeaderPages = new Set(['home', 'crew-person', 'artist', 'profile', 'edit-profile', 'primary-discipline', 'settings', 'create-crew', ...authPages, ...postFlowPages]);

const header = () => {
  if (page === 'home') return homeSliderHeader();
  return '';
};

const navIcons = {
  home: TRUSS_ICONS.home,
  search: TRUSS_ICONS.searchNav,
  create: TRUSS_ICONS.plusNav,
  crews: TRUSS_ICONS.usersNav,
  profile: TRUSS_ICONS.userNav
};
const navItems = [
  ['home', navIcons.home, 'Home'],
  ['search', navIcons.search, 'Discover'],
  ['create', navIcons.create, 'Create'],
  ['crews', navIcons.crews, 'Crew & Circles'],
  ['profile', navIcons.profile, 'Profile']
];

function nav() {
  const isSignedIn = state.profile && state.profile.signedIn !== false;
  return `<nav class="navbar" aria-label="Main navigation">${navItems.map(([id, icon, label]) => {
    const active = page === id || (id === 'crews' && (page === 'circle' || page === 'crew-person'));
    const isProfileAvatar = id === 'profile' && isSignedIn;
    const symbolInner = isProfileAvatar
      ? `<span class="nav-avatar"><img src="${profileAvatar()}" alt="${esc(state.profile.name || 'Profile')}"></span>`
      : icon;
    return `
    <button class="navitem ${active ? 'active ' : ''}${id === 'create' ? 'create' : ''}${isProfileAvatar ? 'profile-avatar' : ''}" data-nav="${id}" aria-label="${label}"${active ? ' aria-current="page"' : ''}>
      <span class="symbol">${symbolInner}</span>
    </button>`;
  }).join('')}</nav>`;
}

const shareModalIcons = {
  link: TRUSS_ICONS.link,
  close: TRUSS_ICONS.x,
  globe: TRUSS_ICONS.globe,
  copy: TRUSS_ICONS.copy,
  shareBox: TRUSS_ICONS.externalLink,
  whatsapp: '<svg class="lucide ic-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M9.4 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6 1 1.4 1.7 1.9.3.2.5.2.7 0l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .6-.4 1.2-1 1.4-.6.2-1.4.2-2.4-.2-1.6-.6-3.4-2.1-4.3-3.9-.5-.9-.6-1.8-.3-2.5.1-.3.3-.4.3-.4Z"/></svg>',
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.6 2h2.2l-4.8 5.5L15.6 14h-4.4L7.8 9.9 4.2 14H2l5.1-5.9L1.7 2h4.5l3.1 3.8L12.6 2Zm-.8 10.8h1.2L5.6 3.1H4.3l7.5 9.7Z" fill="currentColor"/></svg>',
  telegram: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17.4 3.6 2.8 9.3c-.9.4-.9 1-.1 1.2l3.7 1.2 8.6-5.4c.4-.3.8-.1.5.2l-7 6.3-.3 3.8c.4 0 .6-.2.8-.4l1.9-1.8 3.9 2.9c.7.4 1.2.2 1.4-.7l2.5-11.8c.2-1-.4-1.5-1.3-1.2Z" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 5.9H2.1v7.6h2.1V5.9Zm-1.05-3.4a1.22 1.22 0 1 0 0 2.44 1.22 1.22 0 0 0 0-2.44ZM13.9 13.5V9.3c0-2.25-1.2-3.3-2.8-3.3-1.3 0-1.88.72-2.2 1.22V5.9H6.8c.03.65 0 7.6 0 7.6h2.1V9.25c0-.23.02-.45.09-.61.18-.45.6-.92 1.31-.92.92 0 1.29.7 1.29 1.72v4.06h2.31Z" fill="currentColor"/></svg>',
  more: TRUSS_ICONS.moreVertical
};

function generateUserQrSvg(seedText) {
  const size = 21;
  const cells = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          cells[rr][cc] = false;
        } else {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          cells[rr][cc] = border || inner;
        }
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    reserved[6][i] = true;
    reserved[i][6] = true;
    cells[6][i] = i % 2 === 0;
    cells[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  const str = String(seedText || 'truss');
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let s = hash >>> 0;
  const nextBit = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return ((s >>> 24) & 1) === 1;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (!reserved[r][c]) cells[r][c] = nextBit();
    }
  }

  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (cells[r][c]) rects.push(`<rect x="${c}" y="${r}" width="1" height="1" rx="0.16"/>`);
    }
  }
  return `<svg class="sm-qr-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="QR code for ${esc(seedText)}">${rects.join('')}</svg>`;
}

function shareProfileModal() {
  if (!shareModalProfile) return '';
  const name = shareModalProfile.name || state.profile.name || 'Ansh Kapadia';
  const handle = normalizeHandle(shareModalProfile.handle || state.profile.handle || '@ansh.intent');
  const cleanHandle = handle.startsWith('@') ? handle : `@${handle}`;
  const directLink = `https://truss.network/${cleanHandle}`;
  const subtitle = shareModalProfile.subtitle || `Share ${name}'s profile and portfolio & event projects with your crew!`;

  return `<div class="share-modal-overlay" data-action="close-share-modal" role="presentation">
    <section class="share-modal-sheet" role="dialog" aria-modal="true" aria-labelledby="share-modal-title">
      <div class="sm-floating-badge" aria-hidden="true">
        <div class="sm-floating-badge-inner">${shareModalIcons.link}</div>
      </div>
      <button class="sm-close-btn" type="button" data-action="close-share-modal" aria-label="Close share modal">${shareModalIcons.close}</button>

      <div class="sm-header">
        <h2 id="share-modal-title">Share Profile</h2>
        <p>${esc(subtitle)}</p>
      </div>

      <div class="sm-qr-section">
        <div class="sm-qr-frame">
          ${generateUserQrSvg(directLink)}
          <span class="sm-corner tl" aria-hidden="true"></span>
          <span class="sm-corner tr" aria-hidden="true"></span>
          <span class="sm-corner bl" aria-hidden="true"></span>
          <span class="sm-corner br" aria-hidden="true"></span>
        </div>
        <div class="sm-scan-caption"><i aria-hidden="true"></i><span>Scan with camera</span></div>
      </div>

      <div class="sm-link-section">
        <label class="sm-section-label" for="share-direct-link">DIRECT LINK</label>
        <div class="sm-link-box">
          <span class="sm-link-globe" aria-hidden="true">${shareModalIcons.globe}</span>
          <input id="share-direct-link" class="sm-link-input" type="text" readonly value="${esc(directLink)}" aria-label="Direct profile link">
          <button class="sm-copy-btn ${shareCopied ? 'copied' : ''}" type="button" data-action="copy-share-link" data-url="${esc(directLink)}">${shareModalIcons.copy}<span>${shareCopied ? 'Copied' : 'Copy'}</span></button>
        </div>
      </div>

      <div class="sm-social-section">
        <div class="sm-section-label">SEND DIRECTLY</div>
        <div class="sm-social-row">
          <button class="sm-social-btn" type="button" data-action="share-channel" data-channel="WhatsApp" data-url="${esc(directLink)}" data-name="${esc(name)}">
            <span class="sm-social-circle whatsapp">${shareModalIcons.whatsapp}</span><small>WhatsApp</small>
          </button>
          <button class="sm-social-btn" type="button" data-action="share-channel" data-channel="X (Twitter)" data-url="${esc(directLink)}" data-name="${esc(name)}">
            <span class="sm-social-circle x">${shareModalIcons.x}</span><small>X (Twitter)</small>
          </button>
          <button class="sm-social-btn" type="button" data-action="share-channel" data-channel="Telegram" data-url="${esc(directLink)}" data-name="${esc(name)}">
            <span class="sm-social-circle telegram">${shareModalIcons.telegram}</span><small>Telegram</small>
          </button>
          <button class="sm-social-btn" type="button" data-action="share-channel" data-channel="LinkedIn" data-url="${esc(directLink)}" data-name="${esc(name)}">
            <span class="sm-social-circle linkedin">${shareModalIcons.linkedin}</span><small>LinkedIn</small>
          </button>
          <button class="sm-social-btn" type="button" data-action="share-channel" data-channel="More" data-url="${esc(directLink)}" data-name="${esc(name)}">
            <span class="sm-social-circle more">${shareModalIcons.more}</span><small>More</small>
          </button>
        </div>
      </div>

      <button class="sm-primary-cta" type="button" data-action="share-profile-native" data-url="${esc(directLink)}" data-name="${esc(name)}">${shareModalIcons.shareBox}<span>Share Profile</span></button>
    </section>
  </div>`;
}

const connectModalIcons = {
  instagram: '<svg class="lucide ic-lg" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
  whatsapp: '<svg class="lucide ic-lg" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M9.4 8.8c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.2.3-.1.5.3.6 1 1.4 1.7 1.9.3.2.5.2.7 0l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .6-.4 1.2-1 1.4-.6.2-1.4.2-2.4-.2-1.6-.6-3.4-2.1-4.3-3.9-.5-.9-.6-1.8-.3-2.5.1-.3.3-.4.3-.4Z"/></svg>',
  email: TRUSS_ICONS.mail,
  arrowOut: TRUSS_ICONS.arrowUpRight
};

const crewActionIcons = {
  search: TRUSS_ICONS.search,
  moreVert: TRUSS_ICONS.moreVertical,
  copyLink: TRUSS_ICONS.link,
  shield: TRUSS_ICONS.shield,
  connect: TRUSS_ICONS.arrowUpRight,
  userMinus: TRUSS_ICONS.userMinus,
  leave: TRUSS_ICONS.logOut,
  trash: TRUSS_ICONS.trash2,
  settings: TRUSS_ICONS.settings,
  clock: TRUSS_ICONS.clock
};

function getPersonContacts(personOrId) {
  const person = typeof personOrId === 'string'
    ? crewPeople.find(p => crewPersonId(p) === personOrId || p.name.toLowerCase() === personOrId.toLowerCase())
    : personOrId;
  if (person && person.contacts) return person.contacts;
  const baseHandle = person && person.handle
    ? normalizeHandle(person.handle).replace(/^@+/, '')
    : (person && person.name ? person.name.toLowerCase().replace(/[^a-z0-9]+/g, '.') : 'truss.crew');
  return {
    instagram: `@${baseHandle}`,
    email: `${baseHandle}@truss.network`
  };
}

function connectPersonModal() {
  if (!connectModalProfile) return '';
  const name = connectModalProfile.name || 'Crew Member';
  const handle = normalizeHandle(connectModalProfile.handle || `@${name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}`);
  const contacts = connectModalProfile.contacts || {};
  const channels = [];
  if (contacts.instagram) {
    const igHandle = normalizeHandle(contacts.instagram.startsWith('@') ? contacts.instagram : `@${contacts.instagram}`);
    channels.push({
      key: 'instagram',
      label: 'Instagram',
      value: igHandle,
      href: `https://instagram.com/${encodeURIComponent(igHandle.replace(/^@+/, ''))}`,
      icon: connectModalIcons.instagram
    });
  }
  if (contacts.whatsapp) {
    const cleanPhone = String(contacts.whatsapp).replace(/[^\d+]/g, '');
    channels.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      value: contacts.whatsapp,
      href: `https://wa.me/${encodeURIComponent(cleanPhone.replace(/^\+/, ''))}`,
      icon: connectModalIcons.whatsapp
    });
  }
  if (contacts.email) {
    channels.push({
      key: 'email',
      label: 'Mail',
      value: String(contacts.email).trim().toLowerCase(),
      href: `mailto:${encodeURIComponent(String(contacts.email).trim().toLowerCase())}`,
      icon: connectModalIcons.email
    });
  }

  return `<div class="connect-modal-overlay cm-centered-overlay" data-action="close-connect-modal" role="presentation">
    <section class="connect-modal-sheet cm-centered-card" role="dialog" aria-modal="true" aria-labelledby="connect-modal-title">
      <button class="sm-close-btn" type="button" data-action="close-connect-modal" aria-label="Close connect options">${shareModalIcons.close}</button>
      <div class="cm-header">
        <div class="cm-avatar">${connectModalProfile.avatar ? `<img src="${esc(connectModalProfile.avatar)}" alt="${esc(name)}">` : `<span>${esc(initials(name))}</span>`}</div>
        <div class="cm-head-copy">
          <span class="cm-eyebrow">Connect directly</span>
          <h2 id="connect-modal-title">${esc(name)}</h2>
          <p>${esc(handle)}</p>
        </div>
      </div>
      <p class="cm-sub">Reach ${esc(name.split(/\s+/)[0])} directly outside Truss via their preferred channels.</p>
      <div class="cm-channels-grid">
        ${channels.length
          ? channels.map(ch => `<button class="cm-channel-tile" type="button" data-action="connect-channel" data-channel="${esc(ch.label)}" data-value="${esc(ch.value)}" data-href="${esc(ch.href)}">
              <span class="cm-channel-icon ${esc(ch.key)}" aria-hidden="true">${ch.icon}</span>
              <strong>${esc(ch.label)}</strong>
              <small>${esc(ch.value)}</small>
            </button>`).join('')
          : '<div class="empty">No personal contact channels added yet.</div>'}
      </div>
    </section>
  </div>`;
}

let crewMemberActionTarget = null;
let crewAddPeopleModalCrewId = null;
let crewSettingsModalCrewId = null;
let crewMoreMenuOpen = false;
let crewInlineSearchOpen = false;
let crewInlineSearchQuery = '';
let crewAddPeopleQuery = '';
let otherProfileCircleMenuOpen = false;
let otherProfileWorkTab = 'projects';

function crewMemberActionModal() {
  if (!crewMemberActionTarget) return '';
  const { crewId, memberId, memberName, memberRole, memberHandle, memberAvatar, isSuperAdmin, isAdmin, canManage } = crewMemberActionTarget;
  return `<div class="connect-modal-overlay cm-centered-overlay" data-action="close-crew-member-modal" role="presentation">
    <section class="connect-modal-sheet cm-centered-card" role="dialog" aria-modal="true" aria-label="Member options">
      <button class="sm-close-btn" type="button" data-action="close-crew-member-modal" aria-label="Close">${shareModalIcons.close}</button>
      <div class="cm-header">
        <div class="cm-avatar">${memberAvatar ? `<img src="${esc(memberAvatar)}" alt="${esc(memberName)}">` : `<span>${esc(initials(memberName))}</span>`}</div>
        <div class="cm-head-copy">
          <span class="cm-eyebrow">${isSuperAdmin ? 'Super Admin' : isAdmin ? 'Admin' : 'Crew member'}</span>
          <h2>${esc(memberName)}</h2>
          <p>${esc(memberRole)} · ${esc(memberHandle)}</p>
        </div>
      </div>
      <div class="mm-list mm-flat">
        ${canManage && !isSuperAdmin ? `<button class="mm-row" type="button" data-action="toggle-crew-member-admin" data-crew-id="${esc(crewId)}" data-id="${esc(memberId)}">
          <span class="mm-row-icon" aria-hidden="true">${crewActionIcons.shield}</span>
          <span class="mm-row-copy">
            <span>${isAdmin ? 'Dismiss as Admin' : 'Make Crew Admin'}</span>
            <small>${isAdmin ? 'Revoke admin privileges for this member' : 'Allow this member to add people and edit crew visibility'}</small>
          </span>
        </button>` : ''}
        <button class="mm-row" type="button" data-action="crew-member-connect-from-sheet" data-id="${esc(memberId)}" data-name="${esc(memberName)}" data-handle="${esc(memberHandle)}" data-avatar="${esc(memberAvatar || '')}">
          <span class="mm-row-icon" aria-hidden="true">${crewActionIcons.connect}</span>
          <span class="mm-row-copy">
            <span>Connect directly</span>
            <small>Open Instagram, WhatsApp, or Mail outside Truss</small>
          </span>
        </button>
        ${canManage && !isSuperAdmin ? `<button class="mm-row danger" type="button" data-action="remove-crew-member-from-crew" data-crew-id="${esc(crewId)}" data-id="${esc(memberId)}">
          <span class="mm-row-icon" aria-hidden="true">${crewActionIcons.userMinus}</span>
          <span class="mm-row-copy">
            <span>Remove from crew</span>
            <small>Remove ${esc(memberName.split(/\s+/)[0])} from this crew roster</small>
          </span>
        </button>` : ''}
      </div>
    </section>
  </div>`;
}

function crewAddPeopleModal() {
  if (!crewSettingsModalCrewId) return '';
  const allCrews = getAllCrewsList();
  const crew = allCrews.find(c => c.id === crewSettingsModalCrewId);
  if (!crew) return '';
  const isPrivate = Boolean(crew.isPrivate);
  return `<div class="connect-modal-overlay cm-centered-overlay" data-action="close-crew-settings-modal" role="presentation">
    <section class="connect-modal-sheet cm-centered-card" role="dialog" aria-modal="true" aria-label="Crew settings">
      <button class="sm-close-btn" type="button" data-action="close-crew-settings-modal" aria-label="Close">${shareModalIcons.close}</button>
      <div class="cm-head-copy" style="margin-bottom:14px;">
        <span class="cm-eyebrow">Admin only</span>
        <h2>Crew settings</h2>
      </div>
      <div class="crew-settings-row" style="padding:10px 0;border-bottom:1px solid var(--border-hairline);">
        <div>
          <strong>Crew visibility</strong>
          <small>${isPrivate ? 'Private · Invite only for approved crew' : 'Public · Open for event professionals to discover'}</small>
        </div>
        <button class="pd-switch ${isPrivate ? '' : 'on'}" type="button" role="switch" aria-checked="${!isPrivate}" data-action="toggle-crew-visibility" data-id="${esc(crew.id)}" aria-label="Toggle public or private crew"><span></span></button>
      </div>
      <div style="margin-top:14px;">
        <strong style="font-size:13px;display:block;margin-bottom:8px;">Change crew photo</strong>
        <div class="cc-preset-strip">
          ${crewPhotoPresets.map((src, i) => `<button class="cc-preset-thumb ${crew.photo === src ? 'active' : ''}" type="button" data-action="update-crew-photo-preset" data-id="${esc(crew.id)}" data-src="${esc(src)}" aria-label="Crew photo ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join('')}
        </div>
      </div>
    </section>
  </div>`;
}

function postMoreMenuModal() {
  if (!moreMenuPostId) return '';
  const post = state.feedPosts.find(p => p.id === moreMenuPostId);
  if (!post) return '';
  const ownHandle = normalizeHandle(state.profile.handle || '@ansh.intent');
  const isOwn = post.handle === '@you' || normalizeHandle(post.handle) === ownHandle;
  const label = post.kind === 'post' ? 'post' : 'project';
  return `<div class="connect-modal-overlay" data-action="close-more-menu" role="presentation">
    <section class="connect-modal-sheet more-menu-sheet" role="dialog" aria-modal="true" aria-label="Post options">
      <div class="mm-handle" aria-hidden="true"></div>
      <div class="mm-head">
        <strong>${esc(post.title || 'Options')}</strong>
        <button class="sm-close-btn" type="button" data-action="close-more-menu" aria-label="Close menu">${shareModalIcons.close}</button>
      </div>
      <div class="mm-list">
        ${isOwn ? `
          <button class="mm-row" type="button" data-action="more-edit-entry" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.pencil}</span>
            <span class="mm-row-copy"><span>Edit ${label}</span><small>Update details, description, or credits</small></span>
          </button>
          <button class="mm-row" type="button" data-action="feed-save" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.bookmark}</span>
            <span class="mm-row-copy"><span>${post.saved ? 'Remove from saved' : 'Save'}</span><small>${post.saved ? 'Currently in your Saved tab' : 'Bookmark to revisit later'}</small></span>
          </button>
          <button class="mm-row" type="button" data-action="feed-share" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.share2}</span>
            <span class="mm-row-copy"><span>Share</span><small>Copy link to this ${label}</small></span>
          </button>
          <button class="mm-row danger" type="button" data-action="more-delete-entry" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.trash2}</span>
            <span class="mm-row-copy"><span>Delete ${label}</span><small>Permanently remove from your profile</small></span>
          </button>
        ` : `
          <button class="mm-row" type="button" data-action="more-interested" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.sparkles}</span>
            <span class="mm-row-copy"><span>Interested</span><small>See more work like this in your feed</small></span>
          </button>
          <button class="mm-row" type="button" data-action="more-not-interested" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.x}</span>
            <span class="mm-row-copy"><span>Not interested</span><small>Hide this ${label} from your feed</small></span>
          </button>
          <button class="mm-row" type="button" data-action="feed-save" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.bookmark}</span>
            <span class="mm-row-copy"><span>${post.saved ? 'Remove from saved' : 'Save'}</span><small>${post.saved ? 'Currently in your Saved tab' : 'Bookmark to revisit later'}</small></span>
          </button>
          <button class="mm-row" type="button" data-action="feed-share" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.share2}</span>
            <span class="mm-row-copy"><span>Share</span><small>Copy link to this ${label}</small></span>
          </button>
          <button class="mm-row danger" type="button" data-action="more-report" data-id="${esc(post.id)}">
            <span class="mm-row-icon" aria-hidden="true">${TRUSS_ICONS.alertTriangle}</span>
            <span class="mm-row-copy"><span>Report</span><small>Flag spam, wrong credit, or inappropriate content</small></span>
          </button>
        `}
      </div>
    </section>
  </div>`;
}

const shell = content => `${header()}<main class="view">${content}</main>${page === 'edit-profile' || page === 'primary-discipline' || page === 'settings' || page === 'create-crew' || authPages.has(page) || postFlowPages.has(page) ? '' : nav()}${shareProfileModal()}${connectPersonModal()}${postMoreMenuModal()}${crewMemberActionModal()}${crewAddPeopleModal()}`;
const sectionHeading = (title, subtitle = '', actionLabel = '', action = '') => `
  <div class="section-heading">
    <div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>
    ${actionLabel ? `<button class="text-action" data-page="${action}">${actionLabel}</button>` : ''}
  </div>`;
const backButton = label => `<header class="unified-page-header">
  <div class="uph-left">
    <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
      ${TRUSS_ICONS.arrowLeft}
    </button>
    <h1>${esc(label)}</h1>
  </div>
</header>`;

const suggestionIcons = {
  recent: TRUSS_ICONS.clock,
  search: TRUSS_ICONS.search,
  event: TRUSS_ICONS.calendar,
  venue: TRUSS_ICONS.mapPin,
  artist: TRUSS_ICONS.user,
  crew: TRUSS_ICONS.users,
  post: TRUSS_ICONS.star,
  trending: TRUSS_ICONS.trendingUp
};

function highlightSuggestion(label, rawTerm) {
  const text = String(label || '');
  const term = String(rawTerm || '').trim();
  if (!term) return esc(text);
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return esc(text);
  return `${esc(text.slice(0, idx))}<mark class="suggestion-match">${esc(text.slice(idx, idx + term.length))}</mark>${esc(text.slice(idx + term.length))}`;
}

function buildSearchSuggestions(rawQuery) {
  const term = String(rawQuery || '').trim();
  const lower = term.toLowerCase();
  const matchesLocation = text => searchCity === 'All locations' || String(text || '').toLowerCase().includes(searchCity.toLowerCase());

  if (!lower) {
    const recentItems = state.recentSearches.slice(0, 4).map(item => ({
      kind: 'recent',
      icon: 'recent',
      label: item,
      subtitle: 'Recent search',
      badge: '',
      query: item,
      removable: true
    }));
    const suggestedPool = [
      ...state.events.filter(event => matchesLocation(event.venue)).slice(0, 2).map(event => ({
        kind: 'event',
        icon: 'trending',
        label: event.title,
        subtitle: `${event.category} · ${event.venue}`,
        badge: 'Event',
        query: event.title
      })),
      ...state.venues.filter(venue => matchesLocation(venue.area)).slice(0, 1).map(venue => ({
        kind: 'venue',
        icon: 'venue',
        label: venue.name,
        subtitle: venue.area,
        badge: 'Venue',
        query: venue.name
      })),
      ...state.artists.filter(artist => matchesLocation(artist.city)).slice(0, 2).map(artist => ({
        kind: 'artist',
        icon: 'artist',
        label: artist.name,
        subtitle: `${artist.role} · ${artist.city}`,
        badge: 'Artist',
        query: artist.name
      })),
      ...state.feedPosts.filter(post => matchesLocation(post.location)).slice(0, 1).map(post => ({
        kind: 'post',
        icon: 'post',
        label: normalizeHandle(post.handle),
        subtitle: `${post.title} · ${post.location}`,
        badge: 'Creator',
        query: normalizeHandle(post.handle),
        targetPage: 'post',
        targetId: post.id
      }))
    ];
    const seen = new Set(recentItems.map(item => item.label.toLowerCase()));
    const suggestions = suggestedPool.filter(item => {
      const key = item.label.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 5);
    return { mode: 'idle', recentItems, suggestions };
  }

  const scoreText = (label, haystack, bonus = 0) => {
    const l = String(label || '').toLowerCase();
    const h = String(haystack || '').toLowerCase();
    if (l === lower) return 120 + bonus;
    if (l.startsWith(lower)) return 100 + bonus;
    if (l.split(/[\s.@·,-]+/).some(word => word.startsWith(lower))) return 85 + bonus;
    if (l.includes(lower)) return 68 + bonus;
    if (h.includes(lower)) return 46 + bonus;
    return 0;
  };

  const candidates = [];
  state.recentSearches.forEach(item => {
    const score = scoreText(item, item, 12);
    if (score > 0) {
      candidates.push({ kind: 'recent', icon: 'recent', label: item, subtitle: 'Recent search', badge: '', query: item, removable: true, score });
    }
  });

  state.events.forEach(event => {
    if (!matchesLocation(event.venue)) return;
    const haystack = `${event.title} ${event.venue} ${event.category} ${event.date} ${(event.lineup || []).join(' ')}`;
    const score = scoreText(event.title, haystack, 6);
    if (score > 0) {
      candidates.push({ kind: 'event', icon: 'event', label: event.title, subtitle: `${event.category} · ${event.venue}`, badge: 'Event', query: event.title, score });
    }
  });

  state.artists.forEach(artist => {
    if (!matchesLocation(artist.city)) return;
    const haystack = `${artist.name} ${artist.role} ${artist.city || ''}`;
    const score = scoreText(artist.name, haystack, 6);
    if (score > 0) {
      candidates.push({ kind: 'artist', icon: 'artist', label: artist.name, subtitle: `${artist.role} · ${artist.city || 'Community'}`, badge: 'Artist', query: artist.name, score });
    }
  });

  state.venues.forEach(venue => {
    if (!matchesLocation(venue.area)) return;
    const haystack = `${venue.name} ${venue.area}`;
    const score = scoreText(venue.name, haystack, 5);
    if (score > 0) {
      candidates.push({ kind: 'venue', icon: 'venue', label: venue.name, subtitle: venue.area, badge: 'Venue', query: venue.name, score });
    }
  });

  state.feedPosts.forEach(post => {
    if (!matchesLocation(post.location)) return;
    const handle = normalizeHandle(post.handle);
    const haystack = `${handle} ${post.author} ${post.title} ${post.location} ${post.category || ''} ${(post.tags || []).join(' ')}`;
    const handleScore = scoreText(handle, `${handle} ${post.author}`, 4);
    const postScore = scoreText(post.title, haystack, 2);
    if (handleScore >= postScore && handleScore > 0) {
      candidates.push({ kind: 'post', icon: 'post', label: handle, subtitle: `${post.title} · ${post.location}`, badge: 'Post', query: handle, targetPage: 'post', targetId: post.id, score: handleScore });
    } else if (postScore > 0) {
      candidates.push({ kind: 'post', icon: 'post', label: post.title, subtitle: `${handle} · ${post.location}`, badge: 'Post', query: post.title, targetPage: 'post', targetId: post.id, score: postScore });
    }
  });

  crewPeople.forEach((person, index) => {
    const details = crewProfileSamples[index % crewProfileSamples.length];
    if (!matchesLocation(details.city)) return;
    const haystack = `${person.name} ${details.role} ${details.city} ${details.interests.join(' ')}`;
    const score = scoreText(person.name, haystack, 1);
    if (score > 0) {
      candidates.push({ kind: 'crew', icon: 'crew', label: person.name, subtitle: `${details.role} · ${details.city}`, badge: 'Crew', query: person.name, targetPage: 'crew-person', targetId: crewPersonId(person), score });
    }
  });

  ['Delhi', 'Mumbai', 'Bengaluru', 'Design', 'Music', 'Show', 'Workshop', 'Conference'].forEach(topic => {
    const score = scoreText(topic, topic, 0);
    if (score > 0) {
      candidates.push({ kind: 'topic', icon: 'search', label: topic, subtitle: 'Explore topic', badge: '', query: topic, score });
    }
  });

  candidates.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label));
  const seen = new Set();
  const matches = [];
  for (const item of candidates) {
    const key = `${item.kind === 'post' || item.kind === 'crew' ? item.targetId : item.label.toLowerCase()}`;
    const labelKey = item.label.toLowerCase();
    if (seen.has(key) || seen.has(labelKey)) continue;
    seen.add(key);
    seen.add(labelKey);
    matches.push(item);
    if (matches.length >= 7) break;
  }

  return { mode: 'typing', term, matches };
}

function renderSuggestionRow(item, index, rawTerm = '') {
  const isActive = index === activeSuggestionIndex;
  const targetAttrs = item.targetPage
    ? ` data-target-page="${esc(item.targetPage)}" data-target-id="${esc(item.targetId || '')}"`
    : '';
  const auxButton = item.removable
    ? `<button class="suggestion-aux" type="button" data-action="remove-recent" data-value="${esc(item.label)}" aria-label="Remove ${esc(item.label)} from recent searches">×</button>`
    : `<button class="suggestion-aux" type="button" data-action="fill-suggestion" data-value="${esc(item.query || item.label)}" aria-label="Fill ${esc(item.label)} into search">↖</button>`;
  return `<div class="suggestion-row${isActive ? ' active' : ''}" role="option" aria-selected="${isActive}" data-suggestion-index="${index}">
    <button class="suggestion-main" type="button" data-action="select-suggestion" data-value="${esc(item.query || item.label)}" data-kind="${esc(item.kind)}"${targetAttrs}>
      <span class="suggestion-icon kind-${esc(item.icon)}" aria-hidden="true">${suggestionIcons[item.icon] || suggestionIcons.search}</span>
      <span class="suggestion-copy">
        <span class="suggestion-title">${highlightSuggestion(item.label, rawTerm)}</span>
        ${item.subtitle ? `<small class="suggestion-sub">${esc(item.subtitle)}</small>` : ''}
      </span>
      ${item.badge ? `<span class="suggestion-badge">${esc(item.badge)}</span>` : ''}
    </button>
    ${auxButton}
  </div>`;
}

function searchSuggestionsMarkup() {
  const data = buildSearchSuggestions(query);
  const activeFilterSummary = [
    searchCity !== 'All locations' ? searchCity : '',
    searchSort !== 'Relevance' ? searchSort : ''
  ].filter(Boolean).join(' · ');
  const filterPill = `<div class="suggestion-filter-bar">
    <span>${activeFilterSummary ? `Filters: <strong>${esc(activeFilterSummary)}</strong>` : 'Refine your search'}</span>
    <button class="suggestion-filter-trigger${activeFilterSummary ? ' has-active' : ''}" type="button" data-action="filters" aria-label="Open search filters">
      ${TRUSS_ICONS.listFilter}
      <span>${activeFilterSummary ? 'Edit filters' : 'Filters'}</span>
    </button>
  </div>`;

  if (data.mode === 'idle') {
    let idx = 0;
    const recentSection = data.recentItems.length
      ? `<div class="suggestion-group"><div class="suggestion-group-head"><span>Recent searches</span><button type="button" data-action="clear-recent-searches">Clear</button></div>${data.recentItems.map(item => renderSuggestionRow(item, idx++, '')).join('')}</div>`
      : '';
    const suggestedSection = data.suggestions.length
      ? `<div class="suggestion-group"><div class="suggestion-group-head"><span>Suggested for you</span></div>${data.suggestions.map(item => renderSuggestionRow(item, idx++, '')).join('')}</div>`
      : '';
    return `${filterPill}${recentSection}${suggestedSection}`;
  }

  let idx = 0;
  const rows = data.matches.map(item => renderSuggestionRow(item, idx++, data.term)).join('');
  const exactAlreadyListed = data.matches.some(item => item.label.toLowerCase() === data.term.toLowerCase());
  const footerRow = !exactAlreadyListed
    ? `<div class="suggestion-row suggestion-search-all${idx === activeSuggestionIndex ? ' active' : ''}" role="option" aria-selected="${idx === activeSuggestionIndex}" data-suggestion-index="${idx}">
        <button class="suggestion-main" type="button" data-action="select-suggestion" data-value="${esc(data.term)}" data-kind="search-query">
          <span class="suggestion-icon kind-search" aria-hidden="true">${suggestionIcons.search}</span>
          <span class="suggestion-copy"><span class="suggestion-title">Search for “<mark class="suggestion-match">${esc(data.term)}</mark>”</span><small class="suggestion-sub">${data.matches.length ? 'View all matching results' : 'No instant matches · search across Truss'}</small></span>
        </button>
      </div>`
    : '';
  return `${filterPill}<div class="suggestion-group">${rows}${footerRow}</div>`;
}

function searchControls() {
  const filters = ['All', 'Events', 'Location', 'Venue', 'Artist'];
  return `<div class="search-backdrop${searchExpanded ? ' active' : ''}" data-action="close-search" aria-hidden="${!searchExpanded}"></div>
  <div class="search-controls${searchExpanded ? ' is-focused' : ''}">
    <div class="search-bar-shell">
      <form id="search-form" class="search-row" autocomplete="off">
        <div class="search-box" data-action="focus-search">
          <button class="search-back-btn" type="button" data-action="close-search" aria-label="Close search suggestions" tabindex="${searchExpanded ? '0' : '-1'}">${TRUSS_ICONS.arrowLeft}</button>
          <span class="search-leading-icon" aria-hidden="true">⌕</span>
          <input id="search" type="search" enterkeyhint="search" autocapitalize="none" autocorrect="off" value="${esc(query)}" placeholder="Search spots, artists, venues" aria-label="Search spots, artists, venues" aria-autocomplete="list" aria-controls="search-suggestions" aria-expanded="${searchExpanded}">
          <button class="search-clear" type="button" data-action="clear-search" aria-label="Clear search"${query ? '' : ' hidden'}>×</button>
        </div>
      </form>
      <div id="search-suggestions" class="search-suggestions" role="listbox" aria-label="Search recommendations" aria-hidden="${!searchExpanded}">${searchExpanded ? searchSuggestionsMarkup() : ''}</div>
    </div>
    <div class="chips" role="group" aria-label="Search categories">${filters.map(item => `<button class="chip ${searchCategory === item ? 'active' : ''}" data-search-category="${item}">${item}</button>`).join('')}</div>
  </div>`;
}

function updateSearchSuggestions() {
  const menu = document.getElementById('search-suggestions');
  if (!menu) return;
  menu.innerHTML = searchSuggestionsMarkup();
}

function updateSearchClearButton() {
  const clearBtn = app.querySelector('.search-clear');
  if (clearBtn) clearBtn.hidden = !query.length;
}

function expandSearch() {
  if (page !== 'search') return;
  const controls = app.querySelector('.search-controls');
  const backdrop = app.querySelector('.search-backdrop');
  const menu = document.getElementById('search-suggestions');
  const input = document.getElementById('search');
  const backBtn = app.querySelector('.search-back-btn');
  const submitBtn = app.querySelector('.search-submit');
  if (!controls) return;
  searchExpanded = true;
  activeSuggestionIndex = -1;
  updateSearchSuggestions();
  controls.classList.add('is-focused');
  if (backdrop) {
    backdrop.classList.add('active');
    backdrop.setAttribute('aria-hidden', 'false');
  }
  if (menu) menu.setAttribute('aria-hidden', 'false');
  if (input) input.setAttribute('aria-expanded', 'true');
  if (backBtn) backBtn.tabIndex = 0;
  if (submitBtn) submitBtn.tabIndex = -1;
}

function collapseSearch(shouldBlur = true) {
  const controls = app.querySelector('.search-controls');
  const backdrop = app.querySelector('.search-backdrop');
  const menu = document.getElementById('search-suggestions');
  const input = document.getElementById('search');
  const backBtn = app.querySelector('.search-back-btn');
  const submitBtn = app.querySelector('.search-submit');
  searchExpanded = false;
  activeSuggestionIndex = -1;
  if (controls) controls.classList.remove('is-focused');
  if (backdrop) {
    backdrop.classList.remove('active');
    backdrop.setAttribute('aria-hidden', 'true');
  }
  if (menu) menu.setAttribute('aria-hidden', 'true');
  if (input) {
    input.setAttribute('aria-expanded', 'false');
    if (shouldBlur) input.blur();
  }
  if (backBtn) backBtn.tabIndex = -1;
  if (submitBtn) submitBtn.tabIndex = 0;
}

function updateDiscoveryBody() {
  const body = document.getElementById('search-results-body');
  if (body) body.innerHTML = discoveryBody();
}

function eventCard(event, compact = false) {
  return `<article class="event-card ${compact ? 'compact' : ''}" data-open="event" data-id="${esc(event.id)}" tabindex="0" role="group" aria-label="Event: ${esc(event.title)}">
    <div class="event-image-wrap">
      <img class="event-image" src="${esc(event.image)}" alt="${esc(event.title)}" loading="lazy">
      <button class="image-bookmark ${event.saved ? 'saved' : ''}" data-action="save-event" data-id="${esc(event.id)}" aria-label="${event.saved ? 'Remove bookmark' : 'Bookmark event'}">${TRUSS_ICONS.bookmark}</button>
    </div>
    <div class="event-info">
      <div class="event-title-row"><div><h3>${esc(event.title)}</h3><p class="location-line"><span>⌖</span> ${esc(event.venue)}</p></div><div class="price">${esc(event.price)}<small>${esc(event.detail)}</small></div></div>
      <div class="lineup"><span>Lineup:</span>${event.lineup.map(item => `<i>${esc(item)}</i>`).join('')}</div>
    </div>
  </article>`;
}

function venueCard(venue) {
  return `<article class="venue-card" data-open="venue" data-id="${esc(venue.id)}" tabindex="0" role="button" aria-label="View ${esc(venue.name)}">
    <img src="${esc(venue.image)}" alt="${esc(venue.name)}" loading="lazy">
    <div class="venue-info"><div class="venue-title"><h3>${esc(venue.name)}</h3><span class="venue-sample-label">Sample</span></div>
      <p>${esc(venue.area)}</p><span class="venue-events">${esc(venue.events)}</span><span class="arrow">→</span>
    </div>
  </article>`;
}

function resolveCrewProfileId(author, handle = '') {
  const normHandle = normalizeHandle(handle);
  if (normHandle) {
    const byHandle = crewPeople.find(person => person.handle && normalizeHandle(person.handle) === normHandle);
    if (byHandle) return crewPersonId(byHandle);
  }
  const cleanAuthor = String(author || '').trim().toLowerCase();
  if (cleanAuthor === 'ansh') return 'ansh-kapadia';
  const byName = crewPeople.find(person => person.name.toLowerCase() === cleanAuthor || person.name.toLowerCase().startsWith(`${cleanAuthor} `));
  return byName ? crewPersonId(byName) : '';
}

function artistRow(artist) {
  const followed = state.following.includes(artist.id);
  return `<article class="artist-row" data-open="artist" data-id="${esc(artist.id)}" tabindex="0" role="button" aria-label="View ${esc(artist.name)}'s profile">
    <span class="artist-avatar" aria-hidden="true">${esc(initials(artist.name))}</span>
    <div class="artist-info"><h3>${esc(artist.name)} <span class="verified">✿</span></h3><p>${esc(artist.role)} · ${esc(artist.city || 'Location not set')}</p><div class="artist-stats"><span>${esc(artist.followers)} followers</span><span>• ${esc(artist.shows)}</span></div></div>
    <button class="follow-btn ${followed ? 'following' : ''}" data-action="follow" data-id="${esc(artist.id)}">${followed ? 'Following' : 'Follow'}</button>
  </article>`;
}

function discoveryBody() {
  const term = query.trim().toLowerCase();
  const isLanding = !term && searchCategory === 'All';
  const matchesLocation = text => searchCity === 'All locations' || String(text || '').toLowerCase().includes(searchCity.toLowerCase());
  const events = state.events.filter(event => {
    const text = `${event.title} ${event.venue} ${event.category} ${event.lineup.join(' ')}`.toLowerCase();
    return (!term || text.includes(term)) && (searchCategory === 'All' || searchCategory === 'Events' || searchCategory === 'Location') && matchesLocation(event.venue);
  });
  const venues = state.venues.filter(venue => (!term || `${venue.name} ${venue.area}`.toLowerCase().includes(term)) && (searchCategory === 'All' || searchCategory === 'Venue' || searchCategory === 'Location') && matchesLocation(venue.area));
  const artists = state.artists.filter(artist => (!term || `${artist.name} ${artist.role} ${artist.city || ''}`.toLowerCase().includes(term)) && (searchCategory === 'All' || searchCategory === 'Artist') && matchesLocation(artist.city));
  const filteredEvents = searchType === 'People & Crew' ? [] : events;
  const filteredVenues = searchType === 'People & Crew' ? [] : venues;
  const filteredArtists = searchType === 'Spots & Venues' ? [] : artists;
  const allPeopleCount = artists.length;
  const allSpotsCount = events.length + venues.length;
  const resultCount = filteredEvents.length + filteredVenues.length + filteredArtists.length;
  const sortByName = items => searchSort === 'Name A–Z' ? [...items].sort((a, b) => (a.name || a.title).localeCompare(b.name || b.title)) : items;
  const sortedEvents = searchSort === 'Name A–Z' ? [...filteredEvents].sort((a, b) => a.title.localeCompare(b.title)) : filteredEvents;
  const sortedVenues = sortByName(filteredVenues);
  const sortedArtists = sortByName(filteredArtists);
  const resultHeading = `<div class="search-results-heading"><div><small>${term ? `RESULTS FOR “${esc(query.trim())}”` : 'BROWSE BY CATEGORY'}</small><h2>${resultCount} ${resultCount === 1 ? 'result' : 'results'}</h2></div></div>`;

  if (isLanding) {
    const landingArtists = state.artists.filter(artist => matchesLocation(artist.city));
    const recents = state.recentSearches.map(item => `<button class="recent-chip" data-action="use-recent" data-value="${esc(item)}">⌕ ${esc(item)} <span>×</span></button>`).join('');
    const suggestedKeywords = ['Wedding Planner', 'Event Designer', 'Event Photographer', 'Lighting & Sound', 'Corporate Events', 'DJ & Live Music', 'Makeup Artist', 'Venue Decor'];
    const creatorPhotos = ['assets/avatar-rahul.jpg', 'assets/avatar-siddharth.jpg', 'assets/avatar-keshav.jpg', 'assets/avatar-anika.jpg'];
    const creatorCards = landingArtists.slice(0, 4).map((artist, idx) => {
      const followed = state.following.includes(artist.id);
      const photo = creatorPhotos[idx] || '';
      const primarySpec = String(artist.role || 'Live Production').split(/[·,/]/).map(s => s.trim()).filter(Boolean)[0] || 'Live Production';
      return `<article class="discover-person-card" role="listitem">
        <button class="discover-person-link" type="button" data-open="artist" data-id="${esc(artist.id)}" aria-label="View ${esc(artist.name)}'s profile">
          <span class="discover-avatar-wrap">
            ${photo ? `<img src="${esc(photo)}" alt="${esc(artist.name)}">` : `<span class="discover-avatar-fallback">${esc(initials(artist.name))}</span>`}
          </span>
          <h3>${esc(artist.name.replace(/\b\w/g, c => c.toUpperCase()))}</h3>
          <span class="discover-primary-spec">${esc(primarySpec)}</span>
        </button>
        <button class="discover-follow-btn ${followed ? 'following' : ''}" type="button" data-action="follow" data-id="${esc(artist.id)}" aria-pressed="${followed}">${followed ? 'Following' : 'Follow'}</button>
      </article>`;
    }).join('');
    return `<section class="recent-searches">
        <div class="section-heading"><div><h2>Recent searches</h2></div><button class="text-action" type="button" data-action="clear-recent-searches">Clear all</button></div>
        <div class="recent-chip-list">${recents || '<p class="muted-copy">Your recent searches will appear here.</p>'}</div>
      </section>
      <section class="suggested-searches">
        <div class="section-heading"><div><h2>Suggested searches</h2><p>Popular event roles, gear, and production keywords</p></div></div>
        <div class="suggested-kw-list">${suggestedKeywords.map(kw => `<button class="suggested-kw-chip" type="button" data-action="use-recent" data-value="${esc(kw)}">${esc(kw)}</button>`).join('')}</div>
      </section>
      <section class="discover-people-section search-rec-creators" aria-labelledby="rec-creators-heading">
        <div class="discover-people-header">
          <div>
            <h2 id="rec-creators-heading">Recommended Creators</h2>
            <p class="discover-sub">Verified event producers, designers, and crew</p>
          </div>
          <button class="discover-see-all" type="button" data-page="artists">View all</button>
        </div>
        <div class="discover-people-carousel" role="list" aria-label="Recommended Creators">${creatorCards || '<div class="empty">No creators match this location.</div>'}</div>
      </section>
      <button class="crew-discovery-link" data-page="crews"><span class="crew-discovery-icon">♟</span><span><strong>Find your crew</strong><small>Explore open community circles and open roles</small></span><b>→</b></button>`;
  }

  return `${resultHeading}
    <div class="result-tabs" role="group" aria-label="Search result types">
      <button class="${searchType === 'All' ? 'active' : ''}" data-search-type="All">All ${allPeopleCount + allSpotsCount}</button>
      <button class="${searchType === 'People & Crew' ? 'active' : ''}" data-search-type="People &amp; Crew">Artists &amp; Crew ${allPeopleCount}</button>
      <button class="${searchType === 'Spots & Venues' ? 'active' : ''}" data-search-type="Spots &amp; Venues">Spots &amp; Venues ${allSpotsCount}</button>
    </div>
    ${filteredArtists.length ? `${sectionHeading('People & Creators', 'Artists and community members', '', '')}<div class="artist-list">${sortedArtists.map(artistRow).join('')}</div>` : ''}
    ${filteredEvents.length ? `${sectionHeading('Events', 'Upcoming events that match', '', '')}<div class="event-list">${sortedEvents.map(event => eventCard(event)).join('')}</div>` : ''}
    ${filteredVenues.length ? `${sectionHeading('Spots & Venues', 'Places that match your search', '', '')}<div class="venue-list">${sortedVenues.map(venueCard).join('')}</div>` : ''}
    ${resultCount ? '' : '<div class="empty">No matches yet. Try a different name, category, or location.</div>'}`;
}

function discovery() {
  return `${searchControls()}<div id="search-results-body">${discoveryBody()}</div>${showFilterSheet ? filterSheet() : ''}`;
}

const cardIcons = {
  check: TRUSS_ICONS.check,
  more: TRUSS_ICONS.moreVertical,
  pin: TRUSS_ICONS.mapPin,
  bookmark: TRUSS_ICONS.bookmark,
  heart: TRUSS_ICONS.heart,
  comment: TRUSS_ICONS.messageCircle,
  share: TRUSS_ICONS.share2,
  view: TRUSS_ICONS.eye,
  arrowRight: TRUSS_ICONS.arrowRight,
  close: TRUSS_ICONS.xSmall
};

function profileCompletionCard() {
  if (state.profileCardDismissed) return '';
  const hasCustomPost = state.feedPosts.some(post => post.handle === '@you' || normalizeHandle(post.handle) === normalizeHandle(state.profile.handle || '@ansh.intent'));
  const hasBio = Boolean(String(state.profile.bio || '').trim());
  const hasInterests = Array.isArray(state.profile.interests) && state.profile.interests.length > 0;
  const percent = hasCustomPost ? 92 : (hasBio && hasInterests ? 60 : 30);
  if (percent > 90) return '';
  const stepsLeft = hasCustomPost ? 0 : (hasBio && hasInterests ? 2 : 3);
  const tierColor = percent < 40 ? 'var(--status-critical)' : (percent <= 80 ? 'var(--status-warning)' : 'var(--status-verify)');
  const tierClass = percent < 40 ? 'tier-red' : (percent <= 80 ? 'tier-yellow' : 'tier-green');
  const headingMsg = percent < 40
    ? 'Build your Truss identity'
    : 'You’re almost there';
  const subMsg = percent < 40
    ? 'Add your craft, location, and first real experience so crews can find you.'
    : 'Add one more project or crew link to stand out to clients and production leads.';
  return `<section class="profile-completion-section" aria-label="Profile completion reminder">
    <div class="profile-completion-card ${tierClass}">
      <div class="profile-completion-content">
        <div class="profile-completion-top">
          <h2>${headingMsg}</h2>
          <span class="profile-pct-badge" style="color:${tierColor}">${percent}%</span>
        </div>
        <p>${subMsg}</p>
        <div class="profile-progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="profile-progress-fill" style="width:${percent}%;background:${tierColor}"></div>
        </div>
        <div class="profile-completion-actions">
          <button class="profile-complete-btn" type="button" data-page="edit-profile"><span>Complete profile</span>${cardIcons.arrowRight}</button>
          <span class="profile-steps-left">${stepsLeft ? `${stepsLeft} steps left` : 'All set'}</span>
        </div>
      </div>
      <button class="profile-dismiss-btn" type="button" data-action="dismiss-profile-card" aria-label="Dismiss completion reminder">${cardIcons.close}</button>
    </div>
  </section>`;
}

function feedPost(post) {
  const following = state.following.includes(post.author.toLowerCase());
  const galleryImages = Array.isArray(post.images) && post.images.length >= 2
    ? post.images.slice(0, 4)
    : [post.image || 'assets/home-feature.png'];
  const coverImage = post.image || galleryImages[0] || 'assets/home-feature.png';
  const isOwnPost = normalizeHandle(post.handle) === normalizeHandle(state.profile.handle || '@ansh.intent');
  const avatarSrc = isOwnPost
    ? (state.profile.avatar || defaultUserAvatar)
    : (post.avatar || (post.id === 'fp-sid' ? 'assets/profile.png' : ''));
  const displayLoc = cleanLocation(post.location);
  const mediaBlock = post.kind === 'crew'
    ? `<div class="feed-gallery">${galleryImages.map((src, index) => `
    <div class="feed-gallery-cell"><img src="${esc(src)}" alt="${esc(post.title || 'Crew')} photo ${index + 1}">${index === 3 ? '<span>+4 Photos</span>' : ''}</div>`).join('')}</div>`
    : `<div class="feed-cover">
      <img class="feed-cover-photo" src="${esc(coverImage)}" alt="${esc(post.title || 'Community post image')}">
      <div class="feed-top-overlays feed-top-overlays-end">
        <button class="feed-star ${post.saved ? 'active' : ''}" type="button" data-action="feed-save" data-id="${esc(post.id)}" aria-label="${post.saved ? 'Remove bookmark' : 'Bookmark post'}" aria-pressed="${Boolean(post.saved)}">${cardIcons.bookmark}</button>
      </div>
    </div>`;
  const authorProfileId = resolveCrewProfileId(post.author, post.handle);
  return `<article class="feed-post" data-open="post" data-id="${esc(post.id)}" tabindex="0" role="article" aria-label="Post by ${esc(post.author)}">
    <div class="feed-author">
      ${authorProfileId
        ? `<button class="feed-author-left feed-author-trigger" type="button" data-page="crew-person" data-id="${esc(authorProfileId)}" aria-label="View ${esc(post.author)}'s profile">`
        : '<div class="feed-author-left">'}
        <span class="feed-avatar ${avatarSrc ? 'has-image' : ''}" aria-hidden="true">${avatarSrc ? `<img src="${esc(avatarSrc)}" alt="">` : esc(initials(post.author))}</span>
        <div class="feed-author-copy">
          <div class="feed-author-name-row">
            <strong>${esc(post.author)}</strong>
          </div>
          <small>${esc(normalizeHandle(post.handle))} • ${esc(post.time)}</small>
        </div>
      ${authorProfileId ? '</button>' : '</div>'}
      ${post.kind === 'crew'
        ? `<button class="feed-follow ${following ? 'following' : ''}" type="button" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>`
        : `<button class="feed-more" type="button" data-action="feed-more" data-id="${esc(post.id)}" aria-label="More options">${cardIcons.more}</button>`}
    </div>
    ${mediaBlock}
    <div class="feed-body-section">
      ${post.title ? `<h3 class="feed-card-title">${esc(post.title)}</h3>` : ''}
      ${post.body ? `<p class="feed-copy">${esc(post.body)}</p>` : ''}
      <div class="feed-actions">
        <div class="feed-card-location" aria-label="Project location">${cardIcons.pin}<span>${esc(displayLoc)}</span></div>
        <button class="entry-button read-button" type="button" data-action="feed-read" data-id="${esc(post.id)}">${cardIcons.view}<span>View</span></button>
      </div>
    </div>
  </article>`;
}

function discoverPeopleSection() {
  const people = crewPeople.filter(person => person.featuredDiscover);
  const pinSvg = TRUSS_ICONS.mapPin;
  const checkSvg = TRUSS_ICONS.check;
  return `<section class="discover-people-section" aria-labelledby="discover-people-heading">
    <div class="discover-people-header">
      <h2 id="discover-people-heading">People to discover</h2>
      <button class="discover-see-all" type="button" data-action="see-all-discover">See all</button>
    </div>
    <div class="discover-people-carousel" role="list" aria-label="Suggested professionals">
      ${people.map(person => {
        const id = crewPersonId(person);
        const following = state.following.includes(`crew-${id}`);
        const primarySpec = String(person.role || 'Event Creator').split(/[·,/]/).map(s => s.trim()).filter(Boolean)[0] || 'Event Creator';
        return `<article class="discover-person-card" role="listitem">
          <button class="discover-person-link" type="button" data-page="crew-person" data-id="${esc(id)}" aria-label="View ${esc(person.name)}'s profile">
            <span class="discover-avatar-wrap">
              ${person.image ? `<img src="${esc(person.image)}" alt="${esc(person.name)}">` : `<span class="discover-avatar-fallback">${esc(initials(person.name))}</span>`}
            </span>
            <h3>${esc(person.name)}</h3>
            <span class="discover-primary-spec">${esc(primarySpec)}</span>
          </button>
          <button class="discover-follow-btn ${following ? 'following' : ''}" type="button" data-action="follow-crew-person" data-id="${esc(id)}" aria-pressed="${following}">${following ? 'Following' : 'Follow'}</button>
        </article>`;
      }).join('')}
    </div>
  </section>`;
}

const fieldIllustrations = {
  'Event Production': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="136" cy="36" r="34" fill="#FEE2E2"/><path d="M92 120L124 28H146L178 120H92Z" fill="#F25C5C" opacity=".32"/><rect x="104" y="54" width="60" height="12" rx="4" fill="#0B0B0C"/><rect x="112" y="66" width="10" height="54" fill="#0B0B0C"/><rect x="148" y="66" width="10" height="54" fill="#0B0B0C"/><circle cx="135" cy="40" r="10" fill="#C81E1E"/></svg>',
  'Event Design': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="144" cy="42" r="30" fill="#FEE2E2"/><path d="M98 120V68C98 46 116 28 138 28C160 28 178 46 178 68V120H98Z" fill="#DCDCE2"/><path d="M116 120V76C116 62 126 52 138 52C150 52 160 62 160 76V120H116Z" fill="#C81E1E"/><circle cx="96" cy="84" r="18" fill="#0B0B0C"/></svg>',
  'Photography & Film': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="140" cy="44" r="34" fill="#FEE2E2"/><rect x="92" y="48" width="76" height="54" rx="12" fill="#0B0B0C"/><rect x="114" y="36" width="30" height="14" rx="5" fill="#C81E1E"/><circle cx="130" cy="75" r="18" fill="#F4F4F6"/><circle cx="130" cy="75" r="10" fill="#C81E1E"/></svg>',
  Entertainment: '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="142" cy="40" r="32" fill="#FEE2E2"/><rect x="98" y="64" width="12" height="44" rx="6" fill="#DCDCE2"/><rect x="116" y="44" width="12" height="64" rx="6" fill="#C81E1E"/><rect x="134" y="28" width="12" height="80" rx="6" fill="#0B0B0C"/><rect x="152" y="52" width="12" height="56" rx="6" fill="#F25C5C"/></svg>',
  'Beauty & Styling': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="140" cy="42" r="32" fill="#FEE2E2"/><rect x="112" y="30" width="48" height="78" rx="24" fill="#DCDCE2"/><rect x="122" y="40" width="28" height="56" rx="14" fill="#FFFFFF"/><circle cx="102" cy="86" r="16" fill="#C81E1E"/><rect x="148" y="68" width="16" height="42" rx="6" fill="#0B0B0C"/></svg>',
  Hospitality: '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="142" cy="38" r="30" fill="#FEE2E2"/><path d="M96 94C96 68 114 52 138 52C162 52 180 68 180 94H96Z" fill="#0B0B0C"/><circle cx="138" cy="44" r="8" fill="#C81E1E"/><rect x="92" y="96" width="88" height="10" rx="5" fill="#DCDCE2"/></svg>',
  'Marketing & Media': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="142" cy="44" r="32" fill="#FEE2E2"/><path d="M96 70L154 42V104L96 78V70Z" fill="#C81E1E"/><rect x="106" y="76" width="12" height="32" rx="5" fill="#0B0B0C"/><circle cx="164" cy="72" r="10" fill="#DCDCE2"/></svg>',
  'Wedding Planner': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="140" cy="42" r="32" fill="#FEE2E2"/><circle cx="122" cy="74" r="22" fill="#C81E1E"/><circle cx="148" cy="74" r="22" fill="#0B0B0C" opacity=".88"/><circle cx="135" cy="42" r="10" fill="#F25C5C"/></svg>',
  'Lighting & Sound': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="136" cy="36" r="28" fill="#FEE2E2"/><path d="M126 30L88 120H148L134 30H126Z" fill="#F25C5C" opacity=".35"/><rect x="114" y="42" width="46" height="68" rx="10" fill="#0B0B0C"/><circle cx="137" cy="64" r="10" fill="#DCDCE2"/><circle cx="137" cy="90" r="14" fill="#C81E1E"/></svg>',
  'Corporate Events': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="142" cy="38" r="30" fill="#FEE2E2"/><rect x="96" y="44" width="74" height="46" rx="8" fill="#0B0B0C"/><rect x="106" y="54" width="34" height="8" rx="4" fill="#C81E1E"/><rect x="106" y="68" width="52" height="8" rx="4" fill="#DCDCE2"/><rect x="118" y="90" width="30" height="26" rx="4" fill="#DCDCE2"/></svg>',
  'Makeup & Styling': '<svg viewBox="0 0 180 120" fill="none" aria-hidden="true"><circle cx="140" cy="42" r="32" fill="#FEE2E2"/><rect x="98" y="62" width="66" height="44" rx="12" fill="#0B0B0C"/><circle cx="116" cy="84" r="10" fill="#C81E1E"/><circle cx="140" cy="84" r="10" fill="#F25C5C"/><rect x="150" y="34" width="14" height="36" rx="6" fill="#DCDCE2"/></svg>',
  emptyField: '<svg viewBox="0 0 140 100" fill="none" aria-hidden="true"><circle cx="70" cy="46" r="36" fill="#FEF2F2"/><rect x="34" y="34" width="72" height="48" rx="12" fill="#F4F4F6"/><rect x="44" y="46" width="36" height="8" rx="4" fill="#0B0B0C"/><rect x="44" y="60" width="52" height="8" rx="4" fill="#DCDCE2"/><circle cx="98" cy="34" r="12" fill="#C81E1E"/></svg>'
};

function home() {
  const posts = state.feedPosts.filter(post => !mutedPostIds.includes(post.id) && (homeFilter === 'All Spots' || post.audience === homeFilter));
  const emptyCard = `<section class="home-empty-state" aria-label="Empty category">
      <div class="home-empty-art">${fieldIllustrations.emptyField}</div>
      <h3>No ${esc(homeFilter)} projects yet</h3>
      <p>Be the first to showcase real work in ${esc(homeFilter)} on Truss.</p>
      <button class="primary-button home-empty-cta" type="button" data-action="create-project-from-field" data-field="${esc(homeFilter)}">Add first project</button>
    </section>`;
  const feedContent = posts.length
    ? `${profileCompletionCard()}${feedPost(posts[0])}${discoverPeopleSection()}${posts.slice(1).map(feedPost).join('')}`
    : `${profileCompletionCard()}${emptyCard}${discoverPeopleSection()}`;
  return `<div class="home-feed">${feedContent}</div>`;
}

function fieldsPage() {
  const fieldDetailsMap = {
    'Event Production': 'Weddings, corporate, festivals & live ops',
    'Event Design': 'Stage, floral, 3D & spatial lighting',
    'Photography & Film': 'Stills, cinema, drone & video editing',
    Entertainment: 'DJs, live music, emcees & stage acts',
    'Beauty & Styling': 'Makeup, hair, mehndi & bridal styling',
    Hospitality: 'Guest relations, hosts & client service',
    'Marketing & Media': 'Social, PR, copy & partnerships'
  };
  const primaryFields = homeFields.filter(item => item !== 'All Spots').map(name => ({
    name,
    count: state.feedPosts.filter(post => post.audience === name).length,
    detail: fieldDetailsMap[name] || 'Creative projects and community spots'
  }));
  const extraFields = extraFieldDirectory.map(item => ({
    ...item,
    count: state.feedPosts.filter(post => post.audience === item.name).length
  }));
  const renderFieldCard = field => {
    const art = fieldIllustrations[field.name] || fieldIllustrations['Event Design'];
    const countLabel = field.count ? `${field.count} ${field.count === 1 ? 'project' : 'projects'}` : 'Explore';
    return `<button class="field-card field-card-illustrated ${homeFilter === field.name ? 'active' : ''}" data-action="select-field" data-value="${esc(field.name)}">
      <span class="field-card-art" aria-hidden="true">${art}</span>
      <div class="field-card-content">
        <div class="field-card-top"><strong>${esc(field.name)}</strong><span>${countLabel}</span></div>
        <small>${esc(field.detail)}</small>
      </div>
    </button>`;
  };
  return `${backButton('Home')}
    <div class="page-heading"><h1>Explore Fields</h1><p>Choose a creative discipline to filter the feed or discover collaborators.</p></div>
    <button class="fields-all-card ${homeFilter === 'All Spots' ? 'active' : ''}" data-action="select-field" data-value="All Spots">
      <div><strong>All Spots</strong><small>View every project across all creative fields</small></div>
      <span>${state.feedPosts.length} projects →</span>
    </button>
    <div class="fields-section-label">Active fields</div>
    <div class="fields-grid">${primaryFields.map(renderFieldCard).join('')}</div>
    <div class="fields-section-label">More disciplines</div>
    <div class="fields-grid">${extraFields.map(renderFieldCard).join('')}</div>
    <div class="fields-quick-links">
      <button class="secondary-button" data-page="search">Search Truss</button>
      <button class="primary-button" data-page="crews">Browse Crew</button>
    </div>`;
}

function eventListing() {
  const categories = ['All', ...new Set(state.events.map(event => event.category)), 'Free', 'Saved'];
  const events = state.events.filter(event => {
    if (activeFilter === 'Saved') return event.saved;
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Free') return event.price.toLowerCase() === 'free';
    return event.category.toLowerCase() === activeFilter.toLowerCase();
  });
  return `${backButton('Explore')}<div class="page-heading"><h1>Events for you</h1><p>Discover what's happening around you.</p></div>
    <div class="chips listing-chips">${categories.map(item => `<button class="chip ${activeFilter === item ? 'active' : ''}" data-filter="${esc(item)}">${esc(item)}</button>`).join('')}</div>
    <div class="event-list">${events.length ? events.map(event => eventCard(event)).join('') : '<div class="empty">No events match these filters. Try another category or clear Saved.</div>'}</div>
    <div class="notice">Sample listings only. Ticket availability and prices are not live.</div>`;
}

function eventDetail() {
  const event = state.events.find(item => item.id === selectedId);
  if (!event) return '<div class="empty">This event is no longer available.</div>';
  const reservation = state.reservations.find(item => item.eventId === event.id);
  return `${backButton('Event details')}<img class="detail-hero" src="${esc(event.image)}" alt="${esc(event.title)}">
    <div class="detail-label">${esc(event.category)} <span>• ${esc(event.date)}</span></div>
    <div class="detail-title-row"><div><h1>${esc(event.title)}</h1><p class="location-line">⌖ ${esc(event.venue)}</p></div><strong class="detail-price">${esc(event.price)}<small>${esc(event.detail)}</small></strong></div>
    <div class="detail-panel"><div class="detail-row"><span>When</span><b>${esc(event.date)}</b></div><div class="detail-row"><span>Where</span><b>${esc(event.venue)}</b></div><div class="detail-row"><span>Lineup</span><b>${event.lineup.map(esc).join(' · ')}</b></div><div class="detail-row"><span>Availability</span><b>${esc(event.spots)}</b></div></div>
    <p class="detail-copy">${esc(event.description || 'A night for the city’s music and creative community. Find your people, discover new sounds, and make the evening yours.')}</p>
    ${reservation ? `<div class="notice success-notice">Demo reservation saved: ${esc(reservation.quantity)} spot${reservation.quantity === 1 ? '' : 's'}. No payment was taken.</div>` : ''}
    <div class="notice">Demo listing. Ticket prices and availability are not verified.</div>
    <div class="sticky-actions"><button class="secondary-button" data-action="save-event" data-id="${esc(event.id)}">${event.saved ? '★ Saved' : '♧ Save'}</button><button class="primary-button" data-action="tickets" data-id="${esc(event.id)}">${reservation ? 'View demo reservation' : 'Reserve (demo only)'}</button></div>`;
}

function mapPage() {
  const mapEvents = state.events.filter(event => searchCity === 'All locations' || event.venue.toLowerCase().includes(searchCity.toLowerCase())).slice(0, 3);
  const mapLabel = searchCity === 'All locations' ? 'All sample locations' : searchCity;
  return `${backButton('Explore')}<div class="page-heading"><h1>Explore by Map</h1><p>${mapEvents.length} sample ${mapEvents.length === 1 ? 'event' : 'events'} for ${esc(mapLabel)}, shown at illustrative locations.</p></div>
    <div class="map-view"><div class="map-grid"></div>${mapEvents.map((event, index) => `<button class="map-pin pin-${['one', 'two', 'three'][index]}" data-page="event" data-id="${esc(event.id)}" aria-label="Open ${esc(event.title)}">●</button>`).join('')}<span class="map-location">Sample map · ${esc(mapLabel)}</span><span class="map-disclaimer">Illustrative locations only</span></div>
    ${sectionHeading('Sample events nearby', 'Select a pin or open a listing')}<div class="event-list">${mapEvents.length ? mapEvents.map(event => eventCard(event, true)).join('') : '<div class="empty">No sample events are available.</div>'}</div>`;
}

function venuesPage() {
  return `${backButton('Explore')}<div class="page-heading"><h1>Popular Venues & Hubs</h1><p>Sample spaces for creators and crowds.</p></div>
    <div class="venue-list">${state.venues.length ? state.venues.map(venueCard).join('') : '<div class="empty">No sample venues are available yet.</div>'}</div>
    <div class="notice">These venue cards are prototype samples. Ratings, hours, and event counts have not been verified.</div>`;
}

function venueDetail() {
  const venue = state.venues.find(item => item.id === selectedId);
  if (!venue) return '<div class="empty">This venue is no longer available.</div>';
  const upcoming = state.events.filter(event => event.venueId === venue.id);
  return `${backButton('Venue')}<img class="detail-hero venue-hero" src="${esc(venue.image)}" alt="${esc(venue.name)}">
    <span class="badge">SAMPLE VENUE</span><h1 class="detail-heading">${esc(venue.name)}</h1><p class="location-line">⌖ ${esc(venue.area)}</p>
    <div class="detail-panel"><div class="detail-row"><span>Rating</span><b>Not verified</b></div><div class="detail-row"><span>Hours</span><b>${esc(venue.hours)}</b></div><div class="detail-row"><span>What's on</span><b>${esc(venue.events)}</b></div></div>
    <div class="notice">Prototype venue information only. Confirm details with the venue before travelling.</div>
    ${sectionHeading('Upcoming here', 'Events connected to this sample venue')}<div class="event-list">${upcoming.length ? upcoming.map(event => eventCard(event, true)).join('') : '<div class="empty">No sample events are linked to this venue yet.</div>'}</div>`;
}

function artistsPage() {
  return `${backButton('Explore')}<div class="page-heading"><h1>Featured Artists</h1><p>Creators shaping sound, visuals, and nights.</p></div><div class="artist-list full">${state.artists.length ? state.artists.map(artistRow).join('') : '<div class="empty">No creator profiles are available yet.</div>'}</div><div class="notice">Names, roles, and counts are sample profile data.</div>`;
}

function artistDetail() {
  const artist = state.artists.find(item => item.id === selectedId) || state.artists[0];
  if (!artist) return '<div class="empty">This profile is no longer available.</div>';
  const followed = state.following.includes(artist.id);
  const handle = `@${artist.name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}`;
  const artistDisciplines = artist.role.split('·').map(part => part.trim().replace(/\b\w/g, char => char.toUpperCase())).filter(Boolean);
  const artistCity = artist.city || 'Delhi';
  return renderOtherProfilePage({
    id: artist.id,
    followAction: 'follow',
    shareRoute: 'artist',
    name: artist.name.replace(/\b\w/g, char => char.toUpperCase()),
    handle,
    role: artistDisciplines[0] || 'Creator',
    disciplines: [...artistDisciplines, 'Live Production'],
    city: artistCity,
    locations: [artistCity, artistCity === 'Mumbai' ? 'Delhi' : 'Mumbai'],
    avatar: artist.id === 'a1' ? 'assets/avatar-rohan.jpg' : artist.id === 'a2' ? 'assets/profile.png' : 'assets/avatar-aarav.jpg',
    contacts: getPersonContacts(artist.name),
    bioHtml: `<strong>${esc(artist.role)}</strong> • ${esc(artist.shows)}`,
    stats: { spots: '26', followers: artist.followers, following: '340', mutuals: '15', curated: '14' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Rahul</strong> &amp; 13 crew',
    following: followed
  });
}

const ownProfileIcons = {
  avatarSilhouette: '<svg class="up-avatar-silhouette" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="8"/><path d="M10 40a14 14 0 0 1 28 0Z"/></svg>',
  check: TRUSS_ICONS.check,
  shareNodes: TRUSS_ICONS.share2,
  settings: TRUSS_ICONS.settings,
  editBox: TRUSS_ICONS.squarePen,
  bookmarkFill: TRUSS_ICONS.bookmark,
  comment: TRUSS_ICONS.messageCircle,
  eye: TRUSS_ICONS.eye,
  stats: TRUSS_ICONS.barChart2
};

const ownProfileSpots = [
  {
    id: 'up-vault',
    category: 'Venues',
    badge: 'Verified spot',
    time: 'Oct 2026',
    image: 'assets/vault-sublevel2.jpg',
    title: 'Sub–Level 2 Concrete Vault',
    location: 'Greenpoint, Brooklyn • NY',
    excerpt: 'Decommissioned 1940s printing warehouse cellar. Unbelievable natural 4.2s decay reverb...',
    saves: '142',
    comments: '24',
    views: '1.8k',
    targetPage: 'post',
    targetId: 'fp1'
  },
  {
    id: 'up-archway',
    category: 'Audio Logs',
    badge: 'Verified spot',
    time: 'Jul 2025',
    image: 'assets/spec-acoustics.jpg',
    title: 'The Sound Archway',
    location: 'Bushwick, Brooklyn • NY',
    excerpt: 'Faceted warm oak acoustic chamber calibrated for modular synth and vocal clarity (RT60: 0.42s)...',
    saves: '118',
    comments: '19',
    views: '1.4k',
    targetPage: 'post',
    targetId: 'fp5'
  },
  {
    id: 'up-session',
    category: 'Secret Sessions',
    badge: 'Verified spot',
    time: 'Mar 2024',
    image: 'assets/post-sound-stage.jpg',
    title: 'Afterhours Warehouse Session',
    location: 'The Black Box Annex • Mumbai',
    excerpt: 'Quadraphonic analog synth rig tuned for an intimate late-night live set and reactive beam lights...',
    saves: '196',
    comments: '31',
    views: '2.3k',
    targetPage: 'post',
    targetId: 'fp3'
  }
];

function formatMonthYear(raw, fallback = 'Nov 2026') {
  const s = String(raw || '').trim();
  const m = s.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*(?:\s+\d{1,2}(?:[–-]\d{1,2})?,?)?\s+(20\d{2})/i);
  if (m) return `${m[1].slice(0, 3).replace(/^./, c => c.toUpperCase())} ${m[2]}`;
  if (/^20\d{2}$/.test(s)) return `Nov ${s}`;
  const fm = String(fallback || '').match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(20\d{2})/i);
  if (fm) return `${fm[1].slice(0, 3).replace(/^./, c => c.toUpperCase())} ${fm[2]}`;
  return 'Nov 2026';
}

let profileSkillsExpanded = false;

function ownSpotCard(item, isSavedMode = false) {
  const linkedPost = state.feedPosts.find(p => p.id === item.targetId);
  const isSaved = Boolean(linkedPost && linkedPost.saved);
  const dateLabel = formatMonthYear(
    item.dateLabel || (linkedPost && linkedPost.projectMeta && (linkedPost.projectMeta.year || linkedPost.projectMeta.timeline)) || item.time,
    item.time
  );
  return `<article class="up-spot-card" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
    <div class="up-spot-media">
      <img src="${esc(item.image)}" alt="${esc(item.title)}">
    </div>
    <div class="up-spot-body">
      <div class="up-spot-head">
        <div class="up-spot-title-wrap">
          ${item.badge ? `<span class="up-kind-pill">${esc(item.badge)}</span>` : ''}
          <h2>${esc(item.title)}</h2>
        </div>
        <div class="up-card-icon-actions">
          ${linkedPost ? `<button class="feed-star ${isSaved ? 'active' : ''}" type="button" data-action="feed-save" data-id="${esc(item.targetId)}" aria-label="${isSaved ? 'Remove bookmark' : 'Save'}" aria-pressed="${isSaved}">${cardIcons.bookmark}</button>` : ''}
          ${linkedPost ? `<button class="up-more-btn" type="button" data-action="feed-more" data-id="${esc(item.targetId)}" aria-label="More options">${cardIcons.more}</button>` : ''}
        </div>
      </div>
      <p class="up-spot-excerpt">${esc(item.excerpt)}</p>
      <div class="up-spot-foot">
        <p class="up-spot-loc">${cardIcons.pin}<span>${esc(cleanLocation(item.location))}</span></p>
        <span class="up-spot-date">${esc(dateLabel)}</span>
      </div>
    </div>
  </article>`;
}

function profilePage() {
  const stats = state.profile.stats || seed.profile.stats;
  const ownHandle = normalizeHandle(state.profile.handle || '@ansh.intent');
  const ownFeedEntries = state.feedPosts.filter(
    post => post.handle === '@you' || normalizeHandle(post.handle) === ownHandle
  );
  const toCard = (post, fallbackBadge) => ({
    id: post.id,
    category: post.kind === 'spot' ? 'Venues' : (post.category || 'Projects'),
    badge: post.kind === 'post' ? (post.tag || 'Idea') : (fallbackBadge || (post.projectMeta && post.projectMeta.eventType) || 'Project'),
    time: post.time || 'Just now',
    image: post.image || (post.images && post.images[0]) || 'assets/vault-sublevel2.jpg',
    title: post.title || 'Untitled',
    location: post.location || state.profile.city || 'Mumbai, India',
    excerpt: post.body || '',
    saves: String(post.likes || 0),
    comments: String(post.comments || 0),
    views: '124',
    targetPage: 'post',
    targetId: post.id
  });
  const ownPosts = ownFeedEntries.filter(post => post.kind === 'post').map(p => toCard(p, 'Post'));
  const ownProjects = [
    ...ownFeedEntries.filter(post => post.kind !== 'post').map(p => toCard(p, 'Project')),
    ...ownProfileSpots
  ];
  const savedCardsFromFeed = state.feedPosts
    .filter(post => post.saved)
    .map(p => toCard(p, p.kind === 'post' ? 'Saved post' : 'Saved project'));
  const savedCards = savedCardsFromFeed.length ? savedCardsFromFeed : [ownProfileSpots[1], ownProfileSpots[2]];
  const baseList = profileTab === 'saved'
    ? savedCards
    : profileTab === 'posts'
      ? ownPosts
      : ownProjects;
  const subCategories = ['All', ...Array.from(new Set(baseList.map(i => i.category).filter(Boolean)))];
  const placeOptions = ['All Places', ...Array.from(new Set(baseList.map(i => cleanLocation(i.location)).filter(Boolean)))];
  const pTerm = String(profileSearchQuery || '').trim().toLowerCase();
  const activeList = baseList.filter(item => {
    if (profileTab === 'projects' && profileSubCategory !== 'All' && profileSubCategory !== 'All Posts' && item.category !== profileSubCategory) return false;
    if (profilePlaceFilter !== 'All Places' && cleanLocation(item.location) !== profilePlaceFilter) return false;
    if (pTerm) {
      const hay = `${item.title} ${item.excerpt} ${item.location} ${item.category}`.toLowerCase();
      if (!hay.includes(pTerm)) return false;
    }
    return true;
  });
  const hasActiveFilter = (profileTab === 'projects' && profileSubCategory !== 'All' && profileSubCategory !== 'All Posts') || profilePlaceFilter !== 'All Places';
  const postsCount = ownPosts.length;
  const projectsCount = ownProjects.length;
  const savedCount = savedCardsFromFeed.length || savedCards.length;
  const ownAvatarSrc = state.profile.avatar || defaultUserAvatar;
  const hasAvatarImg = Boolean(ownAvatarSrc);
  const handle = normalizeHandle(state.profile.handle || `@${String(state.profile.name || 'ansh').toLowerCase().split(/\s+/)[0]}.intent`);

  return `<div class="own-profile-screen">
    <header class="up-topbar">
      <h1 class="up-topbar-title">Profile</h1>
      <div class="up-topbar-actions">
        <button class="up-notif-btn ${profileSearchOpen ? 'active' : ''}" type="button" data-action="toggle-own-profile-search" aria-label="Search this profile">${disciplineIcons.search}</button>
        <button class="up-notif-btn" type="button" data-page="notifications" aria-label="Notifications">
          ${bellIconSvg}
          ${state.notifications.length && state.settings.notifications ? '<span class="up-notif-dot" aria-hidden="true"></span>' : ''}
        </button>
      </div>
    </header>
    <div class="up-scroll-body">
      ${profileSearchOpen ? `<div class="profile-inline-search">
        ${disciplineIcons.search}
        <input id="own-profile-search" type="search" value="${esc(profileSearchQuery)}" placeholder="Search ${esc(state.profile.name)}’s posts &amp; projects..." autocomplete="off">
        ${profileSearchQuery ? '<button type="button" data-action="clear-own-profile-search" aria-label="Clear search">×</button>' : ''}
      </div>` : ''}
      ${profileSearchOpen && pTerm ? (() => {
        const ownWorks = state.feedPosts.filter(p => {
          const isOwn = p.handle === '@you' || normalizeHandle(p.handle) === normalizeHandle(state.profile.handle || '@ansh.intent');
          if (!isOwn) return false;
          const m = p.projectMeta || {};
          const hay = `${p.title || ''} ${p.body || ''} ${p.category || ''} ${p.location || ''} ${m.clientName || ''} ${m.organizingTeam || ''} ${(m.skills || []).join(' ')}`.toLowerCase();
          return hay.includes(pTerm);
        });
        return `<div class="profile-live-results" role="region" aria-label="Profile search results">
          <div class="plr-head">Matching posts &amp; projects (${ownWorks.length})</div>
          ${ownWorks.length ? ownWorks.map(item => `<button class="plr-row" type="button" data-page="post" data-id="${esc(item.id)}">
            <span class="plr-thumb">${item.image ? `<img src="${esc(item.image)}" alt="">` : ''}</span>
            <span class="plr-copy">
              <strong>${esc(item.title || 'Untitled')}</strong>
              <small>${item.kind === 'post' ? 'Post' : 'Project'} · ${esc((item.body || '').slice(0, 64))}</small>
            </span>
          </button>`).join('') : '<div class="plr-empty">No posts or projects match “' + esc(profileSearchQuery) + '”.</div>'}
        </div>`;
      })() : ''}
      <section class="up-header-section">
        <div class="up-identity-row">
          <div class="up-avatar-wrap">
            <div class="up-avatar-circle">${hasAvatarImg ? `<img src="${esc(ownAvatarSrc)}" alt="${esc(state.profile.name)}">` : ownProfileIcons.avatarSilhouette}</div>
          </div>
          <div class="up-identity-copy">
            <h1>${esc(state.profile.name)}</h1>
            <p class="up-handle">${esc(handle)}</p>
            ${state.profile.showDisciplineBadge !== false ? `<div class="profile-spec-stack" aria-label="Specialisations">
              <span class="profile-primary-spec-pill">${esc(state.profile.primaryCategory || state.profile.role || 'Event Design & Experience')}</span>
              <div class="profile-tags-row">
                ${(Array.isArray(state.profile.extraDisciplines) ? state.profile.extraDisciplines : []).slice(0, 3).map(tag => `<span class="profile-discipline-pill">${esc(tag)}</span>`).join('')}
              </div>
            </div>` : ''}
          </div>
        </div>
        <p class="up-bio">${esc(state.profile.bio)}</p>
        <div class="profile-locations-row" aria-label="Locations">
          ${Array.from(new Set([state.profile.city, ...(Array.isArray(state.profile.extraLocations) ? state.profile.extraLocations : [])].filter(Boolean))).map(loc => `<span class="profile-loc-chip">${otherProfileIcons.pin}<span>${esc(cleanLocation(loc))}</span></span>`).join('')}
        </div>
        ${(() => {
          const hSkills = Array.isArray(state.profile.hardSkills) ? state.profile.hardSkills : seed.profile.hardSkills;
          const sSkills = Array.isArray(state.profile.softSkills) ? state.profile.softSkills : seed.profile.softSkills;
          const totalSkills = hSkills.length + sSkills.length;
          return `<div class="up-skills-card ${profileSkillsExpanded ? 'open' : ''}">
            <button class="up-skills-toggle" type="button" data-action="toggle-profile-skills" aria-expanded="${Boolean(profileSkillsExpanded)}">
              <div>
                <strong>Skills &amp; specialisations</strong>
                <small>${hSkills.length} hard · ${sSkills.length} soft skills</small>
              </div>
              <span class="up-accordion-chevron" aria-hidden="true">${editProfileIcons.chevronDown}</span>
            </button>
            ${profileSkillsExpanded ? `<div class="up-skills-body">
              <div class="up-skills-col">
                <span class="up-skills-head">Hard skills</span>
                <div class="up-skills-pills">${hSkills.map(sk => `<span>${esc(sk)}</span>`).join('')}</div>
              </div>
              <div class="up-skills-col">
                <span class="up-skills-head">Soft skills</span>
                <div class="up-skills-pills soft">${sSkills.map(sk => `<span>${esc(sk)}</span>`).join('')}</div>
              </div>
              <button class="up-skills-edit-link" type="button" data-action="open-primary-discipline">Edit specialisations &amp; skills</button>
            </div>` : ''}
          </div>`;
        })()}
      </section>

      <section class="up-metrics-row" aria-label="Profile metrics">
        <div class="up-metric"><strong>${esc(stats.projects || stats.events || '42')}</strong><span>Projects</span></div>
        <div class="up-metric"><strong>${esc(stats.followers || '3.4k')}</strong><span>Followers</span></div>
        <div class="up-metric"><strong>${esc(stats.following || '582')}</strong><span>Following</span></div>
      </section>

      <section class="up-actions-row">
        <button class="up-share-primary" type="button" data-action="share">${ownProfileIcons.shareNodes}<span>Share Profile</span></button>
        <button class="up-circle-btn" type="button" data-page="settings" aria-label="Settings">${ownProfileIcons.settings}</button>
        <button class="up-circle-btn" type="button" data-page="edit-profile" aria-label="Edit profile">${ownProfileIcons.editBox}</button>
      </section>

      <section class="up-tabs-wrap">
        <div class="up-segmented up-segmented-3" role="tablist" aria-label="Profile sections">
          <button class="up-seg-btn ${profileTab === 'posts' ? 'active' : ''}" type="button" data-profile-tab="posts" role="tab" aria-selected="${profileTab === 'posts'}">
            <span>Posts</span><em class="${profileTab === 'posts' ? 'badge-orange' : ''}">${postsCount}</em>
          </button>
          <button class="up-seg-btn ${profileTab === 'projects' ? 'active' : ''}" type="button" data-profile-tab="projects" role="tab" aria-selected="${profileTab === 'projects'}">
            <span>Projects</span><em class="${profileTab === 'projects' ? 'badge-orange' : ''}">${projectsCount}</em>
          </button>
          <button class="up-seg-btn ${profileTab === 'saved' ? 'active' : ''}" type="button" data-profile-tab="saved" role="tab" aria-selected="${profileTab === 'saved'}">
            <span>Saved</span><em class="${profileTab === 'saved' ? 'badge-orange' : ''}">${savedCount}</em>
          </button>
        </div>
      </section>

      <div class="up-list-toolbar">
        <span class="up-list-label">${profileTab === 'posts' ? 'Creative Posts' : profileTab === 'saved' ? 'Saved Items' : 'Delivered Projects'} (${activeList.length})</span>
        <button class="profile-filter-trigger ${hasActiveFilter || profileFilterOpen ? 'active' : ''}" type="button" data-action="toggle-own-profile-filter" aria-expanded="${profileFilterOpen}">
          ${TRUSS_ICONS.listFilter}
          <span>Filter${hasActiveFilter ? ' •' : ''}</span>
        </button>
      </div>

      ${profileFilterOpen ? `<div class="profile-filter-panel">
        ${profileTab === 'projects' ? `<div class="pfp-group">
          <span class="pfp-label">CATEGORY</span>
          <div class="pfp-pills">
            ${subCategories.map(cat => `<button class="up-subcat-pill ${profileSubCategory === cat || (cat === 'All' && profileSubCategory === 'All Posts') ? 'active' : ''}" type="button" data-profile-subcat="${esc(cat)}">${esc(cat)}</button>`).join('')}
          </div>
        </div>` : ''}
        <div class="pfp-group">
          <span class="pfp-label">PLACE / LOCATION</span>
          <div class="pfp-pills">
            ${placeOptions.map(loc => `<button class="up-subcat-pill ${profilePlaceFilter === loc ? 'active' : ''}" type="button" data-action="set-own-place-filter" data-value="${esc(loc)}">${esc(loc)}</button>`).join('')}
          </div>
        </div>
      </div>` : ''}

      <div class="up-cards-stack">
        ${activeList.length
          ? activeList.map(item => ownSpotCard(item, profileTab === 'saved')).join('')
          : `<div class="empty">${profileTab === 'posts' ? 'No creative posts yet. Tap + to share an idea or moodboard.' : profileTab === 'saved' ? 'No saved items yet.' : 'No projects in this category yet.'}</div>`}
      </div>
    </div>
  </div>`;
}

const editProfileIcons = {
  chevronLeft: TRUSS_ICONS.arrowLeft,
  camera: TRUSS_ICONS.camera,
  lock: TRUSS_ICONS.lock,
  chevronDown: TRUSS_ICONS.chevronDown,
  link: TRUSS_ICONS.link,
  closeSmall: TRUSS_ICONS.xSmall,
  plusSmall: TRUSS_ICONS.plusSmall,
  qrSmall: TRUSS_ICONS.qrCode,
  check: TRUSS_ICONS.check
};

let editProfileDraftAffiliations = null;
let editProfileDraftExtraDisciplines = null;
let editProfileDraftVerified = null;
let editProfileDraftShowBadge = null;
let editProfileDraftAvatar = null;
let editProfileDraftFields = null;

let disciplineSearch = '';
let disciplineDraftRole = 'Designer';
let disciplineDraftShowBadge = true;
const disciplineCustomEntries = [];

const disciplineIcons = {
  close: TRUSS_ICONS.x,
  search: TRUSS_ICONS.search,
  compass: TRUSS_ICONS.compass,
  cube: TRUSS_ICONS.box,
  sun: TRUSS_ICONS.sun,
  tools: TRUSS_ICONS.wrench,
  bars: TRUSS_ICONS.barChart2,
  wave: TRUSS_ICONS.audioLines,
  spark: TRUSS_ICONS.sparkles,
  checkCircle: TRUSS_ICONS.checkCircle,
  radioCircle: TRUSS_ICONS.circle,
  plusCircle: TRUSS_ICONS.plusCircle
};

const primaryDisciplineRegistry = [
  {
    id: 'prod-plan',
    title: 'Event Production & Planning',
    subtitle: 'Weddings, corporate, festivals & live ops',
    icon: 'tools',
    tone: 'orange',
    secondary: [
      'Wedding Planner',
      'Corporate Event Planner',
      'Social & Private Event Planner',
      'Festival & Concert Planner',
      'Conference / MICE Planner',
      'Event Producer',
      'Event Manager',
      'Event Coordinator',
      'Event Operations'
    ]
  },
  {
    id: 'design-exp',
    title: 'Event Design & Experience',
    subtitle: 'Stage, floral, 3D & spatial lighting',
    icon: 'compass',
    tone: 'sky',
    secondary: [
      'Event / Experience Designer',
      'Wedding Decorator',
      'Floral Designer',
      'Stage & Set Designer',
      'Exhibition / Booth Designer',
      'Graphic & Branding Designer',
      '3D / Visualisation Designer',
      'Lighting / Spatial Experience Designer'
    ]
  },
  {
    id: 'photo-film',
    title: 'Photography & Filmmaking',
    subtitle: 'Stills, cinema, drone & editing',
    icon: 'cube',
    tone: 'indigo',
    secondary: [
      'Event Photographer',
      'Wedding Photographer',
      'Corporate Event Photographer',
      'Videographer',
      'Cinematographer',
      'Drone Operator',
      'Video Editor',
      'Content Creator'
    ]
  },
  {
    id: 'entertainment',
    title: 'Entertainment & Performing Arts',
    subtitle: 'DJs, live music, emcees & stage acts',
    icon: 'wave',
    tone: 'amber',
    secondary: [
      'DJ',
      'Singer',
      'Musician',
      'Band',
      'Dancer',
      'Choreographer',
      'Anchor / Emcee',
      'Actor',
      'Live Performer',
      'Speaker / Entertainer'
    ]
  },
  {
    id: 'beauty-style',
    title: 'Beauty, Fashion & Styling',
    subtitle: 'Makeup, hair, mehndi & bridal styling',
    icon: 'sun',
    tone: 'rose',
    secondary: [
      'Makeup Artist (including bridal / groom makeup)',
      'Hair Stylist',
      'Mehndi Artist',
      'Bridal / Fashion Stylist',
      'Costume Designer',
      'Jewellery / Accessory Stylist'
    ]
  },
  {
    id: 'hospitality',
    title: 'Hospitality & Guest Experience',
    subtitle: 'Guest relations, hosts & client service',
    icon: 'bars',
    tone: 'teal',
    secondary: [
      'Hospitality Manager',
      'Guest Relations Specialist',
      'Host / Hostess',
      'Usher',
      'Registration Executive',
      'Client Servicing Professional'
    ]
  },
  {
    id: 'marketing-media',
    title: 'Event Marketing, Media & Content',
    subtitle: 'Social, PR, copy & partnerships',
    icon: 'spark',
    tone: 'violet',
    secondary: [
      'Event Marketing Specialist',
      'Social Media Manager',
      'Event Content Creator',
      'Copywriter',
      'Public Relations Specialist',
      'Influencer / Partnership Coordinator',
      'Event Journalist'
    ]
  }
];

const pdfHardSkills = [
  'Event planning & scheduling',
  'Event operations',
  'Production management',
  'Budgeting & cost control',
  'Vendor & supplier management',
  'Venue / site coordination',
  'Stage, set & floor-plan planning',
  'Decor & spatial design',
  'Graphic / 3D design',
  'Photography & videography',
  'Video editing',
  'Lighting & sound operation',
  'AV / LED systems',
  'Catering & F&B operations',
  'Guest registration & management',
  'Marketing & social media',
  'Content creation'
];

const pdfSoftSkills = [
  'Communication',
  'Teamwork & collaboration',
  'Leadership',
  'Problem-solving',
  'Creativity',
  'Time management',
  'Adaptability',
  'Attention to detail',
  'Negotiation',
  'Decision-making',
  'Client handling',
  'Working under pressure'
];

let disciplineDraftSecondary = [];
let disciplineDraftHardSkills = [];
let disciplineDraftSoftSkills = [];
let disciplineCustomSecondaries = [];
let disciplineCustomHardSkills = [];
let disciplineCustomSoftSkills = [];
let disciplineSkillSearch = '';

function getSelectedPrimaryCategoryObj() {
  return primaryDisciplineRegistry.find(
    c => c.title.toLowerCase() === String(disciplineDraftRole || '').toLowerCase()
  ) || primaryDisciplineRegistry[1];
}

function renderDisciplineCardsMarkup() {
  const term = disciplineSearch.trim().toLowerCase();
  const filtered = term
    ? primaryDisciplineRegistry.filter(item =>
        item.title.toLowerCase().includes(term)
        || item.subtitle.toLowerCase().includes(term)
        || item.secondary.some(s => s.toLowerCase().includes(term))
      )
    : primaryDisciplineRegistry;
  if (!filtered.length) {
    return `<div class="pd-empty">No matching category found. Try a different keyword or add a custom specialisation below.</div>`;
  }
  return filtered.map(item => {
    const selected = item.title.toLowerCase() === String(disciplineDraftRole || '').toLowerCase();
    return `<button class="pd-cat-card ${selected ? 'selected' : ''}" type="button" data-action="select-discipline" data-title="${esc(item.title)}" role="radio" aria-checked="${selected}">
      <div class="pd-cat-card-top">
        <span class="pd-icon-box tone-${esc(item.tone)}" aria-hidden="true">${disciplineIcons[item.icon] || disciplineIcons.spark}</span>
        <span class="pd-radio ${selected ? 'checked' : ''}" aria-hidden="true">${selected ? disciplineIcons.checkCircle : disciplineIcons.radioCircle}</span>
      </div>
      <strong>${esc(item.title)}</strong>
      <small>${esc(item.subtitle)}</small>
      <span class="pd-cat-count">${item.secondary.length} specialisations</span>
    </button>`;
  }).join('');
}

function renderSecondarySpecialisationsMarkup() {
  const cat = getSelectedPrimaryCategoryObj();
  const term = disciplineSearch.trim().toLowerCase();
  const allSec = Array.from(new Set([...cat.secondary, ...disciplineCustomSecondaries]));
  const filtered = term ? allSec.filter(s => s.toLowerCase().includes(term)) : allSec;
  return `${filtered.map(spec => {
    const active = disciplineDraftSecondary.includes(spec);
    return `<button class="pd-spec-chip ${active ? 'active' : ''}" type="button" data-action="toggle-secondary-spec" data-value="${esc(spec)}" aria-pressed="${active}">
      <span>${esc(spec)}</span>
      ${active ? '<em aria-hidden="true">✓</em>' : ''}
    </button>`;
  }).join('')}
  <button class="pd-spec-chip pd-add-manual-chip" type="button" data-action="add-custom-specialisation">+ Add your specialisation</button>`;
}

function renderSkillsPickerMarkup() {
  const q = disciplineSkillSearch.trim().toLowerCase();
  const hardList = Array.from(new Set([...pdfHardSkills, ...disciplineCustomHardSkills])).filter(s => !q || s.toLowerCase().includes(q));
  const softList = Array.from(new Set([...pdfSoftSkills, ...disciplineCustomSoftSkills])).filter(s => !q || s.toLowerCase().includes(q));
  return `<div class="pd-skills-group">
      <div class="pd-skills-group-head">
        <strong>Hard skills</strong>
        <span>${disciplineDraftHardSkills.length} selected</span>
      </div>
      <div class="pd-chips-wrap">
        ${hardList.map(sk => {
          const active = disciplineDraftHardSkills.includes(sk);
          return `<button class="pd-spec-chip ${active ? 'active' : ''}" type="button" data-action="toggle-hard-skill" data-value="${esc(sk)}" aria-pressed="${active}"><span>${esc(sk)}</span>${active ? '<em aria-hidden="true">✓</em>' : ''}</button>`;
        }).join('')}
        <button class="pd-spec-chip pd-add-manual-chip" type="button" data-action="add-custom-skill" data-kind="hard">+ Add a skill</button>
      </div>
    </div>
    <div class="pd-skills-group">
      <div class="pd-skills-group-head">
        <strong>Soft skills</strong>
        <span>${disciplineDraftSoftSkills.length} selected</span>
      </div>
      <div class="pd-chips-wrap">
        ${softList.map(sk => {
          const active = disciplineDraftSoftSkills.includes(sk);
          return `<button class="pd-spec-chip soft ${active ? 'active' : ''}" type="button" data-action="toggle-soft-skill" data-value="${esc(sk)}" aria-pressed="${active}"><span>${esc(sk)}</span>${active ? '<em aria-hidden="true">✓</em>' : ''}</button>`;
        }).join('')}
        <button class="pd-spec-chip pd-add-manual-chip" type="button" data-action="add-custom-skill" data-kind="soft">+ Add a skill</button>
      </div>
    </div>`;
}

function primaryDisciplinePage() {
  const isRolePicker = disciplineReturnTarget === 'create-details';
  const cat = getSelectedPrimaryCategoryObj();
  return `<div class="primary-discipline-screen">
    <header class="pd-topbar">
      <button class="pd-close-btn" type="button" data-action="close-primary-discipline" aria-label="Close specialisation picker">${disciplineIcons.close}</button>
      <h1>${isRolePicker ? 'Your Role' : 'Specialisation & Skills'}</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${isRolePicker ? screenLoadingBar('step', 86) : screenLoadingBar('nav')}
    </header>

    <div class="pd-content">
      <p class="pd-subtitle">Select your primary category first, then pick the secondary specialisations and skills that reflect your event craft.</p>

      <div class="pd-search-wrap">
        <span class="pd-search-icon" aria-hidden="true">${disciplineIcons.search}</span>
        <input id="pd-search" class="pd-search-input" type="search" value="${esc(disciplineSearch)}" placeholder="Search category or specialisation..." autocomplete="off">
      </div>

      ${!isRolePicker ? `<div class="pd-toggle-card">
        <div class="pd-toggle-copy">
          <strong>Show specialisation badge in intro</strong>
          <small>Displayed directly beside your name in feeds, verified credits, and search.</small>
        </div>
        <button class="pd-switch ${disciplineDraftShowBadge ? 'on' : ''}" type="button" role="switch" aria-checked="${disciplineDraftShowBadge}" data-action="toggle-discipline-badge" aria-label="Show specialisation badge in intro">
          <span></span>
        </button>
      </div>` : ''}

      <div class="pd-section-header">
        <span>1. Primary specialisation</span>
        <small>Pick 1</small>
      </div>

      <div class="pd-cat-grid" id="pd-cards-list" role="radiogroup" aria-label="Primary categories">
        ${renderDisciplineCardsMarkup()}
      </div>

      <div class="pd-section-header">
        <span>2. Secondary specialisations</span>
        <small>${esc(cat.title.split('&')[0].trim())}</small>
      </div>
      <div class="pd-chips-wrap" id="pd-secondary-list">
        ${renderSecondarySpecialisationsMarkup()}
      </div>

      ${!isRolePicker ? `<div class="pd-section-header">
        <span>3. Skills</span>
        <small>Hard &amp; Soft</small>
      </div>
      <div class="pd-search-wrap pd-skill-search">
        <span class="pd-search-icon" aria-hidden="true">${disciplineIcons.search}</span>
        <input id="pd-skill-search" class="pd-search-input" type="search" value="${esc(disciplineSkillSearch)}" placeholder="Search hard or soft skills..." autocomplete="off">
      </div>
      <div class="pd-skills-container" id="pd-skills-list">
        ${renderSkillsPickerMarkup()}
      </div>` : ''}
    </div>

    <footer class="pf-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="save-primary-discipline">${isRolePicker ? 'Apply Role' : 'Save Specialisations & Skills'}</button>
    </footer>
  </div>`;
}

function syncEditProfileDraftFields() {
  const form = document.getElementById('profile-form');
  if (!form) return;
  editProfileDraftFields = {
    name: form.querySelector('#ep-name')?.value ?? state.profile.name,
    handle: form.querySelector('#ep-handle')?.value ?? normalizeHandle(state.profile.handle || '@ansh.intent').replace(/^@+/, ''),
    role: form.querySelector('#ep-role')?.value ?? (state.profile.role || 'Designer'),
    bio: form.querySelector('#ep-bio')?.value ?? (state.profile.bio || ''),
    city: form.querySelector('#ep-city')?.value ?? (state.profile.city || 'Greenpoint, Brooklyn • NY'),
    website: form.querySelector('#ep-website')?.value ?? (state.profile.website || 'https://intentstudio.design')
  };
}

function renderEditAffiliationsMarkup(affiliations) {
  return `${affiliations.map(item => `<span class="ep-aff-chip"><span>${esc(item)}</span><button type="button" data-action="remove-affiliation" data-value="${esc(item)}" aria-label="Remove ${esc(item)}">${editProfileIcons.closeSmall}</button></span>`).join('')}<button class="ep-aff-add" type="button" data-action="add-affiliation">${editProfileIcons.plusSmall}<span>Add Affiliation</span></button>`;
}

function renderEditExtraDisciplinesMarkup(disciplines) {
  if (!disciplines.length) return '';
  return `<div class="ep-extra-disciplines-list" id="ep-extra-disciplines-list">${disciplines.map(item => `<span class="ep-disc-chip"><span>${esc(item)}</span><button type="button" data-action="remove-extra-discipline" data-value="${esc(item)}" aria-label="Remove ${esc(item)}">${editProfileIcons.closeSmall}</button></span>`).join('')}</div>`;
}

function editProfilePage() {
  const f = editProfileDraftFields || {};
  const nameVal = f.name !== undefined ? f.name : (state.profile.name || 'Ansh Kapadia');
  const handleBare = (f.handle !== undefined ? f.handle : normalizeHandle(state.profile.handle || '@ansh.intent')).replace(/^@+/, '').toLowerCase();
  const roles = homeFields.filter(item => item !== 'All Spots');
  const currentRole = f.role !== undefined ? f.role : (state.profile.role || 'Designer');
  const roleOptions = roles.some(r => r.toLowerCase() === currentRole.toLowerCase()) ? roles : [currentRole, ...roles];
  const extraDisciplines = editProfileDraftExtraDisciplines !== null
    ? editProfileDraftExtraDisciplines
    : (Array.isArray(state.profile.extraDisciplines) ? state.profile.extraDisciplines : []);
  const bioVal = String(f.bio !== undefined ? f.bio : (state.profile.bio || ''));
  const cityVal = f.city !== undefined ? f.city : (state.profile.city || 'Greenpoint, Brooklyn • NY');
  const websiteVal = f.website !== undefined ? f.website : (state.profile.website || 'https://intentstudio.design');
  const affiliations = editProfileDraftAffiliations !== null
    ? editProfileDraftAffiliations
    : (Array.isArray(state.profile.affiliations) ? state.profile.affiliations : ['Intent Studio']);
  const verifiedOn = editProfileDraftVerified !== null
    ? editProfileDraftVerified
    : (state.profile.showVerifiedBadge !== false);
  const avatarPreview = editProfileDraftAvatar !== null ? editProfileDraftAvatar : (state.profile.avatar || defaultUserAvatar);

  return `<div class="edit-profile-screen">
    <header class="ep-topbar">
      <button class="ep-cancel-btn" type="button" data-action="cancel-edit-profile">${editProfileIcons.chevronLeft}<span>Cancel</span></button>
      <h1>Edit Profile</h1>
      <button class="ep-done-btn" type="submit" form="profile-form">Done</button>
      ${screenLoadingBar('nav')}
    </header>

    <form id="profile-form" class="ep-form">
      <section class="ep-avatar-section">
        <div class="ep-avatar-wrap">
          <div class="ep-avatar-circle" id="ep-avatar-preview">
            ${avatarPreview ? `<img src="${esc(avatarPreview)}" alt="${esc(nameVal)}">` : ownProfileIcons.avatarSilhouette}
          </div>
          <span class="ep-verified-badge" id="ep-verified-badge" aria-label="Verified" ${verifiedOn ? '' : 'hidden'}>${ownProfileIcons.check}</span>
          <label class="ep-camera-btn" for="avatar" aria-label="Change portrait photo">${editProfileIcons.camera}</label>
          <input id="avatar" name="avatar" type="file" accept="image/*" hidden>
        </div>
        <div class="ep-media-links">
          <label class="ep-media-primary" for="avatar">Change Portrait</label>
          <span aria-hidden="true">•</span>
          <button class="ep-media-secondary" type="button" data-action="update-banner-art">Update Banner Art</button>
        </div>
      </section>

      <section class="ep-card">
        <h2 class="ep-card-eyebrow">CORE IDENTITY</h2>

        <div class="ep-field">
          <label for="ep-name">Display Name</label>
          <input id="ep-name" name="name" type="text" value="${esc(nameVal)}" required maxlength="60">
        </div>

        <div class="ep-field">
          <div class="ep-field-row">
            <label for="ep-handle">Truss Handle</label>
            <span class="ep-handle-preview" id="ep-handle-preview">truss.network/@${esc(handleBare)}</span>
          </div>
          <div class="ep-input-icon-wrap has-both">
            <span class="ep-input-prefix" aria-hidden="true">@</span>
            <input id="ep-handle" name="handle" type="text" value="${esc(handleBare)}" required maxlength="32" spellcheck="false" autocomplete="off">
            <span class="ep-handle-lock" aria-label="Verified handle">${editProfileIcons.lock}</span>
          </div>
        </div>

        <div class="ep-field">
          <label for="ep-role-trigger">Primary Discipline Badge</label>
          <input id="ep-role" name="role" type="hidden" value="${esc(currentRole)}">
          <button id="ep-role-trigger" class="ep-role-trigger" type="button" data-action="open-primary-discipline" aria-label="Choose Primary Discipline Badge">
            <span class="ep-role-value">${esc(currentRole)}</span>
            <span class="ep-select-chevron" aria-hidden="true">${editProfileIcons.chevronDown}</span>
          </button>
          ${renderEditExtraDisciplinesMarkup(extraDisciplines)}
          <div class="ep-secondary-action-row">
            <button class="ep-secondary-btn" type="button" data-action="add-extra-discipline">${editProfileIcons.plusSmall}<span>Add Discipline</span></button>
          </div>
          <small class="ep-field-hint">Displayed below your name and username across your profile and discovery.</small>
        </div>

        <div class="ep-field">
          <div class="ep-field-row">
            <label for="ep-bio">Bio</label>
            <span class="ep-bio-count" id="ep-bio-count">${bioVal.length}/150</span>
          </div>
          <textarea id="ep-bio" name="bio" maxlength="150" rows="3">${esc(bioVal)}</textarea>
        </div>
      </section>

      <section class="ep-card">
        <h2 class="ep-card-eyebrow">CONTEXT &amp; TERRITORY</h2>

        <div class="ep-field">
          <label for="ep-city">Primary Base</label>
          <div class="ep-input-icon-wrap has-left">
            <span class="ep-input-icon pin" aria-hidden="true">${cardIcons.pin}</span>
            <input id="ep-city" name="city" type="text" value="${esc(cityVal)}" required maxlength="80">
          </div>
        </div>

        <div class="ep-field">
          <label for="ep-website">Website / Studio Archive</label>
          <div class="ep-input-icon-wrap has-left">
            <span class="ep-input-icon link" aria-hidden="true">${editProfileIcons.link}</span>
            <input id="ep-website" name="website" type="url" value="${esc(websiteVal)}" maxlength="120" placeholder="https://yourstudio.design">
          </div>
        </div>

        <div class="ep-field">
          <label>Associated Spaces &amp; Collective</label>
          <div class="ep-affiliations-row" id="ep-affiliations-row">
            ${renderEditAffiliationsMarkup(affiliations)}
          </div>
        </div>
      </section>

      <section class="ep-card">
        <div class="ep-passport-head">
          <i aria-hidden="true"></i>
          <h2>TRUSS DIGITAL PASSPORT</h2>
        </div>

        <div class="ep-passport-row">
          <div class="ep-passport-copy">
            <strong>Profile Beacon QR</strong>
            <small>Offline scanning for direct spot-sharing.</small>
          </div>
          <button class="ep-qr-preview-btn" type="button" data-action="preview-beacon-qr">${editProfileIcons.qrSmall}<span>Preview</span></button>
        </div>
      </section>

      <div class="ep-danger-zone">
        <button class="ep-deactivate-btn" type="button" data-action="deactivate-profile">${state.settings.publicProfile ? 'Deactivate Public Profile' : 'Reactivate Public Profile'}</button>
      </div>
    </form>
  </div>`;
}

const postFlowIcons = {
  s1Entry: 'assets/post-flow/icons/step1_imgContainer_01.svg',
  s1ArrowRight: 'assets/post-flow/icons/step1_imgContainer1_02.svg',
  s1Folder: 'assets/post-flow/icons/step1_imgContainer2_03.svg',
  s1ChevronDown: 'assets/post-flow/icons/step1_imgContainer3_04.svg',
  s1MultiSelect: 'assets/post-flow/icons/step1_imgContainer4_05.svg',
  s1FilterSliders: 'assets/post-flow/icons/step1_imgContainer5_06.svg',
  s1ChipClose: 'assets/post-flow/icons/step1_imgContainer6_07.svg',
  s1MetaCheck: 'assets/post-flow/icons/step1_imgContainer7_08.svg',
  s1Play: 'assets/post-flow/icons/step1_imgContainer8_09.svg',
  s1Back: 'assets/post-flow/icons/step1_imgBxArrowBack_10.svg',
  s2Aspect: 'assets/post-flow/icons/step2_imgContainer_11.svg',
  s2Prev: 'assets/post-flow/icons/step2_imgContainer1_12.svg',
  s2Next: 'assets/post-flow/icons/step2_imgContainer2_13.svg',
  s2VerifyCheck: 'assets/post-flow/icons/step2_imgContainer3_14.svg',
  s2At: 'assets/post-flow/icons/step2_imgContainer4_15.svg',
  s2ChevronRight: 'assets/post-flow/icons/step2_imgContainer5_16.svg',
  s2EventCal: 'assets/post-flow/icons/step2_imgContainer6_17.svg',
  s2Credential: 'assets/post-flow/icons/step2_imgContainer7_18.svg',
  s2Pin: 'assets/post-flow/icons/step2_imgContainer8_19.svg',
  s2DateCal: 'assets/post-flow/icons/step2_imgContainer9_20.svg',
  s2ShareCheck: 'assets/post-flow/icons/step2_imgContainer10_21.svg',
  s2Back: 'assets/post-flow/icons/step2_imgContainer11_22.svg',
  tmQrScan: 'assets/post-flow/icons/tag_modal_imgContainer_23.svg',
  tmVerifyCheck: 'assets/post-flow/icons/tag_modal_imgContainer1_24.svg',
  tmRemove: 'assets/post-flow/icons/tag_modal_imgContainer2_25.svg',
  tmInviteUser: 'assets/post-flow/icons/tag_modal_imgContainer3_26.svg',
  tmLink: 'assets/post-flow/icons/tag_modal_imgContainer4_27.svg',
  tmSms: 'assets/post-flow/icons/tag_modal_imgContainer5_28.svg',
  tmConfirmArrow: 'assets/post-flow/icons/tag_modal_imgContainer6_29.svg',
  tmClose: 'assets/post-flow/icons/tag_modal_imgContainer7_30.svg',
  tsClose: 'assets/post-flow/icons/tag_search_imgContainer_31.svg',
  tsSearch: 'assets/post-flow/icons/tag_search_imgMargin_32.svg',
  tsClear: 'assets/post-flow/icons/tag_search_imgContainer1_33.svg',
  tsAtOrange: 'assets/post-flow/icons/tag_search_imgContainer2_34.svg',
  tsCheck: 'assets/post-flow/icons/tag_search_imgContainer3_35.svg',
  tsPlusWhite: 'assets/post-flow/icons/tag_search_imgContainer4_36.svg',
  tsInviteUser: 'assets/post-flow/icons/tag_search_imgContainer5_37.svg',
  tsWhatsapp: 'assets/post-flow/icons/tag_search_imgContainer6_38.svg',
  tsPhone: 'assets/post-flow/icons/tag_search_imgContainer7_39.svg',
  tsDoneCheck: 'assets/post-flow/icons/tag_search_imgContainer8_40.svg',
  teSearch: 'assets/post-flow/icons/tag_empty_imgIcon_41.svg',
  teClearCircle: 'assets/post-flow/icons/tag_empty_imgContainer_42.svg',
  tePinOrange: 'assets/post-flow/icons/tag_empty_imgContainer1_43.svg',
  teRadar: 'assets/post-flow/icons/tag_empty_imgSvgVectorCrosshairTargetSilhouette_44.svg',
  teAlertBang: 'assets/post-flow/icons/tag_empty_imgContainer2_45.svg',
  teReset: 'assets/post-flow/icons/tag_empty_imgContainer3_46.svg',
  teShieldOrange: 'assets/post-flow/icons/tag_empty_imgContainer4_47.svg',
  tePlusDark: 'assets/post-flow/icons/tag_empty_imgContainer5_48.svg',
  teClose: 'assets/post-flow/icons/tag_empty_imgContainer6_49.svg',
  edSearch: 'assets/post-flow/icons/event_dir_imgContainer_50.svg',
  edClear: 'assets/post-flow/icons/event_dir_imgContainer1_51.svg',
  edPinOrange: 'assets/post-flow/icons/event_dir_imgContainer2_52.svg',
  edShieldOrange: 'assets/post-flow/icons/event_dir_imgContainer3_53.svg',
  edVerifiedCheck: 'assets/post-flow/icons/event_dir_imgContainer4_54.svg',
  edSelectedCheck: 'assets/post-flow/icons/event_dir_imgContainer5_55.svg',
  edPlus: 'assets/post-flow/icons/event_dir_imgContainer6_56.svg',
  edCompass: 'assets/post-flow/icons/event_dir_imgContainer7_57.svg',
  edDwgUpload: 'assets/post-flow/icons/event_dir_imgContainer8_58.svg',
  edConfirmArrow: 'assets/post-flow/icons/event_dir_imgContainer9_59.svg',
  edBack: 'assets/post-flow/icons/event_dir_imgContainer10_60.svg',
  psPrevMonth: 'assets/post-flow/icons/prod_shift_imgContainer_61.svg',
  psNextMonth: 'assets/post-flow/icons/prod_shift_imgContainer1_62.svg',
  psShiftChecked: 'assets/post-flow/icons/prod_shift_imgContainer2_63.svg',
  psShiftUnchecked: 'assets/post-flow/icons/prod_shift_imgContainer3_64.svg',
  psTelemetryBadge: 'assets/post-flow/icons/prod_shift_imgContainer4_65.svg',
  psApplyArrow: 'assets/post-flow/icons/prod_shift_imgContainer5_66.svg',
  psBack: 'assets/post-flow/icons/prod_shift_imgContainer6_67.svg'
};

const postMediaLibrary = [
  { id: 'm1', label: 'Main Stage Truss', album: 'Stage & Rigging', image: 'assets/post-flow/step1_media_picker_01.jpg', previewImage: 'assets/post-flow/step2_details_preview_13.jpg', badge: 'RAW', kind: 'proof' },
  { id: 'm2', label: 'DiGiCo SD12 FOH', album: 'FOH & Lighting', image: 'assets/post-flow/step1_media_picker_02.jpg', badge: '4K', kind: 'proof' },
  { id: 'm3', label: 'Roof Rigging Grid', album: 'Stage & Rigging', image: 'assets/post-flow/step1_media_picker_03.jpg', badge: 'HDR', kind: 'proof' },
  { id: 'm4', label: 'Stage Sync Check', album: 'Videos', image: 'assets/post-flow/step1_media_picker_04.jpg', duration: '0:42', kind: 'video' },
  { id: 'm5', label: 'Stage Crowd Wide', album: 'Stage & Rigging', image: 'assets/post-flow/step1_media_picker_05.jpg', kind: 'photo' },
  { id: 'm6', label: 'Backstage Load-In', album: 'Stage & Rigging', image: 'assets/post-flow/step1_media_picker_06.jpg', kind: 'photo' },
  { id: 'm7', label: 'Robotic Light Array', album: 'FOH & Lighting', image: 'assets/post-flow/step1_media_picker_07.jpg', kind: 'photo' },
  { id: 'm8', label: 'Line Array Hang', album: 'Videos', image: 'assets/post-flow/step1_media_picker_08.jpg', duration: '1:18', kind: 'video' },
  { id: 'm9', label: 'Power Gen Distro', album: 'Stage & Rigging', image: 'assets/post-flow/step1_media_picker_09.jpg', kind: 'photo' },
  { id: 'm10', label: 'DMX Lighting Desk', album: 'FOH & Lighting', image: 'assets/post-flow/step1_media_picker_10.jpg', kind: 'photo' },
  { id: 'm11', label: 'Pyro Flame Test', album: 'Videos', image: 'assets/post-flow/step1_media_picker_11.jpg', duration: '0:15', kind: 'video' },
  { id: 'm12', label: 'Camera Crane Jib', album: 'FOH & Lighting', image: 'assets/post-flow/step1_media_picker_12.jpg', kind: 'photo' }
];

const tagCrewDirectory = [
  { id: 'tc1', name: 'Kabir Mehta', handle: '@kabir_rigs', role: 'Stage Rigging Lead', badge: 'RIG', badgeTone: 'light', dept: 'Riggers & Stage', skills: ['Stage Rigging Lead'], avatar: 'assets/post-flow/tag_people_modal_15.jpg', suggestedAvatar: 'assets/post-flow/tag_people_empty_21.jpg', suggestedSub: 'Master Electrician • Stage Left', verified: true },
  { id: 'tc2', name: 'Priya Kulkarni', handle: '@priya.k', role: 'Audio System Tech', badge: 'FOH', badgeTone: 'peach', dept: 'Audio / FOH', skills: ['Audio System Tech'], avatar: 'assets/post-flow/tag_people_modal_16.jpg', suggestedAvatar: 'assets/post-flow/tag_people_empty_22.jpg', suggestedSub: 'FOH Lead • Rigging Level II', verified: true },
  { id: 'tc3', name: 'Rahul Sharma', handle: '@rahul_lights', role: 'GrandMA3 Programmer', badge: 'LX', badgeTone: 'light', dept: 'Lighting (GrandMA)', skills: ['GrandMA3 Programmer'], avatar: 'assets/post-flow/tag_people_modal_17.jpg', verified: true },
  { id: 'tc4', name: 'Arjun Mehta', handle: '@arjun.audio', role: 'Lead Audio Engineer', badge: 'FOH', badgeTone: 'peach', dept: 'Audio / FOH', skills: ['Lead Audio Engineer'], avatar: 'assets/post-flow/tag_people_search_18.jpg', verified: true },
  { id: 'tc5', name: 'Arjun Kulkarni', handle: '@arjun_rigs', role: 'High-Access Motor Lead', badge: 'RIG', badgeTone: 'light', dept: 'Riggers & Stage', skills: ['High-Access Motor Lead'], avatar: 'assets/post-flow/tag_people_search_19.jpg', verified: true },
  { id: 'tc6', name: 'Arjun Deshmukh', handle: '@arjun.light', role: 'DMX Master Net', badge: 'LX', badgeTone: 'light', dept: 'Lighting & Visuals', skills: ['DMX Master Net', 'Moving Lights Tech'], avatar: 'assets/post-flow/tag_people_search_20.jpg', verified: true }
];

const eventDirectoryRoster = [
  {
    id: 'evt-malhar',
    name: 'Malhar Festival 2026',
    shortName: 'Malhar 2026',
    venue: 'Jio World Convention Centre, BKC, Mumbai',
    shortVenue: 'Jio World Convention Centre, BKC',
    house: 'DNA Entertainment Networks',
    dateLabel: 'Oct 14–18, 2026',
    fullDate: 'October 14 – 18, 2026',
    tier: 'Tier-1 Public',
    filterTier: 'Festivals & Touring',
    code: '#EVT-8821',
    verified: true,
    crewCountText: '42 Truss crew verified',
    avatars: [
      { text: 'DK', tone: 'sand' },
      { text: 'RS', tone: 'dark' },
      { text: '+40', tone: 'muted' }
    ]
  },
  {
    id: 'evt-sunburn',
    name: 'Sunburn Arena Goa 2026',
    shortName: 'Sunburn 2026',
    venue: 'Vagator Hill, North Goa',
    shortVenue: 'Vagator Hill, Goa',
    house: 'Percept Live',
    dateLabel: 'Dec 28–31, 2026 • Vagator Hill',
    fullDate: 'December 28 – 31, 2026',
    tier: 'Festival / Mega Rig',
    filterTier: 'Festivals & Touring',
    code: '#EVT-9043',
    verified: true,
    crewCountText: '86 Truss crew verified',
    avatars: [
      { text: 'AL', tone: 'sand' },
      { text: 'TR', tone: 'orange' },
      { text: '+84', tone: 'muted' }
    ]
  },
  {
    id: 'evt-lolla',
    name: 'Lollapalooza India 2026',
    shortName: 'Lollapalooza 2026',
    venue: 'Mahalaxmi Racecourse, Mumbai',
    shortVenue: 'Mahalaxmi Racecourse, Mumbai',
    house: 'BookMyShow Live',
    dateLabel: 'Jan 24–25, 2026 • Mahalaxmi Racecourse',
    fullDate: 'January 24 – 25, 2026',
    tier: 'Festival / Multi-Stage',
    filterTier: 'Festivals & Touring',
    code: '#EVT-7612',
    verified: true,
    stageSpec: '4 Stages (Grand / Perry / BUDX / Arena)'
  },
  {
    id: 'evt-filmfare',
    name: 'Filmfare Technical Awards 2026',
    shortName: 'Filmfare 2026',
    venue: 'Dome SVP Stadium, Worli, Mumbai',
    shortVenue: 'Dome SVP Stadium, Worli',
    house: 'Worldwide Media Live',
    dateLabel: 'Nov 12, 2026',
    fullDate: 'November 12, 2026',
    tier: 'Broadcast / Arena',
    filterTier: 'Broadcast & Awards',
    code: '#EVT-6540',
    verified: false,
    detailLine: 'Live Broadcast Feed • 120-Ton Rig'
  }
];

const productionShifts = [
  { id: 'shift-01', shortLabel: 'Shift 01', title: 'Shift 01: Pre-Rig & Motor Hang', time: '08:00 – 18:00 (10 hrs call)', hoursPerDay: 10, rightTag: 'STAGE A', lead: 'Kabir Mehta (#RIG-882)' },
  { id: 'shift-02', shortLabel: 'Shift 02', title: 'Shift 02: Overnight Tuning & Soundcheck', time: '20:00 – 04:00 (8 hrs call)', hoursPerDay: 8, rightTag: 'STAGE B', lead: 'Priya Kulkarni (#FOH-410)' },
  { id: 'shift-03', shortLabel: 'Shift 03', title: 'Show Call / Live Operation', time: '17:00 – 23:30 (6.5 hrs call)', hoursPerDay: 6.5, rightTag: 'MAIN ARENA', lead: 'Rahul Sharma (#LX-209)' },
  { id: 'shift-04', shortLabel: 'Shift 04', title: 'Strike & De-rig', time: '00:00 – 08:00 (8 hrs call)', hoursPerDay: 8, rightTag: 'LOAD OUT', lead: 'Kabir Mehta (#RIG-882)' }
];

const postAlbumOptions = ['Recents', 'Stage & Rigging', 'FOH & Lighting', 'Videos'];

let postFlow = null;
const projectEventTypes = [
  'Wedding', 'Corporate', 'Concert', 'Festival', 'Exhibition', 'Conference',
  'Religious', 'Cultural', 'Sports', 'Private Party', 'Product Launch',
  'Brand Activation', 'Government Event', 'Other'
];
const vendorCategories = [
  'Decor', 'Catering', 'Sound', 'Lighting', 'Stage / Production', 'LED / AV',
  'Photography', 'Videography', 'Entertainment', 'Hospitality', 'Logistics',
  'Transportation', 'Security', 'Printing / Branding', 'Furniture / Rental',
  'Florist', 'Makeup / Styling', 'Other'
];
const postKeywords = ['Idea', 'Moodboard', 'Concept', 'Observation', 'Inspiration'];
const postTopics = ['Event Design', 'Lighting', 'Stage', 'Audio', 'Decor', 'Production', 'Other'];

let lightPostDraft = null;
function resetLightPostDraft() {
  lightPostDraft = {
    keyword: 'Idea',
    title: '',
    body: '',
    topic: '',
    image: ''
  };
}
function getLightPostDraft() {
  if (!lightPostDraft) resetLightPostDraft();
  return lightPostDraft;
}

function formatProjectTimeline(mode, startIso, endIso, fallback = '') {
  const fmt = iso => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return String(iso || '').trim();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${Number(m[3])} ${months[Math.max(0, Math.min(11, Number(m[2]) - 1))]} ${m[1]}`;
  };
  const s = fmt(startIso);
  const e = fmt(endIso);
  if (mode === 'range' && s && e) return `${s} – ${e}`;
  if (s) return s;
  return String(fallback || '').trim();
}

function createDefaultPostFlow() {
  return {
    selectedMediaIds: ['m1', 'm2', 'm3'],
    multiSelect: true,
    album: 'Recents',
    albumMenuOpen: false,
    proofOnly: false,
    carouselIndex: 0,
    aspectRatio: '1:1',
    logStatement: 'Completed 40-tonne modular aluminum trussing in 72h.',
    taggedIds: ['tc1', 'tc2', 'tc3'],
    tagSearch: '',
    tagDept: 'All Crew',
    eventId: 'evt-malhar',
    eventSearch: 'Malhar Festival 2026',
    eventTier: 'All Tiers',
    customEvents: [],
    credential: 'Event Designer & Production Lead',
    venue: 'Jio World Convention Centre, BKC, Mumbai',
    monthIndex: 9, // October (0-indexed)
    year: 2026,
    startDay: 14,
    endDay: 18,
    pickingEnd: false,
    shiftId: 'shift-01',
    geofenceEnabled: true,
    wageLedgerEnabled: true,
    projectDetails: {
      title: '',
      eventType: 'Wedding',
      timelineMode: 'single',
      timelineStart: '2026-03-14',
      timelineEnd: '2026-03-16',
      year: '2026',
      location: state.profile.city || 'Mumbai, India',
      role: state.profile.role || 'Event Designer',
      guests: '',
      clientName: '',
      organizingTeam: '',
      organisationName: '',
      coordinatorName: '',
      theme: '',
      description: '',
      skills: '',
      sponsors: '',
      link: '',
      vendors: [],
      vendorOpen: false,
      vendorDraft: { name: '', category: 'Decor', service: '' }
    }
  };
}
function resetPostFlowState() {
  postFlow = createDefaultPostFlow();
}
function getPostFlow() {
  if (!postFlow) resetPostFlowState();
  return postFlow;
}
const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fullMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatProductionDateRange(pf) {
  const mFull = fullMonths[pf.monthIndex] || 'October';
  if (pf.startDay === pf.endDay) return `${mFull} ${pf.startDay}, ${pf.year}`;
  return `${mFull} ${pf.startDay} – ${pf.endDay}, ${pf.year}`;
}
function formatShortDateRange(pf) {
  const mShort = (shortMonths[pf.monthIndex] || 'Oct').toUpperCase();
  if (pf.startDay === pf.endDay) return `${mShort} ${pf.startDay}`;
  return `${mShort} ${pf.startDay} – ${pf.endDay}`;
}

function createChooserPage() {
  return `<div class="pf-screen pf-chooser">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>Create</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${screenLoadingBar('step', 20)}
    </header>
    <div class="ch-body">
      <div class="ch-intro">
        <span class="ch-eyebrow">New Story</span>
        <h2>What are you sharing today?</h2>
        <p>Add a completed project to your verified portfolio, or share a lighter post for ideas and visual direction.</p>
      </div>
      <div class="ch-cards">
        <button class="ch-card primary" type="button" data-page="create-project">
          <div class="ch-card-head">
            <span class="ch-card-icon" aria-hidden="true">${TRUSS_ICONS.briefcase}</span>
            <div class="ch-card-badge">Portfolio · Real experience</div>
          </div>
          <h3>Add project to portfolio</h3>
          <p>Showcase real-world experience you’ve delivered — start with the essentials and unfold client, team, and vendor details as needed.</p>
          <span class="ch-card-cta">Start with experience details</span>
        </button>
        <button class="ch-card" type="button" data-page="create-post-light">
          <div class="ch-card-head">
            <span class="ch-card-icon" aria-hidden="true">${TRUSS_ICONS.fileText}</span>
            <div class="ch-card-badge muted">Creative post</div>
          </div>
          <h3>Create a post</h3>
          <p>Smaller, quick update (up to 160 chars) for an idea, moodboard, or concept you’re exploring.</p>
          <span class="ch-card-cta">Write a quick post</span>
        </button>
        <button class="ch-card" type="button" data-action="open-create-crew">
          <div class="ch-card-head">
            <span class="ch-card-icon" aria-hidden="true">${TRUSS_ICONS.users}</span>
            <div class="ch-card-badge muted">Crew roster</div>
          </div>
          <h3>Create a new crew</h3>
          <p>Build a crew with a photo, roles, and direct contact links for your production team — no group chat clutter.</p>
          <span class="ch-card-cta">Set up a new crew</span>
        </button>
      </div>
    </div>
  </div>`;
}

function createProjectDetailsPage() {
  const pf = getPostFlow();
  const pd = pf.projectDetails || (pf.projectDetails = createDefaultPostFlow().projectDetails);
  const scopeCount = [pd.clientName, pd.organizingTeam, pd.guests, pd.theme].filter(Boolean).length;
  const creditsCount = (pd.vendors ? pd.vendors.length : 0) + [pd.skills, pd.sponsors, pd.link].filter(Boolean).length;
  return `<div class="pf-screen pf-project-details">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>Project Details</h1>
      <span class="pf-step-pill">1 / 3</span>
      ${screenLoadingBar('step', 33)}
    </header>
    <div class="cp-body">
      <div class="cp-step-note">
        <span>Step 1 of 3 · Real experience</span>
        <p>Start with the core event details. Expand optional sections below only when you want to add client, team, or vendor credits.</p>
      </div>

      <div class="cp-card">
        <div class="cp-field">
          <label for="cp-title">Event / Project title *</label>
          <input id="cp-title" type="text" maxlength="80" value="${esc(pd.title)}" placeholder="e.g. Auto Expo Pavilion — Greater Noida">
        </div>
        <div class="cp-field">
          <label for="cp-event-type">Event type</label>
          <select id="cp-event-type">
            ${projectEventTypes.map(et => `<option value="${esc(et)}" ${pd.eventType === et ? 'selected' : ''}>${esc(et)}</option>`).join('')}
          </select>
        </div>
        <div class="cp-field">
          <div class="tl-head-row">
            <label for="cp-timeline-start">Timeline</label>
            <div class="tl-mode-toggle" role="group" aria-label="Timeline format">
              <button class="tl-mode-btn ${(pd.timelineMode || 'single') === 'single' ? 'active' : ''}" type="button" data-action="cp-set-timeline-mode" data-value="single">Single day</button>
              <button class="tl-mode-btn ${pd.timelineMode === 'range' ? 'active' : ''}" type="button" data-action="cp-set-timeline-mode" data-value="range">Date range</button>
            </div>
          </div>
          ${pd.timelineMode === 'range' ? `<div class="cp-grid-2">
            <div class="cp-field">
              <label for="cp-timeline-start">Start date</label>
              <input id="cp-timeline-start" type="date" value="${esc(pd.timelineStart || '')}">
            </div>
            <div class="cp-field">
              <label for="cp-timeline-end">End date</label>
              <input id="cp-timeline-end" type="date" value="${esc(pd.timelineEnd || '')}">
            </div>
          </div>` : `<input id="cp-timeline-start" type="date" value="${esc(pd.timelineStart || '')}">`}
        </div>
        <div class="cp-grid-2">
          <div class="cp-field">
            <label for="cp-location">Location</label>
            <input id="cp-location" type="text" maxlength="60" value="${esc(pd.location)}" placeholder="City / Venue">
          </div>
          <div class="cp-field">
            <label for="cp-role">Your role</label>
            <input id="cp-role" type="text" maxlength="50" value="${esc(pd.role)}" placeholder="Event Designer">
          </div>
        </div>
        <div class="cp-field">
          <label for="cp-description">Project description *</label>
          <textarea id="cp-description" rows="3" maxlength="500" placeholder="What you planned, designed, or delivered for this event">${esc(pd.description)}</textarea>
        </div>
        <div class="cp-field">
          <label for="cp-skills">Skills used</label>
          <input id="cp-skills" type="text" maxlength="120" value="${esc(pd.skills || '')}" placeholder="Event Design, Lighting, Decor">
        </div>
      </div>

      <div class="cp-card cp-disclosure">
        <button class="cp-disclosure-btn" type="button" data-action="cp-toggle-section" data-id="scope" aria-expanded="${Boolean(projectDetailsExpanded.scope)}">
          <div>
            <strong>Client, organizer &amp; scope</strong>
            <small>${scopeCount ? `${scopeCount} added` : 'Optional · Client (e.g. Toyota), organizer, guests, theme'}</small>
          </div>
          <span>${projectDetailsExpanded.scope ? 'Hide' : editProfileIcons.plusSmall}</span>
        </button>
        ${projectDetailsExpanded.scope ? `<div class="cp-disclosure-body">
          <div class="cp-grid-2">
            <div class="cp-field">
              <label for="cp-client">Client name</label>
              <input id="cp-client" type="text" maxlength="60" value="${esc(pd.clientName || '')}" placeholder="e.g. Toyota">
            </div>
            <div class="cp-field">
              <label for="cp-org-team">Organizer</label>
              <input id="cp-org-team" type="text" maxlength="60" value="${esc(pd.organizingTeam || '')}" placeholder="e.g. Auto Expo Ops">
            </div>
          </div>
          <div class="cp-grid-2">
            <div class="cp-field">
              <label for="cp-guests">Guests / attendees</label>
              <input id="cp-guests" type="text" inputmode="numeric" maxlength="12" value="${esc(pd.guests)}" placeholder="e.g. 800">
            </div>
            <div class="cp-field">
              <label for="cp-theme">Theme</label>
              <input id="cp-theme" type="text" maxlength="60" value="${esc(pd.theme)}" placeholder="e.g. Minimalist Luxury">
            </div>
          </div>
        </div>` : ''}
      </div>

      <div class="cp-card cp-disclosure">
        <button class="cp-disclosure-btn" type="button" data-action="cp-toggle-section" data-id="credits" aria-expanded="${Boolean(projectDetailsExpanded.credits)}">
          <div>
            <strong>Vendor details</strong>
            <small>${pd.vendors && pd.vendors.length ? `${pd.vendors.length} vendor${pd.vendors.length === 1 ? '' : 's'} added` : 'Optional · Vendor name and category they worked on'}</small>
          </div>
          <span>${projectDetailsExpanded.credits ? 'Hide' : editProfileIcons.plusSmall}</span>
        </button>
        ${projectDetailsExpanded.credits ? `<div class="cp-disclosure-body">
          <div class="cp-vendors-head">
            <div>
              <strong>Vendors involved</strong>
              <small>Add vendor name and category they worked on</small>
            </div>
            <button class="cp-add-vendor-btn ${pd.vendorOpen ? 'is-close' : ''}" type="button" data-action="cp-toggle-vendor-form">${pd.vendorOpen ? 'Close' : '+ Add vendor'}</button>
          </div>
          ${pd.vendors.length ? `<div class="cp-vendor-list">
            ${pd.vendors.map(v => `<div class="cp-vendor-item">
              <div>
                <strong>${esc(v.name)}</strong>
                <span>${esc(v.category)}</span>
              </div>
              <button type="button" data-action="cp-remove-vendor" data-id="${esc(v.id)}" aria-label="Remove ${esc(v.name)}">×</button>
            </div>`).join('')}
          </div>` : ''}
          ${pd.vendorOpen ? `<div class="cp-vendor-editor">
            <input id="cp-vendor-name" type="text" value="${esc(pd.vendorDraft.name)}" placeholder="Vendor name (e.g. Soundcraft Pro)">
            <select id="cp-vendor-cat">
              ${vendorCategories.map(vc => `<option value="${esc(vc)}" ${pd.vendorDraft.category === vc ? 'selected' : ''}>${esc(vc)}</option>`).join('')}
            </select>
            <button class="cp-save-vendor-btn" type="button" data-action="cp-add-vendor">Add vendor</button>
          </div>` : ''}
          <div class="cp-field">
            <label for="cp-link">External link</label>
            <input id="cp-link" type="url" maxlength="140" value="${esc(pd.link)}" placeholder="https://">
          </div>
        </div>` : ''}
      </div>
    </div>
    <footer class="pf-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="pf-project-to-media">Next: Add Media</button>
    </footer>
  </div>`;
}

function createLightPostPage() {
  const lp = getLightPostDraft();
  const remaining = 160 - (lp.body || '').length;
  const canPublish = Boolean((lp.body || '').trim());
  return `<div class="pf-screen pf-light-post">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>New Post</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${screenLoadingBar('step', 80)}
    </header>
    <div class="lp-body">
      <div class="cp-step-note">
        <span>Creative post · Up to 160 characters</span>
        <p>Share an idea, moodboard, or visual thought — lighter than a completed portfolio project.</p>
      </div>
      <div class="cp-card">
        <div class="cp-field">
          <label>Tag this post</label>
          <div class="lp-keyword-row">
            ${postKeywords.map(kw => `<button class="lp-chip ${lp.keyword === kw ? 'active' : ''}" type="button" data-action="lp-pick-keyword" data-value="${esc(kw)}">${esc(kw)}</button>`).join('')}
          </div>
        </div>
        <div class="cp-field">
          <div class="lp-label-row">
            <label for="lp-body">Your thought / concept *</label>
            <span id="lp-char-count" class="${remaining < 20 ? 'warn' : ''}">${(lp.body || '').length} / 160</span>
          </div>
          <textarea id="lp-body" rows="3" maxlength="160" placeholder="Share a quick idea, moodboard note, or creative spark">${esc(lp.body)}</textarea>
        </div>
        <div class="cp-field">
          <label for="lp-title">Short title (optional)</label>
          <input id="lp-title" type="text" maxlength="50" value="${esc(lp.title)}" placeholder="e.g. Warm Tungsten Courtyard Look">
        </div>
        <div class="cp-field">
          <label>Topic (optional)</label>
          <div class="lp-keyword-row">
            ${postTopics.map(tp => `<button class="lp-chip subtle ${lp.topic === tp ? 'active' : ''}" type="button" data-action="lp-pick-topic" data-value="${esc(tp)}">${esc(tp)}</button>`).join('')}
          </div>
        </div>
        <div class="cp-field">
          <label>Visual references (up to 4 photos)</label>
          ${(() => {
            const imgs = Array.isArray(lp.images) && lp.images.length ? lp.images : (lp.image ? [lp.image] : []);
            const samplePlaceholders = ['assets/post-design-studio.jpg', 'assets/post-sound-stage.jpg', 'assets/post-gallery-night.jpg'];
            return `<div class="lp-multi-media-grid">
              ${imgs.map((src, i) => `<div class="lp-media-thumb">
                <img src="${esc(src)}" alt="Post reference ${i + 1}">
                <button class="lp-media-remove" type="button" data-action="lp-remove-image" data-index="${i}" aria-label="Remove photo ${i + 1}">×</button>
              </div>`).join('')}
              ${imgs.length < 4 ? `<label class="lp-upload-tile" for="lp-image-input">
                <input id="lp-image-input" type="file" accept="image/*" multiple hidden>
                <span>+ Add photo</span>
              </label>` : ''}
              ${imgs.length === 0 ? samplePlaceholders.map((src, i) => `<button class="lp-sample-tile" type="button" data-action="lp-add-sample-image" data-src="${esc(src)}" aria-label="Use sample visual ${i + 1}">
                <img src="${esc(src)}" alt="">
                <span>+ Sample ${i + 1}</span>
              </button>`).join('') : ''}
            </div>`;
          })()}
        </div>
      </div>
    </div>
    <footer class="pf-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="submit-light-post" ${canPublish ? '' : 'disabled'}>Publish Post</button>
    </footer>
  </div>`;
}

function editEntryPage() {
  if (!editEntryDraft) return '<div class="empty">Nothing selected to edit.</div>';
  const d = editEntryDraft;
  const isPost = d.kind === 'post';
  return `<div class="pf-screen pf-edit-entry">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Cancel editing">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>${isPost ? 'Edit Post' : 'Edit Project'}</h1>
      <button class="ee-del-head-btn" type="button" data-action="more-delete-entry" data-id="${esc(d.id)}">Delete</button>
    </header>
    <div class="cp-body">
      ${isPost ? `
        <div class="cp-card">
          <div class="cp-field">
            <label>Tag this post</label>
            <div class="lp-keyword-row">
              ${postKeywords.map(kw => `<button class="lp-chip ${d.keyword === kw ? 'active' : ''}" type="button" data-action="ee-pick-keyword" data-value="${esc(kw)}">${esc(kw)}</button>`).join('')}
            </div>
          </div>
          <div class="cp-field">
            <label for="ee-title">Short title</label>
            <input id="ee-title" type="text" maxlength="60" value="${esc(d.title)}" placeholder="Post title">
          </div>
          <div class="cp-field">
            <div class="lp-label-row">
              <label for="ee-body">Thought / concept</label>
              <span id="ee-char-count">${(d.body || '').length} / 160</span>
            </div>
            <textarea id="ee-body" rows="3" maxlength="160">${esc(d.body)}</textarea>
          </div>
          <div class="cp-field">
            <label>Topic</label>
            <div class="lp-keyword-row">
              ${postTopics.map(tp => `<button class="lp-chip subtle ${d.topic === tp ? 'active' : ''}" type="button" data-action="ee-pick-topic" data-value="${esc(tp)}">${esc(tp)}</button>`).join('')}
            </div>
          </div>
        </div>
      ` : `
        <div class="cp-card">
          <div class="cp-field">
            <label>Project photos</label>
            <div class="ee-photos-grid">
              ${(d.photos || []).map((src, idx) => `<div class="ee-photo-thumb">
                <img src="${esc(src)}" alt="Project photo ${idx + 1}">
                <button class="ee-photo-remove" type="button" data-action="ee-remove-photo" data-id="${idx}" aria-label="Remove photo">×</button>
              </div>`).join('')}
              <label class="ee-photo-add" for="ee-photo-input">
                ${editProfileIcons.plusSmall}
                <span>Add photo</span>
              </label>
              <input id="ee-photo-input" type="file" accept="image/*" multiple hidden>
            </div>
          </div>
          <div class="cp-field">
            <label for="ee-title">Event / Project title *</label>
            <input id="ee-title" type="text" maxlength="80" value="${esc(d.title)}">
          </div>
          <div class="cp-field">
            <label for="ee-event-type">Event type</label>
            <select id="ee-event-type">
              ${projectEventTypes.map(et => `<option value="${esc(et)}" ${d.eventType === et ? 'selected' : ''}>${esc(et)}</option>`).join('')}
            </select>
          </div>
          <div class="cp-field">
            <div class="tl-head-row">
              <label for="ee-timeline-start">Timeline</label>
              <div class="tl-mode-toggle" role="group" aria-label="Timeline format">
                <button class="tl-mode-btn ${(d.timelineMode || 'single') === 'single' ? 'active' : ''}" type="button" data-action="ee-set-timeline-mode" data-value="single">Single day</button>
                <button class="tl-mode-btn ${d.timelineMode === 'range' ? 'active' : ''}" type="button" data-action="ee-set-timeline-mode" data-value="range">Date range</button>
              </div>
            </div>
            ${d.timelineMode === 'range' ? `<div class="cp-grid-2">
              <div class="cp-field">
                <label for="ee-timeline-start">Start date</label>
                <input id="ee-timeline-start" type="date" value="${esc(d.timelineStart || '')}">
              </div>
              <div class="cp-field">
                <label for="ee-timeline-end">End date</label>
                <input id="ee-timeline-end" type="date" value="${esc(d.timelineEnd || '')}">
              </div>
            </div>` : `<input id="ee-timeline-start" type="date" value="${esc(d.timelineStart || '')}">`}
          </div>
          <div class="cp-grid-2">
            <div class="cp-field">
              <label for="ee-location">Location</label>
              <input id="ee-location" type="text" maxlength="60" value="${esc(d.location)}">
            </div>
            <div class="cp-field">
              <label for="ee-role">Your role</label>
              <input id="ee-role" type="text" maxlength="50" value="${esc(d.role)}">
            </div>
          </div>
          <div class="cp-field">
            <label for="ee-body">Project description *</label>
            <textarea id="ee-body" rows="4" maxlength="500">${esc(d.body)}</textarea>
          </div>
          <div class="cp-field">
            <label for="ee-skills">Skills used</label>
            <input id="ee-skills" type="text" maxlength="120" value="${esc(d.skills || '')}" placeholder="Event Design, Lighting, Decor">
          </div>
        </div>
        <div class="cp-card">
          <div class="cp-grid-2">
            <div class="cp-field">
              <label for="ee-client">Client name</label>
              <input id="ee-client" type="text" maxlength="60" value="${esc(d.clientName)}">
            </div>
            <div class="cp-field">
              <label for="ee-org-team">Organizer</label>
              <input id="ee-org-team" type="text" maxlength="60" value="${esc(d.organizingTeam)}">
            </div>
          </div>
          <div class="cp-grid-2">
            <div class="cp-field">
              <label for="ee-guests">Guests / attendees</label>
              <input id="ee-guests" type="text" maxlength="12" value="${esc(d.guests)}">
            </div>
            <div class="cp-field">
              <label for="ee-theme">Theme</label>
              <input id="ee-theme" type="text" maxlength="60" value="${esc(d.theme)}">
            </div>
          </div>
          <div class="cp-vendors-head" style="margin-top:8px;">
            <div>
              <strong>Vendor details</strong>
              <small>Name of vendor &amp; category worked on</small>
            </div>
            <button class="cp-add-vendor-btn ${d.vendorOpen ? 'is-close' : ''}" type="button" data-action="ee-toggle-vendor-form">${d.vendorOpen ? 'Close' : '+ Add vendor'}</button>
          </div>
          ${(d.vendors && d.vendors.length) ? `<div class="cp-vendor-list">
            ${d.vendors.map(v => `<div class="cp-vendor-item">
              <div>
                <strong>${esc(v.name)}</strong>
                <span>${esc(v.category)}</span>
              </div>
              <button type="button" data-action="ee-remove-vendor" data-id="${esc(v.id)}" aria-label="Remove ${esc(v.name)}">×</button>
            </div>`).join('')}
          </div>` : ''}
          ${d.vendorOpen ? `<div class="cp-vendor-editor">
            <input id="ee-vendor-name" type="text" value="${esc((d.vendorDraft && d.vendorDraft.name) || '')}" placeholder="Vendor name (e.g. Soundcraft Pro)">
            <select id="ee-vendor-cat">
              ${vendorCategories.map(vc => `<option value="${esc(vc)}" ${(d.vendorDraft && d.vendorDraft.category === vc) ? 'selected' : ''}>${esc(vc)}</option>`).join('')}
            </select>
            <button class="cp-save-vendor-btn" type="button" data-action="ee-add-vendor">Add vendor</button>
          </div>` : ''}
          <div class="cp-field" style="margin-top:8px;">
            <label for="ee-link">External link</label>
            <input id="ee-link" type="url" maxlength="140" value="${esc(d.link)}">
          </div>
        </div>
      `}
    </div>
    <footer class="pf-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="save-edit-entry">Save Changes</button>
    </footer>
  </div>`;
}

function createHubPage() {
  const pf = getPostFlow();
  const visibleItems = postMediaLibrary.filter(item => {
    if (pf.album !== 'Recents' && item.album !== pf.album) return false;
    if (pf.proofOnly && !item.badge) return false;
    return true;
  });
  const selectedItems = pf.selectedMediaIds
    .map(id => postMediaLibrary.find(item => item.id === id))
    .filter(Boolean);

  return `<div class="pf-screen pf-step1">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>Media Pick</h1>
      <span class="pf-step-pill">2 / 3</span>
      ${screenLoadingBar('step', 66)}
    </header>

    <section class="pf-s1-controls pf-s1-controls-simple">
      <div class="pf-s1-album-wrap ${pf.albumMenuOpen ? 'open' : ''}">
        <button class="pf-s1-album-btn pf-s1-album-native ${pf.albumMenuOpen ? 'open' : ''}" type="button" data-action="pf-toggle-album-menu" aria-haspopup="listbox" aria-expanded="${Boolean(pf.albumMenuOpen)}">
          <span>${esc(pf.album)}</span>
          <span class="pf-s1-album-chevron" aria-hidden="true">${editProfileIcons.chevronDown}</span>
        </button>
        ${pf.albumMenuOpen ? `<div class="pf-s1-album-menu" role="listbox" aria-label="Select media album">
          ${postAlbumOptions.map(opt => {
            const count = opt === 'Recents'
              ? postMediaLibrary.length
              : postMediaLibrary.filter(item => item.album === opt).length;
            const active = pf.album === opt;
            return `<button class="pf-s1-album-opt ${active ? 'active' : ''}" type="button" role="option" aria-selected="${active}" data-action="pf-select-album" data-value="${esc(opt)}">
              <span class="pf-s1-album-opt-label">${esc(opt)}</span>
              <span class="pf-s1-album-opt-meta">
                <span class="pf-s1-album-opt-count">${count}</span>
                ${active ? TRUSS_ICONS.check : ''}
              </span>
            </button>`;
          }).join('')}
        </div>` : ''}
      </div>
      <span class="pf-s1-gallery-count">${visibleItems.length} ${visibleItems.length === 1 ? 'item' : 'items'}</span>
    </section>

    <section class="pf-s1-order-ribbon">
      <div class="pf-s1-order-head">
        <span>Selected media order</span>
        <button type="button" data-action="pf-clear-media">Clear all</button>
      </div>
      <div class="pf-s1-order-track">
        ${selectedItems.length
          ? selectedItems.map((item, idx) => `<span class="pf-s1-order-pill">
              <b>${idx + 1}</b>
              <span>${esc(item.label)}</span>
              <button type="button" data-action="pf-remove-media" data-id="${esc(item.id)}" aria-label="Remove ${esc(item.label)}">
                <img src="${postFlowIcons.s1ChipClose}" alt="" width="8" height="8">
              </button>
            </span>`).join('')
          : '<span class="pf-s1-order-empty">Tap photos below to add stage &amp; operational proof</span>'}
      </div>
    </section>

    <section class="pf-s1-grid" aria-label="Media gallery">
      ${visibleItems.map(item => {
        const orderIdx = pf.selectedMediaIds.indexOf(item.id);
        const isSelected = orderIdx !== -1;
        return `<button class="pf-s1-tile ${isSelected ? 'selected' : ''}" type="button" data-action="pf-toggle-media" data-id="${esc(item.id)}" aria-pressed="${isSelected}" aria-label="${esc(item.label)}">
          <img class="pf-s1-tile-img" src="${esc(item.image)}" alt="${esc(item.label)}">
          ${isSelected ? '<span class="pf-s1-tile-scrim" aria-hidden="true"></span>' : ''}
          ${isSelected
            ? `<span class="pf-s1-num-badge">${orderIdx + 1}</span>`
            : '<span class="pf-s1-ring-badge" aria-hidden="true"><i></i></span>'}
          ${item.badge
            ? `<span class="pf-s1-meta-chip"><img src="${postFlowIcons.s1MetaCheck}" alt="" width="10" height="10"><span>${esc(item.badge)}</span></span>`
            : item.duration
              ? `<span class="pf-s1-meta-chip"><img src="${postFlowIcons.s1Play}" alt="" width="6" height="7"><span>${esc(item.duration)}</span></span>`
              : ''}
        </button>`;
      }).join('')}
    </section>

    <footer class="pf-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="pf-next-step2" ${selectedItems.length ? '' : 'disabled'}>Next${selectedItems.length ? ` (${selectedItems.length} selected)` : ''}</button>
    </footer>
  </div>`;
}

function createDetailsPage() {
  const pf = getPostFlow();
  const selectedMedia = pf.selectedMediaIds
    .map(id => postMediaLibrary.find(item => item.id === id))
    .filter(Boolean);
  const slides = selectedMedia.length
    ? selectedMedia.map((item, idx) => (idx === 0 && item.previewImage ? item.previewImage : item.image))
    : ['assets/post-flow/step2_details_preview_13.jpg'];
  const activeIdx = Math.max(0, Math.min(pf.carouselIndex, slides.length - 1));
  pf.carouselIndex = activeIdx;

  const allEvents = [...eventDirectoryRoster, ...pf.customEvents];
  const currentEvent = allEvents.find(e => e.id === pf.eventId) || eventDirectoryRoster[0];
  const currentShift = productionShifts.find(s => s.id === pf.shiftId) || productionShifts[0];
  const taggedMembers = pf.taggedIds
    .map(id => tagCrewDirectory.find(m => m.id === id))
    .filter(Boolean);
  const attestationPreview = taggedMembers.length
    ? (() => {
        const displayHandles = pf.taggedIds.length === 3 && pf.taggedIds[0] === 'tc1' && pf.taggedIds[1] === 'tc2' && pf.taggedIds[2] === 'tc3'
          ? ['@rahul', '@priya.k']
          : taggedMembers.slice(0, 2).map(m => normalizeHandle(m.handle));
        const extra = pf.taggedIds.length === 3 && pf.taggedIds[0] === 'tc1' && pf.taggedIds[1] === 'tc2' && pf.taggedIds[2] === 'tc3'
          ? 2
          : Math.max(0, taggedMembers.length - 2);
        return `${displayHandles.map(h => `<span class="pf-s2-handle-chip">${esc(h)}</span>`).join('')}${extra > 0 ? `<span class="pf-s2-extra-chip">+${extra}</span>` : ''}`;
      })()
    : '<span class="pf-s2-placeholder-chip">Tag verified crew</span>';

  const avatarSrc = state.profile.avatar || defaultUserAvatar;

  return `<div class="pf-screen pf-step2">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>New Entry</h1>
      <span class="pf-step-pill">3 / 3</span>
      ${screenLoadingBar('step', 95)}
    </header>

    <section class="pf-s2-carousel ${pf.aspectRatio === '4:5' ? 'ratio-45' : ''}">
      <img class="pf-s2-slide-img" src="${esc(slides[activeIdx])}" alt="Selected project media ${activeIdx + 1}">
      <span class="pf-s2-auth-badge"><i></i><span>Verified metadata</span></span>
      <button class="pf-s2-aspect-btn" type="button" data-action="pf-toggle-aspect" aria-label="Toggle aspect ratio">
        <img src="${postFlowIcons.s2Aspect}" alt="" width="12" height="10">
        <span>${esc(pf.aspectRatio)}</span>
      </button>
      ${slides.length > 1 ? `
        <button class="pf-s2-nav-btn prev" type="button" data-action="pf-slide-prev" aria-label="Previous photo">
          <img src="${postFlowIcons.s2Prev}" alt="" width="6" height="10">
        </button>
        <button class="pf-s2-nav-btn next" type="button" data-action="pf-slide-next" aria-label="Next photo">
          <img src="${postFlowIcons.s2Next}" alt="" width="6" height="10">
        </button>
      ` : ''}
      <div class="pf-s2-dots" aria-hidden="true">
        ${slides.map((_, i) => `<span class="${i === activeIdx ? 'active' : ''}"></span>`).join('')}
      </div>
    </section>

    <section class="pf-s2-body">
      <div class="pf-s2-card">
        <div class="pf-s2-caption-row">
          <div class="pf-s2-avatar-wrap">
            <img src="${esc(avatarSrc)}" alt="${esc(state.profile.name)}">
            <span class="pf-s2-avatar-check" aria-hidden="true">
              <img src="${postFlowIcons.s2VerifyCheck}" alt="" width="7" height="5">
            </span>
          </div>
          <div class="pf-s2-caption-main">
            <div class="pf-s2-caption-head">
              <label for="pf-log-statement">Project summary ${String(pf.logStatement || '').trim() ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}</label>
              <span id="pf-log-count">${pf.logStatement.length} / 60</span>
            </div>
            <textarea id="pf-log-statement" class="pf-s2-textarea" maxlength="60" rows="2" placeholder="Describe what you built, designed, or delivered...">${esc(pf.logStatement)}</textarea>
          </div>
        </div>

        <div class="pf-s2-divider"></div>

        <button class="pf-s2-row" type="button" data-action="pf-open-tag-people">
          <span class="pf-s2-row-icon" aria-hidden="true"><img src="${postFlowIcons.s2At}" alt="" width="15" height="15"></span>
          <span class="pf-s2-row-copy">
            <span class="pf-s2-row-label">Add people</span>
            <span class="pf-s2-chips-row">${attestationPreview}</span>
          </span>
          ${pf.taggedIds.length ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}
          <span class="pf-s2-row-chevron" aria-hidden="true"><img src="${postFlowIcons.s2ChevronRight}" alt="" width="6" height="10"></span>
        </button>

        <div class="pf-s2-divider"></div>

        <button class="pf-s2-row" type="button" data-action="pf-open-event-dir">
          <span class="pf-s2-row-icon" aria-hidden="true"><img src="${postFlowIcons.s2EventCal}" alt="" width="14" height="15"></span>
          <span class="pf-s2-row-copy">
            <span class="pf-s2-row-label">Event name</span>
            <span class="pf-s2-event-val">${esc(currentEvent.name)}</span>
          </span>
          ${currentEvent.name ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}
          <span class="pf-s2-row-chevron" aria-hidden="true"><img src="${postFlowIcons.s2ChevronRight}" alt="" width="6" height="10"></span>
        </button>

        <div class="pf-s2-divider"></div>

        <button class="pf-s2-row pf-s2-role-row" type="button" data-action="pf-open-credential">
          <span class="pf-s2-row-icon" aria-hidden="true"><img src="${postFlowIcons.s2Credential}" alt="" width="16" height="14"></span>
          <span class="pf-s2-row-copy">
            <span class="pf-s2-row-label">Your role</span>
            <span class="pf-s2-role-val-wrap">
              <span class="pf-s2-cred-val">${esc(pf.credential)}</span>
              <span class="pf-s2-role-sub">Tap to pick specialisation</span>
            </span>
          </span>
          ${pf.credential ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}
          <span class="pf-s2-row-chevron" aria-hidden="true"><img src="${postFlowIcons.s2ChevronRight}" alt="" width="6" height="10"></span>
        </button>

        <div class="pf-s2-divider"></div>

        <button class="pf-s2-row" type="button" data-action="pf-open-event-dir">
          <span class="pf-s2-row-icon" aria-hidden="true"><img src="${postFlowIcons.s2Pin}" alt="" width="12" height="15"></span>
          <span class="pf-s2-row-copy">
            <span class="pf-s2-row-label">Location</span>
            <span class="pf-s2-venue-val">${esc(pf.venue)}</span>
          </span>
          ${pf.venue ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}
          <span class="pf-s2-row-chevron" aria-hidden="true"><img src="${postFlowIcons.s2ChevronRight}" alt="" width="6" height="10"></span>
        </button>

        <div class="pf-s2-divider"></div>

        <button class="pf-s2-row" type="button" data-action="pf-open-prod-shift">
          <span class="pf-s2-row-icon" aria-hidden="true"><img src="${postFlowIcons.s2DateCal}" alt="" width="14" height="15"></span>
          <span class="pf-s2-row-copy">
            <span class="pf-s2-row-label">Event dates</span>
            <span class="pf-s2-date-val">${esc(formatProductionDateRange(pf))}</span>
          </span>
          <span class="pf-s2-shift-right">
            ${pf.startDay ? '<span class="pf-field-done" aria-label="Completed">✓</span>' : ''}
            <em>${esc(currentShift.shortLabel)}</em>
            <img src="${postFlowIcons.s2ChevronRight}" alt="" width="6" height="10">
          </span>
        </button>
      </div>
    </section>

    <div class="pf-sticky-footer pf-s2-sticky-footer">
      <button class="pf-s2-share-btn" type="button" data-action="pf-share-project">
        <img src="${postFlowIcons.s2ShareCheck}" alt="" width="18" height="10">
        <span>Share project</span>
      </button>
    </div>
  </div>`;
}

function renderTagPeopleBodyMarkup(pf) {
  const term = String(pf.tagSearch || '').trim();
  const cleanTerm = term.toLowerCase();
  const dept = pf.tagDept || 'All Crew';
  const taggedSet = new Set(pf.taggedIds);

  if (!cleanTerm) {
    const taggedList = pf.taggedIds
      .map(id => tagCrewDirectory.find(m => m.id === id))
      .filter(Boolean)
      .filter(m => dept === 'All Crew' || m.dept.toLowerCase().includes(dept.split(' ')[0].toLowerCase()));

    return `<section class="pf-tp-ledger">
      <div class="pf-tp-ledger-head">
        <div class="pf-tp-ledger-title">
          <i aria-hidden="true"></i>
          <h2>TAGGED CREW (${pf.taggedIds.length} OF 10)</h2>
        </div>
        <button class="pf-tp-clear-all" type="button" data-action="pf-clear-tags">CLEAR ALL</button>
      </div>
      <div class="pf-tp-tagged-list">
        ${taggedList.length
          ? taggedList.map(m => `<div class="pf-tp-tagged-card">
              <div class="pf-tp-tagged-left">
                <div class="pf-tp-avatar-40">
                  <img src="${esc(m.avatar)}" alt="${esc(m.name)}">
                  <span class="pf-tp-status-dot" aria-hidden="true"></span>
                </div>
                <div class="pf-tp-tagged-copy">
                  <div class="pf-tp-name-line">
                    <strong>${esc(m.name)}</strong>
                    <span>${esc(normalizeHandle(m.handle))}</span>
                    <em class="pf-tp-check-14" aria-label="Verified"><img src="${postFlowIcons.tmVerifyCheck}" alt="" width="7" height="5"></em>
                  </div>
                  <span class="pf-tp-role-chip">${esc(m.role)}</span>
                </div>
              </div>
              <button class="pf-tp-remove-btn" type="button" data-action="pf-remove-tag" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.name)}">
                <img src="${postFlowIcons.tmRemove}" alt="" width="11" height="11">
              </button>
            </div>`).join('')
          : '<div class="pf-tp-none">No crew tagged yet. Search above by name, @trussid, or skill to add crew.</div>'}
      </div>

      <div class="pf-tp-invite-card">
        <div class="pf-tp-invite-top">
          <span class="pf-tp-invite-icon" aria-hidden="true"><img src="${postFlowIcons.tmInviteUser}" alt="" width="18" height="13"></span>
          <div class="pf-tp-invite-copy">
            <h3>Can't find someone on site?</h3>
            <p>Invite via phone number or generate an instant Truss Guest Attestation Link for casual or daily-wage crew.</p>
          </div>
        </div>
        <div class="pf-tp-invite-actions">
          <button class="pf-tp-gen-link" type="button" data-action="pf-generate-invite">
            <img src="${postFlowIcons.tmLink}" alt="" width="13" height="7">
            <span>Generate Invite Link</span>
          </button>
          <button class="pf-tp-sms-circle" type="button" data-action="pf-invite-sms" aria-label="Invite via SMS">
            <img src="${postFlowIcons.tmSms}" alt="" width="15" height="15">
          </button>
        </div>
      </div>
    </section>

    <div class="pf-sticky-footer">
      <button class="pf-orange-cta" type="button" data-action="pf-confirm-tags">
        <span>Confirm Tagged Crew</span>
        <img src="${postFlowIcons.tmConfirmArrow}" alt="" width="13" height="13">
      </button>
    </div>`;
  }

  const stripped = cleanTerm.replace(/^@+/, '');
  const matches = tagCrewDirectory.filter(m => {
    const matchesText = m.name.toLowerCase().includes(stripped)
      || m.handle.toLowerCase().includes(stripped)
      || m.role.toLowerCase().includes(stripped)
      || m.badge.toLowerCase().includes(stripped)
      || (m.skills || []).some(s => s.toLowerCase().includes(stripped));
    if (!matchesText) return false;
    if (dept === 'All Crew') return true;
    const key = dept.split(' ')[0].toLowerCase();
    return m.dept.toLowerCase().includes(key) || m.role.toLowerCase().includes(key);
  });

  if (matches.length) {
    return `<div class="pf-ts-status-bar">
      <img src="${postFlowIcons.tsAtOrange}" alt="" width="13" height="13">
      <p><strong>${matches.length} result${matches.length === 1 ? '' : 's'}</strong> for ‘${esc(term)}’ in Jio World Convention Centre grid</p>
    </div>

    <div class="pf-ts-results">
      ${matches.map(m => {
        const isAdded = taggedSet.has(m.id);
        return `<div class="pf-ts-card">
          <div class="pf-ts-card-top">
            <div class="pf-ts-card-left">
              <div class="pf-ts-avatar-48">
                <img src="${esc(m.avatar)}" alt="${esc(m.name)}">
                <span class="pf-ts-check-16" aria-hidden="true"><img src="${postFlowIcons.tsCheck}" alt="" width="7" height="5"></span>
              </div>
              <div class="pf-ts-meta">
                <div class="pf-ts-name-row">
                  <h3>${esc(m.name)}</h3>
                  <span class="pf-ts-dept-badge ${m.badgeTone === 'peach' ? 'peach' : ''}">${esc(m.badge)}</span>
                </div>
                <p>${esc(normalizeHandle(m.handle))}</p>
              </div>
            </div>
            <button class="pf-ts-add-btn ${isAdded ? 'added' : ''}" type="button" data-action="pf-toggle-tag-result" data-id="${esc(m.id)}">
              ${isAdded
                ? `<img src="${postFlowIcons.tsCheck}" alt="" width="9" height="7"><span>Added</span>`
                : `<img src="${postFlowIcons.tsPlusWhite}" alt="" width="9" height="9"><span>Add</span>`}
            </button>
          </div>
          <div class="pf-ts-skills">
            ${(m.skills || [m.role]).map(skill => `<span>${esc(skill)}</span>`).join('')}
          </div>
        </div>`;
      }).join('')}

      <div class="pf-ts-missing-card">
        <div class="pf-ts-missing-top">
          <span class="pf-ts-missing-icon" aria-hidden="true"><img src="${postFlowIcons.tsInviteUser}" alt="" width="20" height="15"></span>
          <div class="pf-ts-missing-copy">
            <h4>Can’t find who you’re looking for?</h4>
            <p>Quick-invite guest operators or freelance stagehands directly to this run sheet.</p>
          </div>
        </div>
        <div class="pf-ts-missing-btns">
          <button type="button" data-action="pf-invite-whatsapp">
            <img src="${postFlowIcons.tsWhatsapp}" alt="" width="15" height="15">
            <span>WhatsApp Invite</span>
          </button>
          <button type="button" data-action="pf-invite-sms">
            <img src="${postFlowIcons.tsPhone}" alt="" width="11" height="16">
            <span>SMS / Direct</span>
          </button>
        </div>
      </div>
    </div>

    <div class="pf-ts-bottom-bar">
      <div class="pf-ts-bottom-left">
        <span>TAGGED CREW</span>
        <div class="pf-ts-selected-line">
          <strong>${pf.taggedIds.length} Selected</strong>
          <i aria-hidden="true"></i>
        </div>
      </div>
      <button class="pf-ts-done-btn" type="button" data-action="pf-confirm-tags">
        <img src="${postFlowIcons.tsDoneCheck}" alt="" width="15" height="15">
        <span>Done Tagging</span>
      </button>
    </div>`;
  }

  const suggested = [tagCrewDirectory[0], tagCrewDirectory[1]];
  return `<div class="pf-te-wrap">
    <div class="pf-te-scope-bar">
      <div class="pf-te-scope-left">
        <img src="${postFlowIcons.tePinOrange}" alt="" width="9" height="12">
        <span>ZONE SCOPE: JIO WORLD CENTRE • BAY 4 GRID</span>
      </div>
      <span class="pf-te-scope-count">0<br>Results</span>
    </div>

    <div class="pf-te-empty-card">
      <div class="pf-te-radar">
        <span class="pf-te-radar-ring" aria-hidden="true"></span>
        <span class="pf-te-radar-bg" aria-hidden="true"></span>
        <img class="pf-te-radar-svg" src="${postFlowIcons.teRadar}" alt="" width="64" height="64">
        <span class="pf-te-alert-badge" aria-hidden="true">
          <img src="${postFlowIcons.teAlertBang}" alt="" width="3" height="12">
        </span>
      </div>
      <h3>No Crew Found for <span>‘${esc(term)}’</span></h3>
      <p>We couldn't find any registered stage crew or verified Truss ID matching this callsign within the Jio World Centre grid or the global registry.</p>
      <button class="pf-te-reset-btn" type="button" data-action="pf-clear-tag-search">
        <img src="${postFlowIcons.teReset}" alt="" width="14" height="16">
        <span>Clear Search &amp; View All Crew</span>
      </button>
    </div>

    <div class="pf-te-suggested">
      <div class="pf-te-suggested-head">
        <div>
          <img src="${postFlowIcons.teShieldOrange}" alt="" width="12" height="15">
          <h4>Suggested On-Site Crew</h4>
        </div>
        <span>Nearby Bay 4</span>
      </div>
      <div class="pf-te-suggested-list">
        ${suggested.map(m => {
          const isTagged = taggedSet.has(m.id);
          return `<div class="pf-te-crew-row">
            <div class="pf-te-crew-left">
              <img class="pf-te-crew-avatar" src="${esc(m.suggestedAvatar || m.avatar)}" alt="${esc(m.name)}">
              <div class="pf-te-crew-copy">
                <div class="pf-te-crew-name">
                  <strong>${esc(m.name)}</strong>
                  <span>VERIFIED</span>
                </div>
                <small>${esc(m.suggestedSub || m.role)}</small>
              </div>
            </div>
            <button class="pf-te-tag-btn ${isTagged ? 'tagged' : ''}" type="button" data-action="pf-toggle-tag-result" data-id="${esc(m.id)}">
              <img src="${postFlowIcons.tePlusDark}" alt="" width="9" height="9">
              <span>${isTagged ? 'Tagged' : 'Tag'}</span>
            </button>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function createTagPeoplePage() {
  const pf = getPostFlow();
  const hasQuery = Boolean(String(pf.tagSearch || '').trim());
  const chips = hasQuery
    ? ['All Crew', 'Riggers & Stage', 'Audio / FOH', 'Lighting & Visuals', 'Video / Broadcast']
    : ['All Crew', 'Riggers & Stage', 'Audio / FOH', 'Lighting (GrandMA)', 'Scenography', 'Production PMs'];

  return `<div class="pf-screen pf-tag-people ${hasQuery ? 'is-searching' : ''}">
    <header class="pf-header ${hasQuery ? 'pf-header-56' : 'pf-header-64'}">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Close Tag People">
        <img src="${hasQuery ? postFlowIcons.tsClose : postFlowIcons.tmClose}" alt="" width="13" height="13">
      </button>
      <h1>Tag People</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${screenLoadingBar('step', 86)}
    </header>

    <div class="pf-tp-search-section">
      <div class="pf-tp-search-row">
        <div class="pf-tp-search-box ${hasQuery ? 'filled' : ''}">
          ${hasQuery
            ? `<img class="pf-tp-search-svg" src="${postFlowIcons.tsSearch}" alt="" width="19" height="15">`
            : '<span class="pf-tp-at-prefix" aria-hidden="true">@</span>'}
          <input id="pf-tag-search" type="text" value="${esc(pf.tagSearch)}" placeholder="Search by name, @trussid, phone, or skill..." autocomplete="off" spellcheck="false">
          <button class="pf-tp-clear-x" id="pf-tag-clear-btn" type="button" data-action="pf-clear-tag-search" aria-label="Clear search" ${hasQuery ? '' : 'hidden'}>
            <img src="${postFlowIcons.tsClear}" alt="" width="9" height="9">
          </button>
        </div>
        <button class="pf-tp-qr-btn" id="pf-tag-qr-btn" type="button" data-action="pf-scan-qr-tag" aria-label="Scan Card via NFC or QR" ${hasQuery ? 'hidden' : ''}>
          <img src="${postFlowIcons.tmQrScan}" alt="" width="17" height="17">
        </button>
      </div>

      <div class="pf-tp-chips" id="pf-tag-chips" role="tablist" aria-label="Crew categories">
        ${chips.map(chip => {
          const active = pf.tagDept === chip;
          const peachActive = hasQuery && chip === 'Audio / FOH' && active;
          return `<button class="pf-tp-chip ${active ? (peachActive ? 'peach-active' : 'active') : ''}" type="button" data-action="pf-tag-dept" data-value="${esc(chip)}">${peachActive ? '<i></i>' : ''}<span>${esc(chip)}</span></button>`;
        }).join('')}
      </div>
    </div>

    <div id="pf-tp-body">
      ${renderTagPeopleBodyMarkup(pf)}
    </div>
  </div>`;
}

function renderEventDirectoryBodyMarkup(pf) {
  const allEvents = [...eventDirectoryRoster, ...pf.customEvents];
  const selectedEvent = allEvents.find(e => e.id === pf.eventId) || eventDirectoryRoster[0];
  const q = String(pf.eventSearch || '').trim().toLowerCase();
  const tier = pf.eventTier || 'All Tiers';
  const isDefaultMalharQuery = q === 'malhar festival 2026' && tier === 'All Tiers';
  const filtered = allEvents.filter(e => {
    if (tier !== 'All Tiers' && e.filterTier !== tier) return false;
    if (!q || isDefaultMalharQuery) return true;
    return e.name.toLowerCase().includes(q)
      || e.venue.toLowerCase().includes(q)
      || e.house.toLowerCase().includes(q)
      || e.code.toLowerCase().includes(q);
  });

  return `<section class="pf-ed-active-card">
      <span class="pf-ed-accent-bar" aria-hidden="true"></span>
      <div class="pf-ed-active-inner">
        <div class="pf-ed-active-eyebrow"><i></i><span>ACTIVE VERIFICATION TARGET</span></div>
        <h3>${esc(selectedEvent.name)}</h3>
        <div class="pf-ed-active-venue">
          <img src="${postFlowIcons.edPinOrange}" alt="" width="10" height="13">
          <span>${esc(selectedEvent.shortVenue || selectedEvent.venue)}</span>
        </div>
        <div class="pf-ed-house-box">
          <div>
            <small>Lead Production House</small>
            <strong>${esc(selectedEvent.house)}</strong>
          </div>
          <span class="pf-ed-accredited">
            <img src="${postFlowIcons.edShieldOrange}" alt="" width="11" height="13">
            <span>Accredited</span>
          </span>
        </div>
      </div>
    </section>

    <section class="pf-ed-roster">
      <h2>VERIFIED MASTER ROSTER (${filtered.length} AVAILABLE)</h2>
      <div class="pf-ed-list">
        ${filtered.length ? filtered.map(ev => {
          const isSelected = ev.id === selectedEvent.id;
          return `<button class="pf-ed-card ${isSelected ? 'selected' : ''}" type="button" data-action="pf-select-event" data-id="${esc(ev.id)}">
            ${isSelected ? '<span class="pf-ed-card-bar" aria-hidden="true"></span>' : ''}
            <div class="pf-ed-card-top">
              <div class="pf-ed-card-main">
                <div class="pf-ed-badges">
                  ${ev.verified ? `<span class="pf-ed-verified-pill"><img src="${postFlowIcons.edVerifiedCheck}" alt="" width="10" height="10"><span>VERIFIED</span></span>` : ''}
                  <span class="pf-ed-tier-pill">${esc(ev.tier)}</span>
                  <span class="pf-ed-code">${esc(ev.code)}</span>
                </div>
                <h4>${esc(ev.name)}</h4>
                <p class="pf-ed-sub">${esc(ev.house)} • ${esc(ev.dateLabel)}</p>
                ${ev.avatars ? `<div class="pf-ed-crew-row">
                  <span class="pf-ed-stack">
                    ${ev.avatars.map(av => `<i class="tone-${esc(av.tone)}">${esc(av.text)}</i>`).join('')}
                  </span>
                  <span>${esc(ev.crewCountText)}</span>
                </div>` : ev.stageSpec ? `<div class="pf-ed-stage-spec">${esc(ev.stageSpec)}</div>` : ev.detailLine ? `<p class="pf-ed-detail-line">${esc(ev.detailLine)}</p>` : ''}
              </div>
              <span class="pf-ed-select-circle ${isSelected ? 'checked' : ''}" aria-hidden="true">
                <img src="${isSelected ? postFlowIcons.edSelectedCheck : postFlowIcons.edPlus}" alt="" width="${isSelected ? 12 : 11}" height="${isSelected ? 9 : 11}">
              </span>
            </div>
          </button>`;
        }).join('') : '<div class="pf-tp-none">No matching event in the verified roster. Register a custom event spec below.</div>'}
      </div>
    </section>

    <section class="pf-ed-unlisted">
      <div class="pf-ed-unlisted-top">
        <span class="pf-ed-compass-box" aria-hidden="true"><img src="${postFlowIcons.edCompass}" alt="" width="10" height="17"></span>
        <div>
          <h3>Can't find the event in registry?</h3>
          <p>If you operated a private tour, independent rig, or brand installation, submit a structural drawing or crew sheet for verification.</p>
        </div>
      </div>
      <button class="pf-ed-register-btn" type="button" data-action="pf-register-event">
        <img src="${postFlowIcons.edDwgUpload}" alt="" width="12" height="15">
        <span>Register New Event Spec (+ DWG)</span>
      </button>
    </section>

    <div class="pf-sticky-footer">
      <button class="pf-orange-cta sm" type="button" data-action="pf-confirm-event">
        <span>Confirm Event (${esc(selectedEvent.shortName || selectedEvent.name)})</span>
        <img src="${postFlowIcons.edConfirmArrow}" alt="" width="12" height="12">
      </button>
    </div>`;
}

function createEventDirectoryPage() {
  const pf = getPostFlow();
  const tiers = ['All Tiers', 'Festivals & Touring', 'Corporate / Arena', 'Broadcast & Awards'];
  return `<div class="pf-screen pf-event-dir">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        <img src="${postFlowIcons.edBack}" alt="" width="15" height="15">
      </button>
      <h1>Event Details</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${screenLoadingBar('step', 86)}
    </header>

    <div class="pf-ed-content">
      <div class="pf-ed-heading">
        <h2>Production Directory</h2>
        <p>Link this crew credential to an authorized global production roster or register an unlisted master rig.</p>
      </div>

      <div class="pf-ed-controls">
        <div class="pf-ed-search-box">
          <img class="pf-ed-search-icon" src="${postFlowIcons.edSearch}" alt="" width="15" height="15">
          <input id="pf-event-search" type="text" value="${esc(pf.eventSearch)}" placeholder="Search verified events or #EVT code..." autocomplete="off">
          <button class="pf-ed-clear-btn" type="button" data-action="pf-clear-event-search" aria-label="Clear search field" ${pf.eventSearch ? '' : 'hidden'}>
            <img src="${postFlowIcons.edClear}" alt="" width="9" height="9">
          </button>
        </div>

        <div class="pf-ed-tiers" role="tablist" aria-label="Production tiers">
          ${tiers.map(t => `<button class="pf-ed-tier-btn ${pf.eventTier === t ? 'active' : ''}" type="button" data-action="pf-event-tier" data-value="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
      </div>

      <div id="pf-ed-body">
        ${renderEventDirectoryBodyMarkup(pf)}
      </div>
    </div>
  </div>`;
}

function createProductionShiftPage() {
  const pf = getPostFlow();
  const firstDayOfMonth = new Date(pf.year, pf.monthIndex, 1);
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(pf.year, pf.monthIndex + 1, 0).getDate();
  const daysInPrevMonth = new Date(pf.year, pf.monthIndex, 0).getDate();

  const cells = [];
  for (let i = startOffset - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, outside: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, outside: false });
  }
  let nextDay = 1;
  while (cells.length % 7 !== 0) {
    cells.push({ day: nextDay++, outside: true });
  }

  const startD = Math.min(pf.startDay, pf.endDay);
  const endD = Math.max(pf.startDay, pf.endDay);
  const dayCount = Math.max(1, endD - startD + 1);
  const activeShift = productionShifts.find(s => s.id === pf.shiftId) || productionShifts[0];
  const totalHours = pf.startDay === 14 && pf.endDay === 18 && pf.shiftId === 'shift-01'
    ? 48
    : Math.round(dayCount * activeShift.hoursPerDay);
  const monthShort = shortMonths[pf.monthIndex] || 'Oct';
  const monthFull = fullMonths[pf.monthIndex] || 'October';

  return `<div class="pf-screen pf-prod-shift">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
        <img src="${postFlowIcons.psBack}" alt="" width="15" height="15">
      </button>
      <h1>Production Shift</h1>
      <span class="pf-header-spacer" aria-hidden="true"></span>
      ${screenLoadingBar('step', 92)}
    </header>

    <div class="pf-ps-content">
      <section class="pf-ps-banner">
        <h2>Call Time &amp; Rigging Schedule</h2>
        <p>Define the production deployment window for verified crew hours and attestation timestamps.</p>
      </section>

      <section class="pf-ps-section">
        <div class="pf-ps-cal-card">
          <div class="pf-ps-cal-head">
            <div class="pf-ps-cal-title">
              <strong>${esc(monthFull)} ${pf.year}</strong>
              <span>UTC+01:00</span>
            </div>
            <div class="pf-ps-cal-nav">
              <button type="button" data-action="pf-cal-prev" aria-label="Previous month"><img src="${postFlowIcons.psPrevMonth}" alt="" width="6" height="10"></button>
              <button type="button" data-action="pf-cal-next" aria-label="Next month"><img src="${postFlowIcons.psNextMonth}" alt="" width="6" height="10"></button>
            </div>
          </div>

          <div class="pf-ps-weekdays">
            <span>MO</span><span>TU</span><span>WE</span><span>TH</span><span>FR</span><span>SA</span><span>SU</span>
          </div>

          <div class="pf-ps-days-grid">
            ${cells.map(c => {
              const label = String(c.day).padStart(2, '0');
              if (c.outside) return `<span class="pf-ps-day outside">${label}</span>`;
              const isStart = c.day === startD;
              const isEnd = c.day === endD;
              const inRange = c.day >= startD && c.day <= endD;
              const cls = ['pf-ps-day'];
              if (inRange) cls.push('in-range');
              if (isStart) cls.push('range-start');
              if (isEnd) cls.push('range-end');
              return `<button class="${cls.join(' ')}" type="button" data-action="pf-pick-day" data-day="${c.day}" aria-pressed="${inRange}">
                <span class="pf-ps-day-num">${label}</span>
                ${inRange ? '<i class="pf-ps-day-dot" aria-hidden="true"></i>' : ''}
              </button>`;
            }).join('')}
          </div>

          <div class="pf-ps-legend">
            <span><i></i>${esc(monthShort)} ${startD}: Load-in &amp; Rig</span>
            <span><i></i>${esc(monthShort)} ${endD}: Strike &amp; De-rig</span>
          </div>
        </div>
      </section>

      <section class="pf-ps-section">
        <div class="pf-ps-sec-head">
          <h3>Shift Phase Selection</h3>
          <span>Multi-phase active</span>
        </div>
        <div class="pf-ps-shifts">
          ${productionShifts.map(shift => {
            const active = shift.id === pf.shiftId;
            return `<button class="pf-ps-shift-card ${active ? 'active' : ''}" type="button" data-action="pf-select-shift" data-id="${esc(shift.id)}" aria-pressed="${active}">
              <div class="pf-ps-shift-left">
                <div class="pf-ps-shift-title-row">
                  <img src="${active ? postFlowIcons.psShiftChecked : postFlowIcons.psShiftUnchecked}" alt="" width="15" height="15">
                  <strong>${esc(shift.title)}</strong>
                </div>
                <small>${esc(shift.time)}</small>
              </div>
              ${active
                ? '<span class="pf-ps-active-pill">ACTIVE</span>'
                : `<span class="pf-ps-zone-tag">${esc(shift.rightTag)}</span>`}
            </button>`;
          }).join('')}
        </div>
      </section>

      <section class="pf-ps-section">
        <div class="pf-ps-attest-card">
          <h3>Call-Sheet Attestation Settings</h3>
          <div class="pf-ps-toggle-row">
            <div>
              <strong>Auto-verify crew check-in via GPS geofence</strong>
              <small>Enforces perimeter lock to 150m boundary of Venue Gate 4</small>
            </div>
            <button class="pf-ps-switch ${pf.geofenceEnabled ? 'on' : ''}" type="button" role="switch" aria-checked="${pf.geofenceEnabled}" data-action="pf-toggle-geofence" aria-label="Auto-verify crew check-in via GPS geofence"><span></span></button>
          </div>
          <div class="pf-ps-divider"></div>
          <div class="pf-ps-toggle-row">
            <div>
              <strong>Log overtime hours to Truss Wage Ledger</strong>
              <small>Transfers verified telemetry directly to verified escrow payout queue</small>
            </div>
            <button class="pf-ps-switch ${pf.wageLedgerEnabled ? 'on' : ''}" type="button" role="switch" aria-checked="${pf.wageLedgerEnabled}" data-action="pf-toggle-wage" aria-label="Log overtime hours to Truss Wage Ledger"><span></span></button>
          </div>
        </div>
      </section>

      <section class="pf-ps-section">
        <div class="pf-ps-summary-card">
          <div class="pf-ps-summary-eyebrow">
            <img src="${postFlowIcons.psTelemetryBadge}" alt="" width="15" height="14">
            <span>TELEMETRY VERIFICATION READY</span>
          </div>
          <p>Total Production Window: <strong>${dayCount} Day${dayCount === 1 ? '' : 's'}</strong> • <strong>${totalHours} Active Rigging Hours</strong></p>
          <div class="pf-ps-summary-foot">
            <span>${esc(activeShift.shortLabel)} Lead</span>
            <strong>${esc(activeShift.lead)}</strong>
          </div>
        </div>
      </section>
    </div>

    <div class="pf-sticky-footer">
      <button class="pf-orange-cta compact-upper" type="button" data-action="pf-apply-schedule">
        <span>APPLY SCHEDULE (${esc(formatShortDateRange(pf))}, ${esc(activeShift.shortLabel.toUpperCase())})</span>
        <img src="${postFlowIcons.psApplyArrow}" alt="" width="12" height="12">
      </button>
    </div>
  </div>`;
}

function createEventPage() {
  return `${backButton('Create')}<div class="page-heading"><h1>Create an event</h1><p>Share the details people need before they decide to go.</p></div>
    <form id="event-form"><div class="field"><label for="title">Event name</label><input id="title" name="title" required maxlength="70" placeholder="e.g. Afterlight Live"></div>
    <div class="field"><label for="category">Category</label><select id="category" name="category" required><option>Show</option><option>Design</option><option>Music</option><option>Workshop</option><option>Community</option></select></div>
    <div class="field"><label for="venue">Venue and city</label><input id="venue" name="venue" required maxlength="100" placeholder="e.g. JNS Stadium, Delhi"></div>
    <div class="field"><label for="date">Date and time</label><input id="date" name="date" required maxlength="60" placeholder="e.g. Saturday, 8 PM"></div>
    <div class="field"><label for="price">Ticket price</label><input id="price" name="price" maxlength="30" placeholder="e.g. Free or $24"></div>
    <div class="field"><label for="event-description">Description</label><textarea id="event-description" name="description" rows="4" maxlength="500" placeholder="What should guests know?"></textarea></div>
    <div class="field"><label for="image">Cover image (optional)</label><input id="image" name="image" type="file" accept="image/*"><small>Image limit: 1.5 MB.</small></div>
    <div class="notice">Demo listing only. Tickets, payments, and publishing to other users are not connected.</div><button class="primary-button wide" type="submit">Save event preview</button></form>`;
}

function createSpotPage() {
  return `${backButton('Create')}<div class="page-heading"><h1>Drop a spot</h1><p>Add a place to your local prototype preview.</p></div>
    <form id="spot-form"><div class="field"><label for="spot-name">Spot name</label><input id="spot-name" name="name" required maxlength="70" placeholder="Name this place"></div>
    <div class="field"><label for="spot-location">Location</label><input id="spot-location" name="location" required maxlength="100" placeholder="Venue, neighbourhood, city"></div>
    <div class="field"><label for="spot-category">Type</label><select id="spot-category" name="category"><option>Venue</option><option>Creative space</option><option>Community</option><option>Outdoor</option></select></div>
    <div class="field"><label for="spot-notes">Why should people check it out?</label><textarea id="spot-notes" name="notes" rows="4" maxlength="350" placeholder="Share useful details, access notes, or what makes it special."></textarea></div>
    <div class="field"><label for="spot-image">Photo (optional)</label><input id="spot-image" name="image" type="file" accept="image/*"><small>Image limit: 1.5 MB.</small></div>
    <div class="notice">This creates a local preview only. The spot is not submitted for public verification.</div><button class="primary-button wide" type="submit">Save spot preview</button></form>`;
}

function createPostPage() {
  return createHubPage();
}

const projectContributorsDefault = [
  { id: 'aarav-mehta', name: 'Aarav Mehta', handle: '@aarav.mehta', role: 'Lighting & Stage Designer', avatar: 'assets/avatar-aarav.jpg', status: 'self-reported', statusLabel: 'Self-reported credit' },
  { id: 'kabir-sen', name: 'Kabir Sen', handle: '@kabir.sen', role: 'Stage Rigging Lead', avatar: 'assets/avatar-rohan.jpg', status: 'pending', statusLabel: 'PENDING CORROBORATION' }
];

const projectSectionIcons = {
  arrowUpRight: TRUSS_ICONS.arrowUpRight,
  clock: TRUSS_ICONS.clock,
  crewPlus: TRUSS_ICONS.userPlus,
  badgeCheck: TRUSS_ICONS.shieldCheck
};

function postPage() {
  const post = state.feedPosts.find(item => item.id === selectedId);
  if (!post) return '<div class="empty">This project is no longer available.</div>';
  const comments = state.commentsByPost[post.id] || [];
  const following = state.following.includes(post.author.toLowerCase());
  const galleryImages = Array.isArray(post.images) && post.images.length
    ? post.images
    : [post.image || 'assets/home-feature.png'];
  const heroImage = post.image || galleryImages[0] || 'assets/home-feature.png';
  const extraImages = galleryImages.filter((src, index) => index > 0 || src !== heroImage).slice(0, 4);
  const meta = post.projectMeta || {};
  const displayLoc = cleanLocation(post.location);
  const isOwnPost = normalizeHandle(post.handle) === normalizeHandle(state.profile.handle || '@ansh.intent');
  const authorSlug = resolveCrewProfileId(post.author, post.handle);
  const avatarSrc = isOwnPost
    ? (state.profile.avatar || defaultUserAvatar)
    : (post.avatar || (post.id === 'fp-sid' ? 'assets/profile.png' : ''));
  const authorInner = `<span class="feed-avatar ${avatarSrc ? 'has-image' : ''}" aria-hidden="true">${avatarSrc ? `<img src="${esc(avatarSrc)}" alt="">` : esc(initials(post.author))}</span>
    <div class="feed-author-copy"><div class="feed-author-name-row"><strong>${esc(post.author)}</strong><span class="feed-verified-badge" aria-label="Verified">${cardIcons.check}</span></div><small>${esc(normalizeHandle(post.handle))} • ${esc(post.time)}</small></div>`;

  const hasCreditRequested = Boolean(state.creditRequests && state.creditRequests[post.id]);
  const baseContributors = Array.isArray(post.contributors) && post.contributors.length
    ? post.contributors
    : projectContributorsDefault;
  const contributors = (!isOwnPost && hasCreditRequested)
    ? [
        ...baseContributors,
        {
          id: 'ansh-kapadia',
          name: state.profile.name || 'Ansh Kapadia',
          handle: normalizeHandle(state.profile.handle || '@ansh.intent'),
          role: state.profile.role || 'Designer',
          avatar: state.profile.avatar || defaultUserAvatar,
          status: 'pending',
          statusLabel: 'PENDING CORROBORATION',
          isSelfRequest: true
        }
      ]
    : baseContributors;

  const teamLabel = String(meta.team || '').replace(/ANSH\s*\+\s*6\s*workshop\s*mentors/i, 'Ansh + 6 people');
  const teamFaces = contributors.length
    ? Array.from(new Set([
        avatarSrc || defaultUserAvatar,
        ...contributors.map(c => c.avatar).filter(Boolean),
        'assets/avatar-pooja.jpg',
        'assets/avatar-elena.jpg',
        'assets/avatar-rohan.jpg'
      ])).slice(0, 3)
    : [];

  return `<header class="unified-page-header">
      <div class="uph-left">
        <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
          ${TRUSS_ICONS.arrowLeft}
        </button>
        ${post.kind === 'post' ? '<h1>Post</h1>' : ''}
      </div>
      <div class="uph-right">
        <button class="proj-top-save-btn ${post.saved ? 'active' : ''}" type="button" data-action="feed-save" data-id="${esc(post.id)}" aria-label="${post.saved ? 'Remove bookmark' : 'Save project'}" aria-pressed="${Boolean(post.saved)}">${cardIcons.bookmark}</button>
        <button class="proj-top-save-btn" type="button" data-action="feed-more" data-id="${esc(post.id)}" aria-label="More options">${cardIcons.more}</button>
      </div>
    </header>
    <article class="project-page">
      <div class="project-hero-wrap">
        <img class="project-hero-image" src="${esc(heroImage)}" alt="${esc(post.title || 'Project image')}">
      </div>
      <div class="project-header">
        <h1 class="project-title">${esc(post.title || 'Community Project')}</h1>
        <div class="project-sub-meta">
          <p class="location-line project-loc-clean">${cardIcons.pin}<span>${esc(displayLoc)}</span></p>
        </div>
      </div>
      <section class="project-story">
        <h2>About this project</h2>
        <p>${esc(post.body)}</p>
      </section>
      <div class="project-action-bar">
        <button class="secondary-button ${post.liked ? 'active-like' : ''}" type="button" data-action="feed-like" data-id="${esc(post.id)}">${cardIcons.heart}<span>${post.likes}</span></button>
        <button class="secondary-button" type="button" data-action="focus-comments" data-id="${esc(post.id)}">${cardIcons.comment}<span>${post.comments}</span></button>
        <button class="secondary-button ${post.saved ? 'active-save' : ''}" type="button" data-action="feed-save" data-id="${esc(post.id)}" aria-pressed="${Boolean(post.saved)}">${cardIcons.bookmark}<span>${post.saved ? 'Saved' : 'Save'}</span></button>
        <button class="secondary-button" type="button" data-action="feed-share" data-id="${esc(post.id)}">${cardIcons.share}<span>Share</span></button>
      </div>
      <div class="proj-split-sections">
        <section class="proj-info-card" aria-label="Event information">
          <h3 class="proj-info-card-title">Event information</h3>
          ${meta.eventType ? `<div class="detail-row"><span>Event type</span><b>${esc(meta.eventType)}</b></div>` : ''}
          ${(meta.timeline || meta.year) ? `<div class="detail-row"><span>Timeline</span><b>${esc(meta.timeline || meta.year)}</b></div>` : ''}
          <div class="detail-row"><span>Location</span><b>${esc(displayLoc)}</b></div>
          ${meta.clientName ? `<div class="detail-row"><span>Client</span><b>${esc(meta.clientName)}</b></div>` : ''}
          ${meta.organizingTeam ? `<div class="detail-row"><span>Organizer</span><b>${esc(meta.organizingTeam)}</b></div>` : ''}
        </section>

        <section class="proj-info-card" aria-label="My role">
          <h3 class="proj-info-card-title">My role</h3>
          <div class="detail-row"><span>Category</span><b>${esc(post.audience || 'Event Design')}</b></div>
          ${meta.deliverables ? `<div class="detail-row"><span>Role</span><b>${esc(meta.deliverables)}</b></div>` : ''}
          ${teamLabel ? `<div class="detail-row"><span>Team</span><b class="project-team-value">${teamFaces.length ? `<span class="team-faces-stack" aria-hidden="true">${teamFaces.map(src => `<img src="${esc(src)}" alt="">`).join('')}</span>` : ''}<span>${esc(teamLabel)}</span></b></div>` : ''}
          ${Array.isArray(meta.skills) && meta.skills.length ? `<div class="detail-row"><span>Skills used</span><b>${esc(meta.skills.join(', '))}</b></div>` : ''}
        </section>

        ${(meta.guests || meta.theme || (Array.isArray(meta.sponsors) && meta.sponsors.length) || meta.link || (Array.isArray(meta.vendors) && meta.vendors.length)) ? `
          <div class="proj-info-card">
            <button class="proj-more-meta-btn" type="button" data-action="toggle-showcase-extra" aria-expanded="${Boolean(showcaseExtraOpen)}">
              <span>${showcaseExtraOpen ? 'Hide extra details' : 'More project details'}</span>
            </button>
            ${showcaseExtraOpen ? `
              ${meta.guests ? `<div class="detail-row"><span>Guests</span><b>${esc(meta.guests)}</b></div>` : ''}
              ${meta.theme ? `<div class="detail-row"><span>Theme</span><b>${esc(meta.theme)}</b></div>` : ''}
              ${meta.link ? `<div class="detail-row"><span>External link</span><b><a href="${esc(meta.link)}" target="_blank" rel="noreferrer">${esc(meta.link)}</a></b></div>` : ''}
              ${Array.isArray(meta.vendors) && meta.vendors.length ? `<div class="project-vendors-section">
                <h2>Vendors involved</h2>
                <div class="project-vendors-list">
                  ${meta.vendors.map(v => `<div class="project-vendor-chip"><strong>${esc(v.name)}</strong><span>${esc(v.category)}</span></div>`).join('')}
                </div>
              </div>` : ''}
            ` : ''}
          </div>
        ` : ''}
      </div>
      <section class="project-author-card" aria-label="Project creator">
        <div class="feed-author project-author-bar">
          ${authorSlug && !isOwnPost
            ? `<button class="feed-author-left feed-author-trigger" type="button" data-page="crew-person" data-id="${esc(authorSlug)}" aria-label="View ${esc(post.author)}'s profile">${authorInner}</button>`
            : isOwnPost
              ? `<button class="feed-author-left feed-author-trigger" type="button" data-page="profile" aria-label="View your profile">${authorInner}</button>`
              : `<div class="feed-author-left">${authorInner}</div>`}
          <button class="feed-follow ${following ? 'following' : ''}" type="button" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>
        </div>
      </section>
      ${extraImages.length ? `<section class="project-gallery-section"><h2>Project gallery</h2><div class="project-gallery-grid">${extraImages.map((src, index) => `<div class="project-gallery-tile"><img src="${esc(src)}" alt="${esc(post.title || 'Project')} gallery photo ${index + 1}"></div>`).join('')}</div></section>` : ''}
      <section class="pbtp-section" aria-labelledby="pbtp-heading">
        <div class="pbtp-header">
          <h2 id="pbtp-heading">People behind this project</h2>
          <span class="pbtp-count">${contributors.length} ${contributors.length === 1 ? 'Person' : 'People'}</span>
        </div>
        <div class="pbtp-list">
          ${contributors.map(member => {
            const targetPage = member.isSelfRequest ? 'profile' : 'crew-person';
            const targetId = member.isSelfRequest ? '' : (resolveCrewProfileId(member.name, member.handle) || 'rohan-mehta');
            return `<div class="pbtp-card">
              <div class="pbtp-card-left">
                <span class="pbtp-avatar"><img src="${esc(member.avatar)}" alt="${esc(member.name)}"></span>
                <div class="pbtp-copy">
                  <div class="pbtp-name-row">
                    <strong>${esc(member.name)}</strong>
                    <span>${esc(normalizeHandle(member.handle))}</span>
                  </div>
                  <p class="pbtp-role">${esc(member.role)}</p>
                  <div class="pbtp-status ${member.status === 'pending' ? 'is-pending' : ''}">
                    ${member.status === 'pending'
                      ? `<span class="pbtp-status-icon" aria-hidden="true">${projectSectionIcons.clock}</span>`
                      : '<i class="pbtp-status-dot" aria-hidden="true"></i>'}
                    <span>${esc(member.statusLabel)}</span>
                  </div>
                </div>
              </div>
              <button class="pbtp-profile-btn" type="button" data-page="${esc(targetPage)}" ${targetId ? `data-id="${esc(targetId)}"` : ''} aria-label="View ${esc(member.name)} profile">
                ${projectSectionIcons.arrowUpRight}
              </button>
            </div>`;
          }).join('')}
        </div>
        ${isOwnPost ? (() => {
          const incoming = (state.incomingCreditRequests && Array.isArray(state.incomingCreditRequests[post.id])) ? state.incomingCreditRequests[post.id] : [];
          if (!incoming.length) return '';
          return `<div class="pbtp-pending-group">
            <span class="pbtp-pending-label">Pending credit requests (${incoming.length})</span>
            ${incoming.map(req => `<div class="pbtp-req-card">
              <button class="pbtp-req-person" type="button" data-page="crew-person" data-id="${esc(req.personId || 'rohan-varma')}" aria-label="View ${esc(req.name)}'s profile">
                <span class="pbtp-avatar"><img src="${esc(req.avatar || 'assets/avatar-rohan.jpg')}" alt="${esc(req.name)}"></span>
                <div class="pbtp-copy">
                  <div class="pbtp-name-row">
                    <strong>${esc(req.name)}</strong>
                    <span>${esc(normalizeHandle(req.handle))}</span>
                  </div>
                  <p class="pbtp-role">${esc(req.role)} · Tap profile to verify</p>
                </div>
              </button>
              <div class="pbtp-req-actions">
                <button class="pbtp-req-approve" type="button" data-action="approve-project-credit" data-post-id="${esc(post.id)}" data-id="${esc(req.id)}">Approve credit</button>
                <button class="pbtp-req-decline" type="button" data-action="decline-project-credit" data-post-id="${esc(post.id)}" data-id="${esc(req.id)}">Decline</button>
              </div>
            </div>`).join('')}
          </div>`;
        })() : ''}
        ${!isOwnPost ? `<div class="pbtp-callout">
          <div class="pbtp-callout-top">
            <span class="pbtp-callout-icon" aria-hidden="true">${projectSectionIcons.crewPlus}</span>
            <div class="pbtp-callout-copy">
              <h3>Worked on this project?</h3>
              <p>Request credit from ${esc(post.author)} to add your name and role as a verified contributor on this project.</p>
            </div>
          </div>
          <button class="pbtp-callout-btn ${hasCreditRequested ? 'requested' : ''}" type="button" data-action="request-project-credit" data-id="${esc(post.id)}" aria-pressed="${hasCreditRequested}">
            ${projectSectionIcons.badgeCheck}
            <span>${hasCreditRequested ? 'Credit Requested · Pending' : 'Request Project Credit'}</span>
          </button>
        </div>` : ''}
      </section>
      ${post.circleId ? `<button class="primary-button wide project-link-btn" data-page="circle" data-id="${esc(post.circleId)}">Open Crew Circle →</button>` : ''}
    </article>
    <section class="post-comments" id="post-comments-section"><div class="section-heading"><div><h2>Comments</h2><p>${post.comments} total · sample comments shown below</p></div></div>
    ${comments.length ? comments.map(comment => `<article class="comment-row"><span class="list-avatar">${esc(initials(comment.author))}</span><div><strong>${esc(comment.author)}</strong><small>${esc(comment.time)}</small><p>${esc(comment.text)}</p></div></article>`).join('') : '<div class="empty">No comments yet. Start the conversation.</div>'}
    <form id="comment-form" class="comment-form"><input type="hidden" name="postId" value="${esc(post.id)}"><label for="comment-text">Add a comment</label><textarea id="comment-text" name="text" rows="3" maxlength="300" required placeholder="Write something helpful..."></textarea><button class="primary-button" type="submit">Post comment</button></form>
    <div class="notice">Comments in this prototype are visible only in this browser.</div></section>`;
}

const crewPhotoPresets = [
  'assets/post-flow/step1_media_picker_01.jpg',
  'assets/post-sound-stage.jpg',
  'assets/post-flow/step1_media_picker_07.jpg',
  'assets/home-photo-1.png',
  'assets/post-design-studio.jpg'
];

function resetCrewDraft() {
  crewDraft = {
    name: '',
    description: '',
    location: 'Mumbai, India',
    photo: crewPhotoPresets[0],
    memberIds: ['aarav-mehta', 'pooja-sundaram'],
    search: ''
  };
}
function getCrewDraft() {
  if (!crewDraft) resetCrewDraft();
  return crewDraft;
}

function getAllCrewsList() {
  const raw = Array.isArray(state.customCrews) && state.customCrews.length
    ? state.customCrews
    : defaultCrewsSeed;
  const seen = new Set();
  return raw.filter(c => {
    const key = String(c.name || '').trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function resolveCrewMemberObj(slug) {
  if (slug === 'ansh-kapadia') {
    return {
      id: 'ansh-kapadia',
      name: state.profile.name || 'Ansh Kapadia',
      handle: normalizeHandle(state.profile.handle || '@ansh.intent'),
      role: state.profile.role || 'Designer',
      avatar: state.profile.avatar || defaultUserAvatar,
      contacts: state.profile.contacts || getPersonContacts('Ansh Kapadia')
    };
  }
  const idx = crewPeople.findIndex(p => crewPersonId(p) === slug);
  const person = idx !== -1 ? crewPeople[idx] : null;
  if (!person) {
    return {
      id: slug,
      name: slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      handle: `@${slug.replace(/-/g, '.')}`,
      role: 'Crew Member',
      avatar: '',
      contacts: getPersonContacts(slug)
    };
  }
  const sample = crewProfileSamples[idx % crewProfileSamples.length];
  return {
    id: slug,
    name: person.name,
    handle: person.handle ? normalizeHandle(person.handle) : `@${slug.replace(/-/g, '.')}`,
    role: person.role || sample.role,
    avatar: person.image || '',
    contacts: getPersonContacts(person)
  };
}

function circlePage() {
  const allCrews = getAllCrewsList();
  const crew = allCrews.find(c => c.id === selectedId) || allCrews[0];
  if (!crew) return '<div class="empty">This crew is no longer available.</div>';
  const joined = state.circleMembers.includes(crew.id) || (crew.memberIds || []).includes('ansh-kapadia');
  const memberIds = Array.from(new Set(crew.memberIds || ['rahul', 'anika-rao']));
  const members = memberIds.map(resolveCrewMemberObj);
  const memberCount = Math.max(members.length, Number(crew.memberCount) || members.length);
  const superAdminId = crew.adminId || 'ansh-kapadia';
  const coAdmins = Array.isArray(crew.coAdminIds) ? crew.coAdminIds : (memberIds[1] && memberIds[1] !== superAdminId ? [memberIds[1]] : []);
  const selfIsSuperAdmin = superAdminId === 'ansh-kapadia';
  const selfIsAdmin = selfIsSuperAdmin || coAdmins.includes('ansh-kapadia');
  const isPrivate = Boolean(crew.isPrivate);
  const searchTerm = String(crewInlineSearchQuery || '').trim().toLowerCase();
  const visibleMembers = searchTerm
    ? members.filter(m => `${m.name} ${m.role} ${m.handle}`.toLowerCase().includes(searchTerm))
    : members;
  const pendingReqs = Array.isArray(crew.pendingJoinRequests) ? crew.pendingJoinRequests : [];

  return `<article class="crew-info-page">
      <section class="crew-info-hero">
        <div class="crew-card-topbar">
          <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
            ${TRUSS_ICONS.arrowLeft}
          </button>
          <div class="crew-top-right">
            <button class="proj-top-save-btn" type="button" data-action="circle-share" data-id="${esc(crew.id)}" aria-label="Copy invite link" title="Copy invite">${editProfileIcons.link}</button>
            <button class="proj-top-save-btn" type="button" data-action="toggle-crew-inline-search" aria-label="Search people in crew" title="Search crew">${disciplineIcons.search}</button>
            <button class="proj-top-save-btn" type="button" data-action="toggle-crew-more-menu" aria-label="More options" aria-expanded="${crewMoreMenuOpen}">${cardIcons.more}</button>
            ${crewMoreMenuOpen ? `
              <div class="crew-more-popover" role="menu">
                <button class="crew-more-item" type="button" role="menuitem" data-action="open-crew-settings" data-id="${esc(crew.id)}">${ownProfileIcons.settings}<span>Crew settings</span></button>
                <button class="crew-more-item" type="button" role="menuitem" data-action="leave-crew" data-id="${esc(crew.id)}">${crewActionIcons.leave}<span>Leave crew</span></button>
                <button class="crew-more-item danger" type="button" role="menuitem" data-action="delete-crew" data-id="${esc(crew.id)}">${crewActionIcons.trash}<span>Delete crew</span></button>
              </div>
            ` : ''}
          </div>
        </div>
        ${crewInlineSearchOpen ? `
          <div class="crew-card-search">
            ${disciplineIcons.search}
            <input id="crew-inline-search-input" type="search" value="${esc(crewInlineSearchQuery)}" placeholder="Search members in ${esc(crew.name)}..." autocomplete="off">
          </div>
        ` : ''}
        <label class="crew-info-avatar-btn" for="crew-photo-edit-input" title="Change crew photo">
          <div class="crew-info-avatar">
            <img src="${esc(crew.photo || crewPhotoPresets[0])}" alt="${esc(crew.name)}">
          </div>
          <span class="crew-avatar-edit-badge" aria-hidden="true">${editProfileIcons.camera}</span>
        </label>
        <input id="crew-photo-edit-input" data-crew-id="${esc(crew.id)}" type="file" accept="image/*" hidden>
        <h1>${esc(crew.name)}</h1>
        <p class="crew-info-meta">${memberCount} ${memberCount === 1 ? 'member' : 'members'}${crew.location ? ` · ${esc(cleanLocation(crew.location))}` : ''} · ${isPrivate ? 'Private crew' : 'Public crew'}</p>
        ${crew.description ? `<p class="crew-info-desc">${esc(crew.description)}</p>` : ''}
        <div class="crew-info-actions">
          <button class="primary-button ${joined ? 'in-crew' : ''}" type="button" data-action="circle-join" data-id="${esc(crew.id)}" aria-pressed="${joined}">
            ${joined ? 'Already in crew' : 'Join crew'}
          </button>
          <button class="secondary-button crew-action-with-icon" type="button" data-action="open-crew-add-people" data-id="${esc(crew.id)}">
            ${otherProfileIcons.userPlus}<span>Add people</span>
          </button>
        </div>
      </section>

      ${selfIsSuperAdmin && pendingReqs.length ? `
        <section class="crew-req-bar" aria-label="Pending join requests">
          <strong style="font-size:12px;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);">Pending Super Admin Approval (${pendingReqs.length})</strong>
          ${pendingReqs.map(req => {
            const m = resolveCrewMemberObj(req.memberId);
            return `<div class="crew-req-item">
              <span><strong>${esc(m.name)}</strong> requested by ${esc(req.requestedBy || 'Crew member')}</span>
              <div class="crew-req-btns">
                <button class="crew-req-allow" type="button" data-action="approve-crew-join-req" data-crew-id="${esc(crew.id)}" data-id="${esc(req.memberId)}">Allow</button>
                <button class="crew-req-deny" type="button" data-action="decline-crew-join-req" data-crew-id="${esc(crew.id)}" data-id="${esc(req.memberId)}">Decline</button>
              </div>
            </div>`;
          }).join('')}
        </section>
      ` : ''}

      <section class="crew-info-members" aria-labelledby="crew-members-heading">
        <div class="crew-info-sec-head">
          <h2 id="crew-members-heading">Crew members</h2>
          <span>${visibleMembers.length} ${visibleMembers.length === 1 ? 'member' : 'members'}</span>
        </div>
        <div class="crew-members-list">
          ${visibleMembers.map(member => {
            const isSuperAdmin = member.id === superAdminId;
            const isAdmin = !isSuperAdmin && coAdmins.includes(member.id);
            const isSelf = member.id === 'ansh-kapadia';
            return `<div class="crew-member-row ${isSuperAdmin ? 'is-super-admin' : isAdmin ? 'is-admin' : ''}" data-crew-member-hold="1" data-crew-id="${esc(crew.id)}" data-member-id="${esc(member.id)}" data-member-name="${esc(member.name)}" data-member-role="${esc(member.role)}" data-member-handle="${esc(member.handle)}" data-member-avatar="${esc(member.avatar || '')}" data-is-super="${isSuperAdmin ? '1' : '0'}" data-is-admin="${isAdmin ? '1' : '0'}" data-can-manage="${selfIsAdmin ? '1' : '0'}">
              <button class="crew-member-main" type="button" data-page="${isSelf ? 'profile' : 'crew-person'}" ${isSelf ? '' : `data-id="${esc(member.id)}"`}>
                <span class="crew-member-avatar">
                  ${member.avatar ? `<img src="${esc(member.avatar)}" alt="${esc(member.name)}">` : `<span>${esc(initials(member.name))}</span>`}
                </span>
                <span class="crew-member-copy">
                  <span class="crew-member-name-row">
                    <strong>${esc(member.name)}</strong>
                    ${isSuperAdmin ? '<em class="crew-super-admin-badge">Super Admin</em>' : isAdmin ? '<em class="crew-admin-badge">Admin</em>' : ''}
                  </span>
                  <small>${esc(member.role)} · ${esc(member.handle)}</small>
                </span>
              </button>
              <div class="crew-member-right">
                ${!isSelf ? `<button class="crew-member-connect-btn" type="button" data-action="open-connect-modal" data-id="${esc(member.id)}" data-name="${esc(member.name)}" data-handle="${esc(member.handle)}" data-avatar="${esc(member.avatar || '')}">Connect</button>` : '<span class="crew-self-tag">You</span>'}
                ${selfIsAdmin && !isSelf && !isSuperAdmin ? `<button class="crew-member-role-btn" type="button" data-action="open-crew-member-modal" data-crew-id="${esc(crew.id)}" data-id="${esc(member.id)}" data-name="${esc(member.name)}" data-role="${esc(member.role)}" data-handle="${esc(member.handle)}" data-avatar="${esc(member.avatar || '')}" data-is-super="0" data-is-admin="${isAdmin ? '1' : '0'}" aria-label="Manage ${esc(member.name)} role">•••</button>` : ''}
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>
    </article>`;
}

function crewAddPeoplePage() {
  const allCrews = getAllCrewsList();
  const crew = allCrews.find(c => c.id === selectedId) || allCrews[0];
  if (!crew) return '<div class="empty">Crew not found.</div>';
  const currentSet = new Set(crew.memberIds || []);
  const pendingSet = new Set((crew.pendingJoinRequests || []).map(r => r.memberId));
  const superAdminId = crew.adminId || 'ansh-kapadia';
  const coAdmins = Array.isArray(crew.coAdminIds) ? crew.coAdminIds : [];
  const selfIsAdmin = superAdminId === 'ansh-kapadia' || coAdmins.includes('ansh-kapadia');

  const q = String(crewAddPeopleQuery || '').trim().toLowerCase();
  // Mutual circle = people I follow who also follow back (verified/in circle directory)
  const followingSet = new Set((state.following || []).map(String));
  const myCircle = crewPeople.filter((p, idx) => {
    const slug = crewPersonId(p);
    if (slug === 'ansh-kapadia' || currentSet.has(slug)) return false;
    return followingSet.has(slug) || idx < 6;
  });
  const candidates = q
    ? crewPeople.filter(p => {
        const slug = crewPersonId(p);
        if (slug === 'ansh-kapadia' || currentSet.has(slug)) return false;
        return `${p.name} ${p.role || ''} ${p.handle || ''}`.toLowerCase().includes(q);
      })
    : myCircle;

  return `<div class="crew-add-page">
    <header class="unified-page-header">
      <div class="uph-left">
        <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
          ${TRUSS_ICONS.arrowLeft}
        </button>
        <div>
          <h1>Add people</h1>
        </div>
      </div>
    </header>
    <div style="padding:8px 14px 0;font-size:12px;color:var(--text-muted);">${selfIsAdmin ? `${esc(crew.name)} · People in your circle` : `${esc(crew.name)} · Requests require Super Admin approval`}</div>

    <div class="crew-inline-search" style="margin:10px 12px 12px;">
      ${disciplineIcons.search}
      <input id="crew-add-people-search" type="search" value="${esc(crewAddPeopleQuery)}" placeholder="Search anyone by name..." autocomplete="off">
    </div>

    <div style="padding:0 14px 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">
      ${q ? 'Search results' : 'Your Circle (Mutual Follow)'}
    </div>

    <div class="crew-add-flat-list">
      ${candidates.length ? candidates.map((p, idx) => {
        const slug = crewPersonId(p);
        const sample = crewProfileSamples[idx % crewProfileSamples.length];
        const role = p.role || sample.role;
        const isPending = pendingSet.has(slug);
        return `<div class="crew-add-flat-row">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <span class="cc-person-avatar">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : `<span>${esc(initials(p.name))}</span>`}</span>
            <span class="cc-person-copy" style="min-width:0;">
              <strong>${esc(p.name)}</strong>
              <span>${esc(role)}</span>
            </span>
          </div>
          <button class="crew-add-icon-btn ${isPending ? 'pending' : ''}" type="button" data-action="add-person-to-crew" data-crew-id="${esc(crew.id)}" data-id="${esc(slug)}" aria-label="${isPending ? 'Pending Super Admin approval' : (selfIsAdmin ? `Add ${esc(p.name)}` : `Request to add ${esc(p.name)}`)}" title="${isPending ? 'Pending Super Admin approval' : (selfIsAdmin ? 'Add to crew' : 'Request Super Admin to add')}">
            ${isPending ? crewActionIcons.clock : otherProfileIcons.userPlus}
          </button>
        </div>`;
      }).join('') : '<div class="empty">No matching people to add.</div>'}
    </div>
  </div>`;
}

function createCrewPage() {
  const draft = getCrewDraft();
  const term = String(draft.search || '').trim().toLowerCase();
  const availablePeople = crewPeople.filter(p => crewPersonId(p) !== 'ansh-kapadia');
  const filteredPeople = availablePeople.filter(p => {
    if (!term) return true;
    const h = p.handle ? p.handle.toLowerCase() : '';
    const r = p.role ? p.role.toLowerCase() : '';
    return p.name.toLowerCase().includes(term) || h.includes(term) || r.includes(term);
  });
  const selectedMembers = draft.memberIds.map(resolveCrewMemberObj);
  const canCreate = Boolean(String(draft.name || '').trim()) && selectedMembers.length > 0;

  return `<div class="create-crew-screen">
    <header class="pf-header pf-header-56">
      <button class="pf-icon-btn" type="button" data-action="back" aria-label="Cancel new crew">
        ${TRUSS_ICONS.arrowLeft}
      </button>
      <h1>New Crew</h1>
      <button class="cc-create-btn" type="button" data-action="submit-create-crew" ${canCreate ? '' : 'disabled'}>Create</button>
      ${screenLoadingBar('nav')}
    </header>

    <div class="cc-body">
      <section class="cc-subject-card">
        <div class="cc-photo-row">
          <label class="cc-photo-picker" for="crew-photo-input" aria-label="Choose crew photo">
            <img id="cc-photo-preview" src="${esc(draft.photo || crewPhotoPresets[0])}" alt="Crew photo">
            <span class="cc-photo-cam" aria-hidden="true">${editProfileIcons.camera}</span>
          </label>
          <input id="crew-photo-input" type="file" accept="image/*" hidden>
          <div class="cc-name-wrap">
            <label for="crew-name-input">Crew name</label>
            <input id="crew-name-input" type="text" maxlength="48" value="${esc(draft.name)}" placeholder="e.g. Main Stage Rigging" autocomplete="off">
          </div>
        </div>

        <div class="cc-preset-strip" aria-label="Quick crew photo presets">
          ${crewPhotoPresets.map((src, i) => `<button class="cc-preset-thumb ${draft.photo === src ? 'active' : ''}" type="button" data-action="create-crew-pick-photo" data-src="${esc(src)}" aria-label="Preset photo ${i + 1}"><img src="${esc(src)}" alt=""></button>`).join('')}
        </div>

        <div class="cc-field">
          <label for="crew-desc-input">Crew info</label>
          <textarea id="crew-desc-input" rows="2" maxlength="160" placeholder="What this crew does (info &amp; direct connect only)">${esc(draft.description)}</textarea>
        </div>

        <div class="cc-field">
          <label for="crew-loc-input">Base location</label>
          <input id="crew-loc-input" type="text" maxlength="60" value="${esc(draft.location)}" placeholder="City or venue hub">
        </div>
      </section>

      <section class="cc-selected-strip" aria-label="Selected crew members">
        <div class="cc-sec-head">
          <h2>Members added</h2>
          <span id="cc-selected-count">${selectedMembers.length} selected</span>
        </div>
        <div class="cc-selected-avatars" id="cc-selected-avatars">
          ${selectedMembers.length
            ? selectedMembers.map(m => `<button class="cc-sel-pill" type="button" data-action="create-crew-remove-member" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.name)}">
                <span class="cc-sel-ava">${m.avatar ? `<img src="${esc(m.avatar)}" alt="">` : `<span>${esc(initials(m.name))}</span>`}<em>×</em></span>
                <small>${esc(m.name.split(/\s+/)[0])}</small>
              </button>`).join('')
            : '<p class="cc-sel-empty">Tap crew members below to add them</p>'}
        </div>
      </section>

      <section class="cc-members-picker">
        <div class="cc-search-box">
          ${disciplineIcons.search}
          <input id="crew-member-search" type="search" enterkeyhint="search" value="${esc(draft.search)}" placeholder="Search people by name, @handle, or role" autocomplete="off">
        </div>
        <div class="cc-people-list" id="cc-people-list">
          ${filteredPeople.map((p, idx) => {
            const slug = crewPersonId(p);
            const selected = draft.memberIds.includes(slug);
            const sample = crewProfileSamples[idx % crewProfileSamples.length];
            const handle = p.handle ? normalizeHandle(p.handle) : `@${slug.replace(/-/g, '.')}`;
            const role = p.role || sample.role;
            return `<button class="cc-person-row ${selected ? 'selected' : ''}" type="button" data-action="create-crew-toggle-member" data-id="${esc(slug)}" aria-pressed="${selected}">
              <span class="cc-person-left">
                <span class="cc-person-avatar">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}">` : `<span>${esc(initials(p.name))}</span>`}</span>
                <span class="cc-person-copy">
                  <strong>${esc(p.name)}</strong>
                  <small>${esc(role)} · ${esc(handle)}</small>
                </span>
              </span>
              <span class="cc-check-circle ${selected ? 'checked' : ''}" aria-hidden="true">${selected ? otherProfileIcons.check : ''}</span>
            </button>`;
          }).join('')}
        </div>
      </section>
    </div>
  </div>`;
}

function crewsPage() {
  const allCrews = getAllCrewsList();
  const term = crewSearch.trim().toLowerCase();
  const filteredPeople = crewPeople.filter(person =>
    (!term || `${person.name} ${person.role || ''} crew production`.toLowerCase().includes(term)) &&
    (crewCategory !== 'Crews')
  );
  const filteredCrews = allCrews.filter(crew =>
    (!term || `${crew.name} ${crew.location || ''} ${crew.description || ''}`.toLowerCase().includes(term)) &&
    (crewCategory !== 'People')
  );
  const countFor = category => category === 'Crews' ? allCrews.length : category === 'People' ? crewPeople.length : allCrews.length + crewPeople.length;
  const normalizedTab = crewCategory === 'Circle' ? 'Crews' : crewCategory === 'Crew' ? 'People' : crewCategory;
  const tabs = ['All', 'Crews', 'People'].map(category => `<button class="${normalizedTab === category ? 'active' : ''}" data-crew-category="${category}" aria-pressed="${normalizedTab === category}">${category}<span>${countFor(category)}</span></button>`).join('');

  const crewCards = filteredCrews.map(crew => {
    const memberCount = Math.max((crew.memberIds || []).length, Number(crew.memberCount) || 0);
    return `<button class="crew-circle-card" data-page="circle" data-id="${esc(crew.id)}" aria-label="Open ${esc(crew.name)} crew">
      <span class="crew-circle-avatar">
        <img src="${esc(crew.photo || crewPhotoPresets[0])}" alt="${esc(crew.name)}">
      </span>
      <span class="crew-circle-title">${esc(crew.name)}</span>
      <small class="crew-circle-count">${memberCount} ${memberCount === 1 ? 'member' : 'members'}</small>
    </button>`;
  }).join('');

  const personCards = filteredPeople.map(person => `<button class="people-card" data-page="crew-person" data-id="${esc(crewPersonId(person))}" aria-label="View ${esc(person.name)}'s profile">
    <span class="people-portrait tone-${crewPeople.indexOf(person) % 6}">${person.image ? `<img src="${esc(person.image)}" alt="">` : `<span>${esc(initials(person.name))}</span>`}
      <span class="people-name">${esc(person.name)}</span>${person.online ? '<span class="people-status online" aria-label="Available now"></span>' : ''}
    </span>
  </button>`).join('');

  const showCrewsSection = normalizedTab !== 'People' && filteredCrews.length > 0;
  const showPeopleSection = normalizedTab !== 'Crews' && filteredPeople.length > 0;
  const hasResults = showCrewsSection || showPeopleSection;

  return `<header class="crews-topbar ${crewSearchOpen ? 'search-open' : ''}">
      ${crewSearchOpen
        ? `<div class="crews-inline-search">
            <span class="crews-search-icon" aria-hidden="true">${disciplineIcons.search}</span>
            <input id="crew-search" type="search" enterkeyhint="search" value="${esc(crewSearch)}" placeholder="Search crews, event roles, or names" aria-label="Search crews, event roles, and names" autocomplete="off">
            <button class="crews-search-close" type="button" data-action="close-crew-search" aria-label="Close search">×</button>
          </div>`
        : `<h1>Crew &amp; Circles</h1>
          <div class="crews-topbar-actions">
            <button class="crews-search-trigger" type="button" data-action="open-crew-search" aria-label="Search crews and people">${disciplineIcons.search}</button>
            <button class="cc-open-btn" type="button" data-action="open-create-crew">${editProfileIcons.plusSmall}<span>New Crew</span></button>
          </div>`}
    </header>
    <div class="people-tabs" role="group" aria-label="Directory type">${tabs}</div>
    ${hasResults ? `
      ${showCrewsSection ? `<div class="crews-sub-label">Crews (${filteredCrews.length})</div><div class="crews-circle-grid">${crewCards}</div>` : ''}
      ${showPeopleSection ? `<div class="crews-sub-label">People (${filteredPeople.length})</div><div class="people-grid">${personCards}</div>` : ''}
    ` : '<div class="empty people-empty">No matches found. Try a different name or category.</div>'}
    <div class="people-directory-note">Create a crew with members and connect directly via Instagram, WhatsApp, or Mail.</div>`;
}

const otherProfileIcons = {
  back: TRUSS_ICONS.arrowLeft,
  share: TRUSS_ICONS.share2,
  check: TRUSS_ICONS.check,
  userPlus: TRUSS_ICONS.userPlus,
  checkCircle: TRUSS_ICONS.checkCircle,
  chevronDown: TRUSS_ICONS.chevronDown,
  chevronRight: TRUSS_ICONS.chevronRight,
  message: TRUSS_ICONS.messageCircle,
  bookmark: TRUSS_ICONS.bookmark,
  heart: TRUSS_ICONS.heart,
  pin: TRUSS_ICONS.mapPin,
  doc: TRUSS_ICONS.fileText,
  crew: TRUSS_ICONS.users,
  seal: TRUSS_ICONS.shieldCheck,
  download: TRUSS_ICONS.download,
  diamond: TRUSS_ICONS.diamond
};

const unfollowedCatalogItems = [
  {
    id: 'cat-sublevel2', col: 0, filter: 'Industrial Vaults', tab: 'catalog',
    badge: 'VERIFIED', badgeTone: 'light-dot', timePill: '2d ago',
    image: 'assets/vault-sublevel2.jpg', aspect: 'tall',
    title: 'Sub-Level 2 Concrete…', location: 'Greenpoint, Brooklyn • NY', locationOrange: true,
    note: 'Decommissioned printing cellar. Unbelievable natural',
    likes: 142, likedDefault: true, metric: '4.2s REV', targetPage: 'post', targetId: 'fp1'
  },
  {
    id: 'cat-jio-grid', col: 1, filter: 'Stage & Truss', tab: 'catalog',
    badge: 'SPEC SHEET', badgeTone: 'dark',
    image: 'assets/spec-blueprint.jpg', aspect: 'tall',
    title: 'Jio Arena Main Grid…', docLine: 'AutoCAD & RigCalc Log',
    likes: 89, likedDefault: true, metric: '12.4 kN', targetPage: 'post', targetId: 'fp8'
  },
  {
    id: 'cat-knockdown', col: 0, filter: 'Industrial Vaults', tab: 'catalog',
    badge: 'VENUE', badgeTone: 'light',
    image: 'assets/venue-1.png', aspect: 'medium',
    title: 'Knockdown Center…', location: 'Queens, NY',
    likes: 312, likedDefault: true, metric: '800 Cap', metricBold: true, targetPage: 'venue', targetId: 'v1'
  },
  {
    id: 'cat-echo4', col: 1, filter: 'Acoustics', tab: 'catalog',
    badge: 'VERIFIED SPOT', badgeTone: 'light-dot',
    image: 'assets/spec-acoustics.jpg', aspect: 'tall',
    title: 'Echo Chamber 04', location: 'Red Hook Pier 41 • NY', locationOrange: true,
    note: 'Modular acoustic absorption grid calibrated for sub-bass',
    likes: 204, likedDefault: true, metric: '98% Clarity', metricAccent: true, targetPage: 'post', targetId: 'fp5'
  },
  {
    id: 'cat-motor', col: 0, filter: 'Lighting Rigs', tab: 'catalog',
    badge: 'RIGGING', badgeTone: 'light',
    image: 'assets/post-sound-stage.jpg', aspect: 'short',
    title: 'Dual Chain Motor…', specLine: 'SPEC: CM Lodestar 1-Ton',
    likes: 78, likedDefault: false, metric: 'Verified Load', metricAccent: true, targetPage: 'post', targetId: 'fp8'
  },
  {
    id: 'cat-redroom', col: 1, filter: 'Acoustics', tab: 'catalog',
    badge: 'SESSION', badgeTone: 'orange',
    image: 'assets/post-film-set.jpg', aspect: 'short',
    filmstrip: ['assets/home-feature.png', 'assets/post-sound-stage.jpg', 'assets/post-gallery-night.jpg', 'assets/venue-1.png'],
    title: 'Red Room Acoustic…', specLine: 'Bushwick Soundworks', specBold: true,
    likes: 521, likedDefault: true, metric: 'Archived', metricBold: true, targetPage: 'post', targetId: 'fp3'
  }
];

const followedCatalogItems = [
  {
    id: 'cir-cistern', col: 0, filter: 'Industrial Vaults', tab: 'catalog', variant: 'circle-spot',
    badge: 'VERIFIED SPOT', badgeTone: 'dark-dot',
    image: 'assets/post-sound-stage.jpg', aspect: 'tall',
    mutualBadge: 'Co-verified with Vikram M.',
    title: 'The Sub-Level Cistern', subtitle: 'Greenpoint, Brooklyn • 1,200 cap',
    leftMetric: 'SPAN: 28.4M', likes: 482, targetPage: 'post', targetId: 'fp1'
  },
  {
    id: 'cir-archway', col: 1, filter: 'Acoustics', tab: 'catalog', variant: 'circle-spot',
    badge: 'ACOUSTICS', badgeTone: 'dark',
    image: 'assets/spec-acoustics.jpg', aspect: 'square',
    title: 'The Sound Archway', subtitle: 'Bushwick, NY • RT60: 0.42s',
    leftMetric: '98.4% CLARITY', leftAccent: true, likes: 312, targetPage: 'post', targetId: 'fp5'
  },
  {
    id: 'cir-groundrig', col: 0, filter: 'Load Specs', tab: 'catalog', variant: 'circle-spec',
    specCode: 'SPEC #094', title: 'Dual Array Ground Rig',
    loadFactor: 'LOAD FACTOR: 1,850 KG',
    image: 'assets/spec-blueprint.jpg',
    footerLeft: 'Rigging Vector', downloads: 129, targetPage: 'post', targetId: 'fp8'
  },
  {
    id: 'cir-atrium', col: 1, filter: 'Stage & Truss', tab: 'catalog', variant: 'circle-spot',
    badge: 'KNOCKDOWN CTR', badgeTone: 'white',
    image: 'assets/venue-1.png', aspect: 'tall',
    crewStamp: 'Crew: Rahul S., Ansh K.',
    title: 'Main Atrium Rig',
    leftMetric: 'GRID H: 11.2M', likes: 641, targetPage: 'venue', targetId: 'v1'
  }
];

const curatedCatalogItems = [
  {
    id: 'cur-1', col: 0, filter: 'Industrial Vaults', tab: 'curated',
    badge: 'VERIFIED SPOT', badgeTone: 'light-dot',
    image: 'assets/post-design-studio.jpg', aspect: 'tall',
    title: 'FigCom Jamming Loft', location: 'Bengaluru, Karnataka', locationOrange: true,
    note: 'Open studio daylight grid configured for 90 designers',
    likes: 142, likedDefault: true, metric: '4.9 Rated', targetPage: 'post', targetId: 'fp1'
  },
  {
    id: 'cur-2', col: 1, filter: 'Acoustics', tab: 'curated',
    badge: 'ACOUSTICS', badgeTone: 'dark',
    image: 'assets/post-gallery-night.jpg', aspect: 'square',
    title: 'Terracotta & Light Loft', location: 'Ballard Estate, Mumbai', locationOrange: true,
    note: 'Warm tungsten timber gallery with low-reverb baffle walls',
    likes: 218, likedDefault: true, metric: '96% Clarity', metricAccent: true, targetPage: 'post', targetId: 'fp5'
  },
  {
    id: 'cur-3', col: 0, filter: 'Stage & Truss', tab: 'curated',
    badge: 'SPEC SHEET', badgeTone: 'dark',
    image: 'assets/spec-blueprint.jpg', aspect: 'square',
    title: 'Modular Stage Build 04', docLine: 'Rigging & Truss Plot',
    likes: 178, likedDefault: true, metric: '14.2 kN', targetPage: 'post', targetId: 'fp8'
  },
  {
    id: 'cur-4', col: 1, filter: 'Load Specs', tab: 'curated',
    badge: 'VENUE', badgeTone: 'light',
    image: 'assets/home-photo-1.png', aspect: 'tall',
    title: 'Innovation Park Spot', location: 'IIT Delhi • New Delhi',
    likes: 89, likedDefault: true, metric: '400 Cap', metricBold: true, targetPage: 'venue', targetId: 'v2'
  }
];

function renderMasonryCard(item, followedMode) {
  const isSaved = savedCatalogItems.has(item.id);
  const cardLocation = cleanLocation(item.location || item.subtitle || item.docLine || 'Mumbai, India');

  if (followedMode && item.variant === 'circle-spec') {
    return `<article class="op-card op-card-spec" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
      <div class="op-spec-head">
        <div class="op-spec-head-top">
          <span class="op-spec-code">${esc(item.specCode)}</span>
          <span class="op-spec-seal" aria-hidden="true">${otherProfileIcons.seal}</span>
        </div>
        <h4>${esc(item.title)}</h4>
        <p>${esc(item.loadFactor)}</p>
      </div>
      <div class="op-spec-media"><img src="${esc(item.image)}" alt="${esc(item.title)}"></div>
      <div class="op-spec-foot">
        <span class="op-card-loc">${otherProfileIcons.pin}<span>${esc(cleanLocation(item.footerLeft || 'Mumbai'))}</span></span>
        <strong>${otherProfileIcons.download}${esc(item.downloads)}</strong>
      </div>
    </article>`;
  }

  if (followedMode && item.variant === 'circle-spot') {
    return `<article class="op-card op-card-circle" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
      <div class="op-card-media ${esc(item.aspect || 'tall')}">
        <img src="${esc(item.image)}" alt="${esc(item.title)}">
        <button class="op-card-bookmark dark ${isSaved ? 'saved' : ''}" type="button" data-action="toggle-catalog-save" data-id="${esc(item.id)}" aria-label="Save item">${otherProfileIcons.bookmark}</button>
      </div>
      <div class="op-card-body">
        ${item.mutualBadge ? `<div class="op-mutual-badge">${otherProfileIcons.crew}<span>${esc(item.mutualBadge)}</span></div>` : ''}
        ${item.crewStamp ? `<div class="op-crew-stamp">${otherProfileIcons.diamond}<span>${esc(item.crewStamp)}</span></div>` : ''}
        <h3>${esc(item.title)}</h3>
        <div class="op-card-foot">
          <p class="op-card-loc">${otherProfileIcons.pin}<span>${esc(cardLocation)}</span></p>
        </div>
      </div>
    </article>`;
  }

  return `<article class="op-card op-card-discover" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
    <div class="op-card-media ${esc(item.aspect || 'tall')}">
      <img src="${esc(item.image)}" alt="${esc(item.title)}">
      <button class="op-card-bookmark light ${isSaved ? 'saved' : ''}" type="button" data-action="toggle-catalog-save" data-id="${esc(item.id)}" aria-label="Save item">${otherProfileIcons.bookmark}</button>
    </div>
    ${item.filmstrip ? `<div class="op-filmstrip">${item.filmstrip.map((src, i) => `<img src="${esc(src)}" alt="Frame ${i + 1}">`).join('')}</div>` : ''}
    <div class="op-card-body">
      <h3>${esc(item.title)}</h3>
      ${item.note ? `<p class="op-card-note">${esc(item.note)}</p>` : ''}
      <div class="op-card-foot">
        <p class="op-card-loc">${otherProfileIcons.pin}<span>${esc(cardLocation)}</span></p>
      </div>
    </div>
  </article>`;
}

function renderOtherProfilePage(profile) {
  const followed = Boolean(profile.following);
  const stats = profile.stats || { spots: '42', followers: '3.4k', following: '582', mutuals: '21', curated: '18' };
  const baseItems = followed ? followedCatalogItems : unfollowedCatalogItems;
  const catOptions = ['All', ...Array.from(new Set(baseItems.map(i => i.category || i.tag).filter(Boolean)))];
  const placeOptions = ['All Places', ...Array.from(new Set([...(Array.isArray(profile.locations) ? profile.locations : [profile.city || 'Mumbai']), ...baseItems.map(i => i.location)].map(cleanLocation).filter(Boolean)))];
  const oTerm = String(otherProfileSearchQuery || '').trim().toLowerCase();
  const displayItems = baseItems.filter(item => {
    const itemCat = item.category || item.tag || '';
    const itemLoc = cleanLocation(item.location || profile.city || '');
    if (otherProfileCategoryFilter !== 'All' && itemCat !== otherProfileCategoryFilter) return false;
    if (otherProfilePlaceFilter !== 'All Places' && itemLoc !== otherProfilePlaceFilter) return false;
    if (oTerm && !`${item.title || ''} ${item.sub || ''} ${itemCat} ${itemLoc}`.toLowerCase().includes(oTerm)) return false;
    return true;
  });
  const hasOtherFilter = otherProfileCategoryFilter !== 'All' || otherProfilePlaceFilter !== 'All Places';
  const col1 = displayItems.filter((item, idx) => (item.col !== undefined ? item.col === 0 : idx % 2 === 0));
  const col2 = displayItems.filter((item, idx) => (item.col !== undefined ? item.col === 1 : idx % 2 === 1));
  const disciplineTags = Array.from(new Set(
    (Array.isArray(profile.disciplines) && profile.disciplines.length
      ? profile.disciplines
      : [profile.role || 'Event Designer', 'Event Production', 'Lighting & Sound']
    ).filter(Boolean)
  ));
  const locationList = Array.from(new Set(
    (Array.isArray(profile.locations) && profile.locations.length
      ? profile.locations
      : [profile.city || 'Mumbai']
    ).map(cleanLocation).filter(Boolean)
  ));

  return `<div class="other-profile-screen ${followed ? 'is-followed' : 'is-unfollowed'}">
    <header class="op-topbar">
      <div class="op-topbar-left">
        <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">${TRUSS_ICONS.arrowLeft}</button>
      </div>
      <div class="op-topbar-actions">
        <button class="op-icon-btn ${otherProfileSearchOpen ? 'active' : ''}" type="button" data-action="toggle-other-profile-search" aria-label="Search this profile">${disciplineIcons.search}</button>
        <button class="op-icon-btn" type="button" data-action="share-other-profile" data-name="${esc(profile.name)}" data-handle="${esc(normalizeHandle(profile.handle))}" data-route="${esc(profile.shareRoute || 'crew-person')}" data-id="${esc(profile.id)}" aria-label="Share profile">${TRUSS_ICONS.share2}</button>
      </div>
    </header>

    ${otherProfileSearchOpen ? `<div class="profile-inline-search op-inline-search">
      ${disciplineIcons.search}
      <input id="other-profile-search" type="search" value="${esc(otherProfileSearchQuery)}" placeholder="Search ${esc(profile.name)}’s posts &amp; projects..." autocomplete="off">
      ${otherProfileSearchQuery ? '<button type="button" data-action="clear-other-profile-search" aria-label="Clear search">×</button>' : ''}
    </div>` : ''}
    ${otherProfileSearchOpen && oTerm ? (() => {
      const normH = normalizeHandle(profile.handle);
      const fName = String(profile.name || '').trim().toLowerCase().split(/\s+/)[0];
      const matches = state.feedPosts.filter(p => {
        const belongs = normalizeHandle(p.handle) === normH || String(p.author || '').trim().toLowerCase().startsWith(fName);
        const hay = `${p.title || ''} ${p.body || ''} ${p.category || ''} ${p.location || ''}`.toLowerCase();
        return belongs && hay.includes(oTerm);
      });
      return `<div class="profile-live-results" role="region" aria-label="Search results">
        <div class="plr-head">Matching posts &amp; projects (${matches.length})</div>
        ${matches.length ? matches.map(item => `<button class="plr-row" type="button" data-page="post" data-id="${esc(item.id)}">
          <span class="plr-thumb">${item.image ? `<img src="${esc(item.image)}" alt="">` : ''}</span>
          <span class="plr-copy">
            <strong>${esc(item.title || 'Untitled')}</strong>
            <small>${item.kind === 'post' ? 'Post' : 'Project'} · ${esc((item.body || '').slice(0, 64))}</small>
          </span>
        </button>`).join('') : '<div class="plr-empty">No posts or projects match “' + esc(otherProfileSearchQuery) + '”.</div>'}
      </div>`;
    })() : ''}

    <section class="op-identity">
      <div class="op-user-row">
        <div class="op-avatar-wrap">
          <div class="op-avatar-circle">${profile.avatar ? `<img src="${esc(profile.avatar)}" alt="${esc(profile.name)}">` : `<span>${esc(initials(profile.name))}</span>`}</div>
        </div>
        <div class="op-user-meta">
          <h2>${esc(profile.name)}</h2>
          <p class="op-handle">${esc(normalizeHandle(profile.handle))}</p>
          <div class="profile-tags-row" aria-label="Disciplines">
            ${disciplineTags.map(tag => `<span class="profile-discipline-pill">${esc(tag)}</span>`).join('')}
          </div>
        </div>
      </div>

      <p class="op-bio">${profile.bioHtml || esc(profile.bio)}</p>

      <div class="profile-locations-row" aria-label="Locations">
        ${locationList.map(loc => `<span class="profile-loc-chip">${otherProfileIcons.pin}<span>${esc(loc)}</span></span>`).join('')}
      </div>

      <div class="op-metrics-card ${followed ? 'four-col' : 'three-col'}">
        <div class="op-metric"><strong>${esc(stats.spots)}</strong><span>Works Shared</span></div>
        <div class="op-metric"><strong>${esc(stats.followers)}</strong><span>Followers</span></div>
        <div class="op-metric"><strong>${esc(stats.following)}</strong><span>Following</span></div>
        ${followed ? `<div class="op-metric op-metric-mutuals"><strong>${esc(stats.mutuals)}</strong><span>Mutuals</span></div>` : ''}
      </div>

      ${followed ? `<button class="op-mutual-strip" type="button" data-page="crews" aria-label="View mutual connections">
        <span class="op-mutual-left">
          <span class="op-micro-avatars" aria-hidden="true">
            <img src="assets/avatar-aarav.jpg" alt="">
            <img src="assets/avatar-rohan.jpg" alt="">
            <img src="assets/avatar-pooja.jpg" alt="">
          </span>
          <span class="op-mutual-text">Followed by ${profile.mutualNames || '<strong>Vikram Malhotra</strong>, <strong>Rahul</strong> &amp; 19 crew'}</span>
        </span>
        <span class="op-mutual-chevron" aria-hidden="true">${otherProfileIcons.chevronRight}</span>
      </button>` : ''}

      <div class="op-actions">
        <div class="op-circle-menu-wrap ${otherProfileCircleMenuOpen ? 'open' : ''}">
          ${followed ? `
            <button class="op-follow-pill in-circle" type="button" data-action="toggle-other-circle-menu" aria-expanded="${Boolean(otherProfileCircleMenuOpen)}" aria-haspopup="menu">
              <span>Following</span>
              <span class="op-chevron-down" aria-hidden="true">${otherProfileIcons.chevronDown}</span>
            </button>
            ${otherProfileCircleMenuOpen ? `<div class="op-circle-dropdown" role="menu">
              <button class="op-circle-opt danger" type="button" role="menuitem" data-action="${esc(profile.followAction || 'follow-crew-person')}" data-id="${esc(profile.id)}">
                ${TRUSS_ICONS.userMinus}<span>Unfollow</span>
              </button>
              <button class="op-circle-opt" type="button" role="menuitem" data-action="add-person-to-new-crew" data-id="${esc(profile.id)}" data-name="${esc(profile.name)}">
                ${TRUSS_ICONS.users}<span>Add to group</span>
              </button>
            </div>` : ''}
          ` : `
            <button class="op-follow-pill" type="button" data-action="${esc(profile.followAction || 'follow-crew-person')}" data-id="${esc(profile.id)}">
              <span>Follow</span>
            </button>
          `}
        </div>
        <button class="op-connect-pill" type="button" data-action="open-connect-modal" data-id="${esc(profile.id)}" data-name="${esc(profile.name)}" data-handle="${esc(normalizeHandle(profile.handle))}" data-avatar="${esc(profile.avatar || '')}">
          <span>Connect</span>
        </button>
      </div>
    </section>

    <section class="op-portfolio-section" aria-label="Portfolio and posts">
      ${(() => {
        const normHandle = normalizeHandle(profile.handle);
        const firstName = String(profile.name || '').trim().toLowerCase().split(/\s+/)[0];
        const matchedPosts = state.feedPosts.filter(p =>
          normalizeHandle(p.handle) === normHandle
          || String(p.author || '').trim().toLowerCase().startsWith(firstName)
        );
        const personPosts = matchedPosts.length ? matchedPosts : [
          {
            id: `sample-post-${profile.id}`,
            title: `${profile.role || 'Stage'} Build Notes`,
            body: `Sharing behind-the-scenes lighting tests and acoustic rig layout from our latest production in ${locationList[0] || 'Mumbai'}.`,
            image: 'assets/post-sound-stage.jpg',
            location: locationList[0] || 'Mumbai',
            time: 'Oct 2026',
            tag: 'Idea',
            targetPage: 'post',
            targetId: 'fp3'
          }
        ];
        return `<div class="up-segmented op-work-tabs" role="tablist" aria-label="Creator works">
          <button class="up-seg-btn ${otherProfileWorkTab === 'projects' ? 'active' : ''}" type="button" data-action="set-other-work-tab" data-value="projects" role="tab" aria-selected="${otherProfileWorkTab === 'projects'}">
            <span>Projects</span><em>${displayItems.length}</em>
          </button>
          <button class="up-seg-btn ${otherProfileWorkTab === 'posts' ? 'active' : ''}" type="button" data-action="set-other-work-tab" data-value="posts" role="tab" aria-selected="${otherProfileWorkTab === 'posts'}">
            <span>Posts</span><em>${personPosts.length}</em>
          </button>
        </div>
        <div class="op-portfolio-head">
          <div>
            <h2>${otherProfileWorkTab === 'posts' ? 'Posts' : 'Portfolio'}</h2>
            <span>${otherProfileWorkTab === 'posts' ? `${personPosts.length} ${personPosts.length === 1 ? 'post' : 'posts'}` : `${displayItems.length} works`}</span>
          </div>
          ${otherProfileWorkTab === 'projects' ? `<button class="profile-filter-trigger ${hasOtherFilter || otherProfileFilterOpen ? 'active' : ''}" type="button" data-action="toggle-other-profile-filter" aria-expanded="${otherProfileFilterOpen}">
            ${TRUSS_ICONS.listFilter}
            <span>Filter${hasOtherFilter ? ' •' : ''}</span>
          </button>` : ''}
        </div>
        ${otherProfileWorkTab === 'posts' ? `<div class="up-cards-stack">
          ${personPosts.map(p => ownSpotCard({
            id: p.id,
            badge: p.kind === 'post' ? (p.tag || 'Post') : 'Post',
            image: p.image || (p.images && p.images[0]) || 'assets/post-design-studio.jpg',
            title: p.title || 'Update',
            excerpt: p.body || '',
            location: p.location || locationList[0] || 'Mumbai',
            time: p.time || 'Oct 2026',
            targetPage: 'post',
            targetId: p.targetId || p.id
          })).join('')}
        </div>` : `${otherProfileFilterOpen ? `<div class="profile-filter-panel">
          <div class="pfp-group">
            <span class="pfp-label">Category</span>
            <div class="pfp-pills">
              ${catOptions.map(cat => `<button class="up-subcat-pill ${otherProfileCategoryFilter === cat ? 'active' : ''}" type="button" data-action="set-other-cat-filter" data-value="${esc(cat)}">${esc(cat)}</button>`).join('')}
            </div>
          </div>
          <div class="pfp-group">
            <span class="pfp-label">Place / Location</span>
            <div class="pfp-pills">
              ${placeOptions.map(loc => `<button class="up-subcat-pill ${otherProfilePlaceFilter === loc ? 'active' : ''}" type="button" data-action="set-other-place-filter" data-value="${esc(loc)}">${esc(loc)}</button>`).join('')}
            </div>
          </div>
        </div>` : ''}
        <div class="op-masonry-grid">
          <div class="op-masonry-col">${col1.map(item => renderMasonryCard(item, followed)).join('')}</div>
          <div class="op-masonry-col">${col2.map(item => renderMasonryCard(item, followed)).join('')}</div>
        </div>`}`;
      })()}
    </section>
  </div>`;
}

function crewPersonPage() {
  const person = crewPeople.find(item => crewPersonId(item) === selectedId);
  if (!person) return '<div class="empty">This profile is no longer available.</div>';
  const personIndex = crewPeople.indexOf(person);
  const sample = crewProfileSamples[personIndex % crewProfileSamples.length];
  const slug = crewPersonId(person);
  const following = state.following.includes(`crew-${slug}`);
  const role = person.role || sample.role;
  const city = person.city || sample.city;
  const handle = person.handle ? normalizeHandle(person.handle) : `@${slug.replace(/-/g, '.')}`;
  const rawBioHtml = person.bioHtml || esc(person.bio || sample.bio);
  const cleanBioHtml = String(rawBioHtml).replace(/\s*•\s*[^•<]+$/, '');
  const extraRolePool = Array.isArray(person.interests) && person.interests.length
    ? person.interests.slice(0, 2)
    : (Array.isArray(sample.interests) ? sample.interests.slice(0, 2) : ['Stage Production']);
  const secondaryCity = city.toLowerCase().includes('mumbai') ? 'Bengaluru' : 'Mumbai';
  return renderOtherProfilePage({
    id: slug,
    followAction: 'follow-crew-person',
    shareRoute: 'crew-person',
    name: person.name,
    handle,
    role,
    disciplines: [role, ...extraRolePool],
    city,
    locations: [city, secondaryCity],
    avatar: person.image || '',
    contacts: getPersonContacts(person),
    bioHtml: cleanBioHtml,
    stats: person.stats || {
      spots: String(18 + (personIndex * 5) % 30),
      followers: `${(1.2 + (personIndex % 7) * 0.4).toFixed(1)}k`,
      following: String(210 + personIndex * 23),
      mutuals: String(8 + (personIndex * 3) % 18),
      curated: String(9 + (personIndex * 2) % 12)
    },
    mutualNames: person.mutualNames || '<strong>Vikram Malhotra</strong>, <strong>Rahul</strong> &amp; 14 crew',
    following
  });
}

function ticketPreviewPage() {
  const event = state.events.find(item => item.id === selectedId);
  if (!event) return '<div class="empty">This event is no longer available.</div>';
  const reservation = state.reservations.find(item => item.eventId === event.id);
  if (reservation) return `${backButton('Event')}<div class="page-heading"><h1>Demo reservation</h1><p>${esc(event.title)}</p></div><div class="ticket-card"><span>PREVIEW ONLY</span><h2>${esc(event.title)}</h2><p>${esc(event.date)} · ${esc(event.venue)}</p><strong>${esc(reservation.quantity)} spot${reservation.quantity === 1 ? '' : 's'}</strong><small>No payment was taken. This is not a ticket.</small></div><button class="secondary-button wide" data-page="event" data-id="${esc(event.id)}">Back to event</button>`;
  return `${backButton('Event')}<div class="page-heading"><h1>Reserve a demo spot</h1><p>${esc(event.title)} · ${esc(event.date)}</p></div>
    <div class="detail-panel"><div class="detail-row"><span>Venue</span><b>${esc(event.venue)}</b></div><div class="detail-row"><span>Displayed price</span><b>${esc(event.price)}</b></div><div class="detail-row"><span>Availability</span><b>${esc(event.spots)}</b></div></div>
    <div class="notice">Preview only: no ticket is issued and no payment or reservation is made with an organizer.</div>
    <form id="ticket-form"><input type="hidden" name="eventId" value="${esc(event.id)}"><div class="field"><label for="quantity">Number of demo spots</label><select id="quantity" name="quantity"><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></div><button class="primary-button wide" type="submit">Save demo reservation</button></form>`;
}

function filterSheet() {
  const cities = ['All locations', 'Delhi', 'Bengaluru', 'Mumbai'];
  const sorts = ['Relevance', 'Name A–Z'];
  return `<div class="filter-overlay"><section class="filter-sheet" role="dialog" aria-modal="true" aria-labelledby="filter-title"><div class="sheet-handle"></div><div class="subsection-heading"><h2 id="filter-title">Filter & sort</h2><button data-action="close-filters" aria-label="Close filters">×</button></div>
    <h3>Location</h3><div class="option-chips">${cities.map(city => `<button class="${searchCity === city ? 'active' : ''}" data-filter-city="${esc(city)}">${esc(city)}</button>`).join('')}</div>
    <h3>Sort</h3><div class="option-chips">${sorts.map(sort => `<button class="${searchSort === sort ? 'active' : ''}" data-filter-sort="${esc(sort)}">${esc(sort)}</button>`).join('')}</div>
    <div class="filter-sheet-actions"><button class="secondary-button" data-action="reset-filters">Reset</button><button class="primary-button" data-action="apply-filters">Apply filters</button></div></section></div>`;
}

const authIcons = {
  back: TRUSS_ICONS.arrowLeft,
  google: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24Z"/><path fill="#FBBC05" d="M5.3 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l4-3.1Z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z"/></svg>',
  apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.4 1.1 8.5.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4-.1 0-2.5-.9-2.5-3.6ZM14.3 6.3c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z"/></svg>'
};

function splashPage() {
  return `<div class="auth-splash" data-action="auth-skip-splash" role="button" tabindex="0" aria-label="Continue to Truss sign in">
    <img class="auth-splash-bg" src="assets/post-sound-stage.jpg" alt="" aria-hidden="true">
    <div class="auth-splash-scrim" aria-hidden="true"></div>
    <div class="auth-splash-top">
      <span class="auth-splash-mark"><img src="assets/truss-mark.svg" alt="Truss"></span>
      <span class="auth-splash-edition">Live Production Network</span>
    </div>
    <div class="auth-splash-content">
      <span class="auth-splash-rule" aria-hidden="true"></span>
      <h1 class="auth-splash-title">TRUSS</h1>
      <p class="auth-splash-sub">Verified portfolios, stage credits, and production crews in one place.</p>
      <span class="auth-splash-enter">Enter Truss</span>
    </div>
  </div>`;
}

function loginPage() {
  return `<div class="auth-screen">
    <div class="auth-hero-art">
      <img src="assets/auth-hero.png" alt="Event professionals working behind the scenes">
    </div>
    <div class="auth-body">
      <div class="auth-heading">
        <h1>Sign in to Truss</h1>
        <p class="auth-subcopy">Your verified event portfolio, crew network, and live production credits in one place</p>
      </div>
      ${authState.error ? `<p class="auth-error-banner">${esc(authState.error)}</p>` : ''}
      <div class="auth-form">
        <div class="auth-fields-group">
          <div class="auth-field">
            <label for="auth-login-email">Email</label>
            <input id="auth-login-email" type="email" inputmode="email" enterkeyhint="next" autocapitalize="none" autocorrect="off" value="${esc(authState.email)}" placeholder="Enter email" autocomplete="email">
          </div>
          <div class="auth-field">
            <label for="auth-login-pass">Password</label>
            <input id="auth-login-pass" type="password" enterkeyhint="go" value="${esc(authState.password)}" placeholder="Enter password" autocomplete="current-password">
            <button class="auth-forgot-link" type="button" data-page="forgot-password">Forgot password?</button>
          </div>
        </div>
        <button class="auth-primary-btn orange" type="button" data-action="auth-login-submit">Log in</button>
        <div class="auth-social-group">
          <div class="auth-or-row"><span></span><em>or</em><span></span></div>
          <div class="auth-social-stack">
            <button class="auth-social-btn" type="button" data-action="auth-social-login" data-provider="Google">${authIcons.google}<span>Continue with Google</span></button>
            <button class="auth-social-btn" type="button" data-action="auth-social-login" data-provider="Apple">${authIcons.apple}<span>Continue with Apple</span></button>
          </div>
        </div>
        <p class="auth-switch-line">Don’t have an account? <button type="button" data-page="signup">Sign up</button></p>
      </div>
    </div>
  </div>`;
}

function signupPage() {
  return `<div class="auth-screen auth-pad-top">
    <button class="auth-back-circle" type="button" data-action="back" aria-label="Back to login">${authIcons.back}</button>
    <div class="auth-body">
      <div class="auth-heading">
        <h1>Create your Truss account</h1>
        <p class="auth-subcopy">Build your verified event portfolio and connect with production crews</p>
      </div>
      ${authState.error ? `<p class="auth-error-banner">${esc(authState.error)}</p>` : ''}
      <div class="auth-form">
        <div class="auth-field">
          <label for="auth-signup-name">Full Name</label>
          <input id="auth-signup-name" type="text" value="${esc(authState.fullName)}" placeholder="Enter Full Name">
        </div>
        <div class="auth-field">
          <label for="auth-signup-email">Email</label>
          <input id="auth-signup-email" type="email" value="${esc(authState.email)}" placeholder="Enter Email">
        </div>
        <div class="auth-field">
          <label for="auth-signup-pass">Password</label>
          <input id="auth-signup-pass" type="password" value="${esc(authState.password)}" placeholder="Enter Password">
        </div>
        <button class="auth-primary-btn orange" type="button" data-action="auth-signup-submit">Sign Up</button>
        <p class="auth-switch-line">Already have an account? <button type="button" data-page="login">Log In</button></p>
      </div>
    </div>
  </div>`;
}

function verifyEmailPage() {
  const emailShown = authState.email || 'ansh@truss.network';
  return `<div class="auth-screen auth-pad-top">
    <button class="auth-back-circle" type="button" data-action="back" aria-label="Go back">${authIcons.back}</button>
    <div class="auth-body">
      <div class="auth-heading">
        <h1>Verify Your Email Address</h1>
        <p>Enter the code we’ve sent by text to <strong>${esc(emailShown)}</strong></p>
      </div>
      <div class="auth-otp-row" role="group" aria-label="Verification code">
        ${authState.otp.map((digit, idx) => `<input class="auth-otp-box" type="text" inputmode="numeric" maxlength="1" data-otp-index="${idx}" value="${esc(digit)}" aria-label="Digit ${idx + 1}">`).join('')}
      </div>
      <div class="auth-resend-wrap">
        <span>Didn’t receive code?</span>
        <button type="button" data-action="auth-resend-otp">Resend code</button>
      </div>
      <button class="auth-primary-btn orange" type="button" data-action="auth-verify-submit">Verify</button>
    </div>
  </div>`;
}

function forgotPasswordPage() {
  return `<div class="auth-screen auth-pad-top">
    <button class="auth-back-circle" type="button" data-action="back" aria-label="Back to login">${authIcons.back}</button>
    <div class="auth-body">
      <div class="auth-heading">
        <h1>Forgot Your Password?</h1>
        <p>No worries! Enter your email, and we’ll send you a reset link.</p>
      </div>
      <div class="auth-form">
        <div class="auth-field">
          <label for="auth-forgot-email">Email</label>
          <input id="auth-forgot-email" type="email" value="${esc(authState.email)}" placeholder="Enter Email">
        </div>
        <button class="auth-primary-btn orange" type="button" data-action="auth-forgot-submit">Send Reset Link</button>
        <button class="auth-text-center-btn" type="button" data-page="login">Back to Login</button>
      </div>
    </div>
  </div>`;
}

function resetPasswordPage() {
  return `<div class="auth-screen auth-pad-top">
    <button class="auth-back-circle" type="button" data-action="back" aria-label="Go back">${authIcons.back}</button>
    <div class="auth-body">
      <div class="auth-heading">
        <h1>Reset Your Password</h1>
        <p>Enter a new password to regain access to your account.</p>
      </div>
      <div class="auth-form">
        <div class="auth-field">
          <label for="auth-reset-new">New Password</label>
          <input id="auth-reset-new" type="password" placeholder="Enter New Password">
        </div>
        <div class="auth-field">
          <label for="auth-reset-confirm">Confirm Password</label>
          <input id="auth-reset-confirm" type="password" placeholder="Enter Confirm Password">
        </div>
        <button class="auth-primary-btn orange" type="button" data-action="auth-reset-submit">Reset Password</button>
      </div>
    </div>
    ${authState.resetDone ? `<div class="auth-modal-backdrop">
      <div class="auth-modal-card" role="dialog" aria-modal="true" aria-labelledby="pw-changed-title">
        <h2 id="pw-changed-title">Password changed</h2>
        <p>Your password has been updated. You can now log in with your new credentials.</p>
        <button class="auth-primary-btn orange" type="button" data-action="auth-reset-done-login">Log In</button>
      </div>
    </div>` : ''}
  </div>`;
}

function notificationsPage() {
  return `<div class="notif-page-wrap">
    <header class="unified-page-header">
      <div class="uph-left">
        <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
          ${TRUSS_ICONS.arrowLeft}
        </button>
        <h1>Notifications</h1>
      </div>
      <div class="uph-right">
        ${state.notifications.length ? '<button class="text-action" type="button" data-action="clear-notifications" style="font-size:13px;font-weight:600;">Clear all</button>' : ''}
      </div>
    </header>
    <div class="notif-flat-list">
      ${state.notifications.length ? state.notifications.map(item => `
        <button class="notif-flat-row" type="button" data-page="${esc(item.page || 'notifications')}" data-id="${esc(item.targetId || '')}">
          <span class="notif-avatar-box" aria-hidden="true">
            ${item.avatar ? `<img src="${esc(item.avatar)}" alt="">` : bellIconSvg}
          </span>
          <div class="notif-copy">
            <p>${esc(item.text)}</p>
            <div class="notif-meta-row">
              ${item.type === 'credit-request' ? '<span class="notif-tag-credit">Credit request · Tap to review</span>' : ''}
              <span>${esc(item.time || 'Just now')}</span>
            </div>
          </div>
          ${item.unread ? '<span class="notif-unread-dot" aria-label="Unread"></span>' : ''}
        </button>
      `).join('') : '<div class="empty" style="margin-top:24px;">You’re all caught up.</div>'}
    </div>
  </div>`;
}

const settingsIcons = {
  backArrow: TRUSS_ICONS.arrowLeft,
  helpCircle: TRUSS_ICONS.helpCircle,
  shieldCheckFill: TRUSS_ICONS.shieldCheck,
  idBadge: TRUSS_ICONS.idCard,
  checkCircle: TRUSS_ICONS.checkCircle,
  qrHeading: TRUSS_ICONS.qrCode,
  lockSmall: TRUSS_ICONS.lock,
  hub: TRUSS_ICONS.network,
  bellActive: TRUSS_ICONS.bellRing,
  warningTriangle: TRUSS_ICONS.alertTriangle,
  banknote: TRUSS_ICONS.banknote,
  shieldLockFill: TRUSS_ICONS.shield,
  lockOutline: TRUSS_ICONS.lock,
  download: TRUSS_ICONS.download,
  shieldFooter: TRUSS_ICONS.shield
};

function settingsPage() {
  const s = state.settings;
  const trussVisibility = s.trussVisibility || 'Public';
  const visibilityNote = trussVisibility === 'Public'
    ? 'Anyone on Truss can discover your profile and portfolio.'
    : trussVisibility === 'Crew Only'
      ? 'Only members of your crews can view your profile.'
      : 'Only people in your circle can view your full profile.';
  const crewInviteAccess = s.callSheetAccess === 'Circle Only' ? 'My Circle Only' : 'Anyone';
  const userAvatar = state.profile.avatar || defaultUserAvatar;
  const userName = state.profile.name || 'Ansh Kapadia';
  const userRole = state.profile.primaryCategory || state.profile.role || 'Event Design & Experience';
  const userHandle = normalizeHandle(state.profile.handle || '@ansh.intent');

  const switchBtn = (id, label) => {
    const on = Boolean(s[id]);
    return `<button class="st-switch ${on ? 'on' : ''}" type="button" role="switch" aria-checked="${on}" data-action="toggle-setting" data-id="${esc(id)}" aria-label="${esc(label)}"><span></span></button>`;
  };

  return `<div class="settings-screen">
    <header class="unified-page-header">
      <div class="uph-left">
        <button class="pf-icon-btn" type="button" data-action="back" aria-label="Go back">
          ${TRUSS_ICONS.arrowLeft}
        </button>
        <h1>Settings</h1>
      </div>
      <div class="uph-right"></div>
    </header>

    <div class="st-clean-body">
      <section class="st-clean-group">
        <span class="st-clean-label">Account</span>
        <div class="st-clean-card">
          <div class="st-clean-profile">
            <div class="st-clean-profile-left">
              <img src="${esc(userAvatar)}" alt="${esc(userName)}">
              <div class="st-clean-profile-copy">
                <strong>${esc(userName)}</strong>
                <span>${esc(userHandle)} · ${esc(userRole)}</span>
              </div>
            </div>
            <button class="st-clean-edit-btn" type="button" data-page="edit-profile">Edit</button>
          </div>
          <button class="st-clean-row-btn" type="button" data-page="primary-discipline">
            <span class="st-clean-row-left">
              ${TRUSS_ICONS.briefcase}
              <span class="st-clean-row-copy">
                <strong>Category &amp; Skills</strong>
                <small>${esc(userRole)}</small>
              </span>
            </span>
          </button>
        </div>
      </section>

      <section class="st-clean-group">
        <span class="st-clean-label">Privacy &amp; Visibility</span>
        <div class="st-clean-card">
          <div class="st-truss-block">
            <strong class="st-field-label">Profile Visibility</strong>
            <p class="st-field-desc">${esc(visibilityNote)}</p>
            <div class="st-seg-row three-col" role="radiogroup" aria-label="Profile Visibility">
              ${['Public', 'Circle Only', 'Crew Only'].map(opt => `<button class="st-seg-btn ${trussVisibility === opt ? 'active' : ''}" type="button" role="radio" aria-checked="${trussVisibility === opt}" data-action="set-truss-visibility" data-value="${esc(opt)}">${esc(opt)}</button>`).join('')}
            </div>
          </div>

          <div class="st-callsheet-block">
            <span class="st-callsheet-label">Who can add me to a crew</span>
            <div class="st-seg-row two-col" role="radiogroup" aria-label="Who can add me to a crew">
              ${[['Anyone', 'Any Verified Lead'], ['My Circle Only', 'Circle Only']].map(([label, val]) => `<button class="st-seg-btn large ${crewInviteAccess === label ? 'active' : ''}" type="button" role="radio" aria-checked="${crewInviteAccess === label}" data-action="set-call-sheet-access" data-value="${esc(val)}">${esc(label)}</button>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="st-clean-group">
        <span class="st-clean-label">Notifications</span>
        <div class="st-clean-card">
          <div class="st-toggle-row first">
            <div class="st-toggle-copy">
              <strong>Project Credits &amp; Activity</strong>
              <small>Credit requests, comments, and saves on your work</small>
            </div>
            ${switchBtn('notifications', 'Project Credits and Activity Notifications')}
          </div>
          <div class="st-toggle-row">
            <div class="st-toggle-copy">
              <strong>Crew Invites &amp; Join Requests</strong>
              <small>When someone asks to join your crew or adds you</small>
            </div>
            ${switchBtn('crewAlerts', 'Crew Invites and Join Requests')}
          </div>
        </div>
      </section>

      <section class="st-clean-group">
        <span class="st-clean-label">Support &amp; Session</span>
        <div class="st-clean-card">
          <button class="st-clean-row-btn first" type="button" data-action="settings-help">
            <span class="st-clean-row-left">
              ${TRUSS_ICONS.helpCircle}
              <span class="st-clean-row-copy">
                <strong>Help &amp; Feedback</strong>
                <small>Report an issue or share suggestions</small>
              </span>
            </span>
          </button>
          <button class="st-clean-row-btn danger" type="button" data-action="logout-terminals">
            <span class="st-clean-row-left">
              ${TRUSS_ICONS.logOut}
              <span class="st-clean-row-copy">
                <strong>Sign Out</strong>
                <small>Log out of your Truss account on this device</small>
              </span>
            </span>
          </button>
        </div>
      </section>

      <button class="st-clean-minor-deactivate" type="button" data-action="archive-rigging-profile">${s.publicProfile !== false ? 'Deactivate Public Profile' : 'Reactivate Public Profile'}</button>

      <div class="st-proto-reset-wrap">
        <button class="st-proto-reset-btn" type="button" data-action="reset-prototype">
          ${TRUSS_ICONS.rotateCcw}
          <span>Reset Prototype</span>
        </button>
        <small>Prototype only · Restores profile bar, notifications &amp; default data</small>
      </div>
    </div>
  </div>`;
}

const views = {
  home, fields: fieldsPage, search: discovery, events: eventListing, event: eventDetail, map: mapPage,
  venues: venuesPage, venue: venueDetail, artists: artistsPage, artist: artistDetail,
  profile: profilePage, post: postPage,
  crews: crewsPage, circle: circlePage, 'crew-add-people': crewAddPeoplePage, 'create-crew': createCrewPage, 'crew-person': crewPersonPage, 'ticket-preview': ticketPreviewPage,
  splash: splashPage, login: loginPage, signup: signupPage, 'verify-email': verifyEmailPage, 'forgot-password': forgotPasswordPage, 'reset-password': resetPasswordPage,
  'edit-profile': editProfilePage, 'primary-discipline': primaryDisciplinePage,
  create: createChooserPage, 'create-project': createProjectDetailsPage, 'create-media': createHubPage, 'create-post-light': createLightPostPage, 'edit-entry': editEntryPage, 'create-details': createDetailsPage,
  'create-tag-people': createTagPeoplePage, 'create-event-dir': createEventDirectoryPage, 'create-prod-shift': createProductionShiftPage,
  'create-event': createEventPage, 'create-spot': createSpotPage, 'create-post': createPostPage,
  notifications: notificationsPage, settings: settingsPage
};

function render() {
  const stepPct = getStepBarProgress();
  currentRenderBarAnimate = navBarAnimate || page !== lastRenderedPage;
  currentStepFromPct = stepPct !== null ? (postFlowPages.has(lastRenderedPage) || (lastRenderedPage === 'primary-discipline' && disciplineReturnTarget === 'create-details') ? lastStepProgress : 0) : 0;
  const animClass = nextPageTransition;
  nextPageTransition = '';
  app.innerHTML = shell((views[page] || home)());
  document.body.dataset.screen = page;
  if (animClass) {
    const viewEl = app.querySelector('main.view');
    if (viewEl) {
      viewEl.classList.add(animClass);
      const clearAnim = () => viewEl.classList.remove(animClass);
      viewEl.addEventListener('animationend', clearAnim, { once: true });
      window.setTimeout(clearAnim, 850);
    }
  }
  navBarAnimate = false;
  lastRenderedPage = page;
  if (stepPct !== null) lastStepProgress = stepPct;
  else lastStepProgress = 0;
  if (splashTimer) {
    window.clearTimeout(splashTimer);
    splashTimer = null;
  }
  if (page === 'splash') {
    splashTimer = window.setTimeout(() => {
      if (page === 'splash') go('login');
    }, 1500);
  }
  if (page === 'home') {
    const activeChip = app.querySelector('.home-slider-header .home-filter.active');
    if (activeChip && typeof activeChip.scrollIntoView === 'function') {
      activeChip.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
    }
  }
}

function readImage(input) {
  return new Promise((resolve, reject) => {
    const file = input.files && input.files[0];
    if (!file) return resolve('');
    if (!file.type.startsWith('image/')) return reject(new Error('Choose an image file.'));
    if (file.size > 1500000) return reject(new Error('Choose an image under 1.5 MB.'));
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.readAsDataURL(file);
  });
}

app.addEventListener('click', async event => {
  if (event.target.closest('button, [data-open], [role="button"]')) {
    spawnTapRipple(event);
  }
  const closedAlbumDropdownOutside = Boolean(
    postFlow && postFlow.albumMenuOpen && !event.target.closest('.pf-s1-album-wrap')
  );
  if (closedAlbumDropdownOutside) {
    postFlow.albumMenuOpen = false;
    if (!event.target.closest('[data-nav], [data-action], [data-page], [data-open], [data-home-filter], [data-search-category], [data-search-type], [data-crew-category], [data-profile-tab], [data-profile-subcat], [data-crew-profile-tab], [data-crew-profile-filter], [data-saved-tab], [data-circle-tab], [data-filter-city], [data-filter-sort], [data-filter]')) {
      render();
      return;
    }
  }

  const navButton = event.target.closest('[data-nav]');
  if (navButton) {
    const destination = navButton.dataset.nav;
    if (destination === 'create') { go('create'); return; }
    if (destination === 'profile') { profileTab = 'posts'; profileSubCategory = 'All Posts'; savedTab = 'events'; }
    go(destination);
    return;
  }

  const homeFilterButton = event.target.closest('[data-home-filter]');
  if (homeFilterButton) {
    homeFilter = homeFilterButton.dataset.homeFilter;
    render();
    return;
  }

  const searchCategoryButton = event.target.closest('[data-search-category]');
  if (searchCategoryButton) {
    searchCategory = searchCategoryButton.dataset.searchCategory;
    searchType = 'All';
    render();
    return;
  }

  const searchTypeButton = event.target.closest('[data-search-type]');
  if (searchTypeButton) {
    searchType = searchTypeButton.dataset.searchType;
    render();
    return;
  }

  const crewCategoryButton = event.target.closest('[data-crew-category]');
  if (crewCategoryButton) {
    crewCategory = crewCategoryButton.dataset.crewCategory;
    render();
    return;
  }

  const profileTabButton = event.target.closest('[data-profile-tab]');
  if (profileTabButton) {
    profileTab = profileTabButton.dataset.profileTab;
    render();
    return;
  }

  const profileSubcatButton = event.target.closest('[data-profile-subcat]');
  if (profileSubcatButton) {
    profileSubCategory = profileSubcatButton.dataset.profileSubcat;
    render();
    return;
  }

  const crewProfileTabButton = event.target.closest('[data-crew-profile-tab]');
  if (crewProfileTabButton) {
    crewProfileTab = crewProfileTabButton.dataset.crewProfileTab;
    crewProfileFilter = 'All';
    render();
    return;
  }

  const crewProfileFilterButton = event.target.closest('[data-crew-profile-filter]');
  if (crewProfileFilterButton) {
    crewProfileFilter = crewProfileFilterButton.dataset.crewProfileFilter;
    render();
    return;
  }

  const savedTabButton = event.target.closest('[data-saved-tab]');
  if (savedTabButton) {
    savedTab = savedTabButton.dataset.savedTab;
    render();
    return;
  }

  const circleTabButton = event.target.closest('[data-circle-tab]');
  if (circleTabButton) {
    circleTab = circleTabButton.dataset.circleTab;
    render();
    return;
  }

  const cityButton = event.target.closest('[data-filter-city]');
  if (cityButton) {
    searchCity = cityButton.dataset.filterCity;
    render();
    return;
  }

  const sortButton = event.target.closest('[data-filter-sort]');
  if (sortButton) {
    searchSort = sortButton.dataset.filterSort;
    render();
    return;
  }

  const filterButton = event.target.closest('[data-filter]');
  if (filterButton) {
    activeFilter = filterButton.dataset.filter;
    render();
    return;
  }

  const actionButton = event.target.closest('[data-action]');
  if (actionButton) {
    const action = actionButton.dataset.action;
    const id = actionButton.dataset.id;
    if (action === 'back') back();
    else if (action === 'feed-like' || action === 'feed-save' || action === 'feed-feature') {
      const post = state.feedPosts.find(item => item.id === id);
      if (post) {
        if (action === 'feed-like') { post.liked = !post.liked; post.likes += post.liked ? 1 : -1; }
        else if (action === 'feed-save') { post.saved = !post.saved; toast(post.saved ? 'Saved to your profile' : 'Removed from saved'); }
        else post.featured = post.featured === false;
        if (!save()) return;
        render();
      }
    } else if (action === 'feed-follow') {
      const post = state.feedPosts.find(item => item.id === id);
      const key = post ? post.author.toLowerCase() : 'rahul';
      state.following = state.following.includes(key) ? state.following.filter(item => item !== key) : [...state.following, key];
      if (!save()) return;
      render();
    } else if (action === 'feed-read') {
      go('post', id);
    } else if (action === 'feed-entry') {
      go('post', id);
    } else if (action === 'select-field') {
      homeFilter = actionButton.dataset.value || 'All Spots';
      go('home');
    } else if (action === 'dismiss-profile-card') {
      state.profileCardDismissed = true;
      if (!save()) return;
      render();
    }
    else if (action === 'feed-more') {
      moreMenuPostId = id;
      render();
    } else if (action === 'close-more-menu') {
      if (event.target.closest('.more-menu-sheet') && !event.target.closest('.sm-close-btn')) return;
      moreMenuPostId = null;
      render();
    } else if (action === 'more-interested') {
      moreMenuPostId = null;
      render();
      toast('We’ll show more work like this in your feed');
    } else if (action === 'more-not-interested') {
      if (id && !mutedPostIds.includes(id)) mutedPostIds.push(id);
      moreMenuPostId = null;
      if (page === 'post' && selectedId === id) go('home');
      else render();
      toast('Hidden from your feed');
    } else if (action === 'more-report') {
      moreMenuPostId = null;
      render();
      toast('Report submitted for review');
    } else if (action === 'more-edit-entry') {
      const target = state.feedPosts.find(p => p.id === id);
      if (!target) return;
      const m = target.projectMeta || {};
      const existingPhotos = Array.isArray(target.media) && target.media.length
        ? target.media.map(item => typeof item === 'string' ? item : item.src).filter(Boolean)
        : (target.image ? [target.image] : []);
      editEntryDraft = {
        id: target.id,
        kind: target.kind || 'project',
        title: target.title || '',
        body: target.body || '',
        photos: existingPhotos,
        keyword: target.tag || m.postType || 'Idea',
        topic: m.topic || '',
        eventType: m.eventType || 'Wedding',
        timelineMode: m.timelineMode || (String(m.timeline || '').includes('–') || String(m.timeline || '').includes('-') ? 'range' : 'single'),
        timelineStart: m.timelineStart || '2026-03-14',
        timelineEnd: m.timelineEnd || '2026-03-16',
        timeline: m.timeline || m.year || '',
        year: m.year || '',
        location: target.location || '',
        role: m.deliverables || state.profile.role || 'Designer',
        clientName: m.clientName || '',
        organizingTeam: m.organizingTeam || '',
        guests: m.guests || '',
        theme: m.theme || '',
        skills: Array.isArray(m.skills) ? m.skills.join(', ') : '',
        vendors: Array.isArray(m.vendors) ? m.vendors.map(v => ({ ...v })) : [],
        vendorOpen: false,
        vendorDraft: { name: '', category: vendorCategories[0] || 'Audio & Sound' },
        link: m.link || ''
      };
      moreMenuPostId = null;
      go('edit-entry', target.id);
    } else if (action === 'ee-toggle-vendor-form') {
      if (editEntryDraft) { editEntryDraft.vendorOpen = !editEntryDraft.vendorOpen; render(); }
    } else if (action === 'ee-add-vendor') {
      if (editEntryDraft && editEntryDraft.vendorDraft) {
        const vName = String(editEntryDraft.vendorDraft.name || '').trim();
        if (!vName) { toast('Enter vendor name'); return; }
        editEntryDraft.vendors = Array.isArray(editEntryDraft.vendors) ? editEntryDraft.vendors : [];
        editEntryDraft.vendors.push({
          id: `v${Date.now()}`,
          name: vName,
          category: editEntryDraft.vendorDraft.category || vendorCategories[0] || 'Production'
        });
        editEntryDraft.vendorDraft = { name: '', category: vendorCategories[0] || 'Production' };
        editEntryDraft.vendorOpen = false;
        render();
        toast('Vendor added');
      }
    } else if (action === 'ee-remove-vendor') {
      if (editEntryDraft && Array.isArray(editEntryDraft.vendors)) {
        editEntryDraft.vendors = editEntryDraft.vendors.filter(v => v.id !== id);
        render();
      }
    } else if (action === 'ee-remove-photo') {
      if (editEntryDraft && Array.isArray(editEntryDraft.photos)) {
        const idx = Number(id);
        if (!Number.isNaN(idx)) editEntryDraft.photos.splice(idx, 1);
        render();
      }
    } else if (action === 'more-delete-entry') {
      const target = state.feedPosts.find(p => p.id === id);
      if (!target) return;
      state.feedPosts = state.feedPosts.filter(p => p.id !== id);
      moreMenuPostId = null;
      editEntryDraft = null;
      if (!save()) return;
      if (page === 'post' || page === 'edit-entry') go('profile');
      else render();
      toast(target.kind === 'post' ? 'Post deleted' : 'Project deleted');
    } else if (action === 'save-edit-entry') {
      if (!editEntryDraft) return;
      const target = state.feedPosts.find(p => p.id === editEntryDraft.id);
      if (!target) return;
      const cleanTitle = String(editEntryDraft.title || '').trim();
      const cleanBody = String(editEntryDraft.body || '').trim();
      if (!cleanBody) { toast('Description cannot be empty'); return; }
      target.title = cleanTitle || target.title;
      target.body = cleanBody;
      if (editEntryDraft.kind === 'post') {
        target.tag = editEntryDraft.keyword || 'Idea';
        target.category = String(editEntryDraft.keyword || 'Idea').toUpperCase();
        target.projectMeta = { ...(target.projectMeta || {}), postType: target.tag, topic: editEntryDraft.topic || 'General' };
      } else {
        target.location = String(editEntryDraft.location || '').trim() || target.location;
        target.category = String(editEntryDraft.eventType || 'Project').toUpperCase();
        if (Array.isArray(editEntryDraft.photos) && editEntryDraft.photos.length) {
          target.image = editEntryDraft.photos[0];
          target.media = [...editEntryDraft.photos];
        }
        const computedTimeline = formatProjectTimeline(
          editEntryDraft.timelineMode || 'single',
          editEntryDraft.timelineStart,
          editEntryDraft.timelineEnd,
          editEntryDraft.timeline || editEntryDraft.year || ''
        );
        target.projectMeta = {
          ...(target.projectMeta || {}),
          eventType: editEntryDraft.eventType || 'Other',
          timelineMode: editEntryDraft.timelineMode || 'single',
          timelineStart: editEntryDraft.timelineStart || '',
          timelineEnd: editEntryDraft.timelineMode === 'range' ? (editEntryDraft.timelineEnd || '') : '',
          timeline: computedTimeline,
          year: '',
          deliverables: String(editEntryDraft.role || '').trim(),
          clientName: String(editEntryDraft.clientName || '').trim(),
          organizingTeam: String(editEntryDraft.organizingTeam || '').trim(),
          guests: String(editEntryDraft.guests || '').trim(),
          theme: String(editEntryDraft.theme || '').trim(),
          skills: String(editEntryDraft.skills || '').split(',').map(s => s.trim()).filter(Boolean),
          vendors: Array.isArray(editEntryDraft.vendors) ? editEntryDraft.vendors : [],
          link: String(editEntryDraft.link || '').trim()
        };
      }
      const editedId = target.id;
      editEntryDraft = null;
      if (!save()) return;
      go('post', editedId);
      toast('Changes saved');
    } else if (action === 'cp-set-timeline-mode') {
      const pd = getPostFlow().projectDetails;
      pd.timelineMode = actionButton.dataset.value === 'range' ? 'range' : 'single';
      render();
    } else if (action === 'ee-set-timeline-mode') {
      if (editEntryDraft) {
        editEntryDraft.timelineMode = actionButton.dataset.value === 'range' ? 'range' : 'single';
        render();
      }
    } else if (action === 'cp-toggle-section') {
      if (id === 'scope' || id === 'credits') {
        projectDetailsExpanded[id] = !projectDetailsExpanded[id];
        render();
      }
    } else if (action === 'toggle-showcase-extra') {
      showcaseExtraOpen = !showcaseExtraOpen;
      render();
    } else if (action === 'ee-pick-keyword') {
      if (editEntryDraft) { editEntryDraft.keyword = actionButton.dataset.value || 'Idea'; render(); }
    } else if (action === 'ee-pick-topic') {
      if (editEntryDraft) {
        const val = actionButton.dataset.value || '';
        editEntryDraft.topic = editEntryDraft.topic === val ? '' : val;
        render();
      }
    } else if (action === 'toggle-other-circle-menu') {
      otherProfileCircleMenuOpen = !otherProfileCircleMenuOpen;
      render();
    } else if (action === 'set-other-work-tab') {
      otherProfileWorkTab = actionButton.dataset.value || 'projects';
      otherProfileCircleMenuOpen = false;
      render();
    } else if (action === 'add-person-to-new-crew') {
      otherProfileCircleMenuOpen = false;
      resetCrewDraft();
      const draft = getCrewDraft();
      if (id && !draft.memberIds.includes(id)) draft.memberIds.push(id);
      go('create-crew');
      toast(`Added ${actionButton.dataset.name || 'member'} to new crew draft`);
    } else if (action === 'open-crew-add-people') {
      crewMoreMenuOpen = false;
      go('crew-add-people', id || selectedId);
    } else if (action === 'toggle-crew-inline-search') {
      crewInlineSearchOpen = !crewInlineSearchOpen;
      crewMoreMenuOpen = false;
      render();
      if (crewInlineSearchOpen) {
        window.setTimeout(() => document.getElementById('crew-inline-search-input')?.focus(), 30);
      }
    } else if (action === 'toggle-crew-more-menu') {
      crewMoreMenuOpen = !crewMoreMenuOpen;
      render();
    } else if (action === 'open-crew-settings') {
      crewMoreMenuOpen = false;
      crewSettingsModalCrewId = id || selectedId;
      render();
    } else if (action === 'close-crew-settings-modal') {
      if (event.target.closest('.connect-modal-sheet') && !event.target.closest('.sm-close-btn')) return;
      crewSettingsModalCrewId = null;
      render();
    } else if (action === 'update-crew-photo-preset') {
      const crew = getAllCrewsList().find(c => c.id === id);
      if (crew && actionButton.dataset.src) {
        crew.photo = actionButton.dataset.src;
        if (!save()) return;
        render();
        toast('Crew photo updated');
      }
    } else if (action === 'leave-crew') {
      const crew = getAllCrewsList().find(c => c.id === id);
      if (crew) {
        crew.memberIds = (crew.memberIds || []).filter(m => m !== 'ansh-kapadia');
        state.circleMembers = (state.circleMembers || []).filter(cid => cid !== crew.id);
        crewMoreMenuOpen = false;
        if (!save()) return;
        toast(`You left ${crew.name}`);
        go('crews');
      }
    } else if (action === 'delete-crew') {
      const cId = id || selectedId;
      if (Array.isArray(state.customCrews)) state.customCrews = state.customCrews.filter(c => c.id !== cId);
      if (Array.isArray(state.circleMembers)) state.circleMembers = state.circleMembers.filter(cid => cid !== cId);
      crewMoreMenuOpen = false;
      if (!save()) return;
      toast('Crew deleted');
      go('crews');
    } else if (action === 'approve-crew-join-req') {
      const cId = actionButton.dataset.crewId || selectedId;
      const crew = getAllCrewsList().find(c => c.id === cId);
      if (crew && id) {
        crew.pendingJoinRequests = (crew.pendingJoinRequests || []).filter(r => r.memberId !== id);
        crew.memberIds = Array.from(new Set([...(crew.memberIds || []), id]));
        if (!save()) return;
        render();
        toast('Approved join request');
      }
    } else if (action === 'decline-crew-join-req') {
      const cId = actionButton.dataset.crewId || selectedId;
      const crew = getAllCrewsList().find(c => c.id === cId);
      if (crew && id) {
        crew.pendingJoinRequests = (crew.pendingJoinRequests || []).filter(r => r.memberId !== id);
        if (!save()) return;
        render();
        toast('Declined join request');
      }
    } else if (action === 'add-person-to-crew') {
      const cId = actionButton.dataset.crewId || selectedId;
      const allCrews = getAllCrewsList();
      const crew = allCrews.find(c => c.id === cId);
      if (crew && id) {
        const superAdminId = crew.adminId || 'ansh-kapadia';
        const coAdmins = Array.isArray(crew.coAdminIds) ? crew.coAdminIds : [];
        const selfIsAdmin = superAdminId === 'ansh-kapadia' || coAdmins.includes('ansh-kapadia');
        const personObj = resolveCrewMemberObj(id);
        if (selfIsAdmin) {
          crew.memberIds = Array.from(new Set([...(crew.memberIds || []), id]));
          if (!save()) return;
          render();
          toast(`${personObj.name} added to ${crew.name}`);
        } else {
          crew.pendingJoinRequests = Array.isArray(crew.pendingJoinRequests) ? crew.pendingJoinRequests : [];
          if (!crew.pendingJoinRequests.some(r => r.memberId === id)) {
            crew.pendingJoinRequests.push({ memberId: id, requestedBy: state.profile.name || 'Crew member', at: Date.now() });
            notify(`Join request: add ${personObj.name} to ${crew.name} (Super Admin approval needed)`, 'circle', crew.id);
          }
          if (!save()) return;
          render();
          toast(`Request sent to Super Admin for ${personObj.name}`);
        }
      }
    } else if (action === 'toggle-crew-visibility') {
      const allCrews = getAllCrewsList();
      const crew = allCrews.find(c => c.id === id);
      if (crew) {
        crew.isPrivate = !crew.isPrivate;
        if (!save()) return;
        render();
        toast(crew.isPrivate ? 'Crew set to Private' : 'Crew set to Public');
      }
    } else if (action === 'open-crew-member-modal') {
      crewMemberActionTarget = {
        crewId: actionButton.dataset.crewId || selectedId,
        memberId: id,
        memberName: actionButton.dataset.name || 'Crew Member',
        memberRole: actionButton.dataset.role || 'Crew',
        memberHandle: actionButton.dataset.handle || '',
        memberAvatar: actionButton.dataset.avatar || '',
        isSuperAdmin: actionButton.dataset.isSuper === '1',
        isAdmin: actionButton.dataset.isAdmin === '1',
        canManage: true
      };
      render();
    } else if (action === 'close-crew-member-modal') {
      if (event.target.closest('.connect-modal-sheet') && !event.target.closest('.sm-close-btn')) return;
      crewMemberActionTarget = null;
      render();
    } else if (action === 'toggle-crew-member-admin') {
      const cId = actionButton.dataset.crewId;
      const crew = getAllCrewsList().find(c => c.id === cId);
      if (crew && id) {
        const list = Array.isArray(crew.coAdminIds) ? [...crew.coAdminIds] : [];
        const idx = list.indexOf(id);
        if (idx >= 0) {
          list.splice(idx, 1);
          toast('Dismissed as Admin');
        } else {
          list.push(id);
          toast('Promoted to Crew Admin');
        }
        crew.coAdminIds = list;
        crewMemberActionTarget = null;
        if (!save()) return;
        render();
      }
    } else if (action === 'remove-crew-member-from-crew') {
      const cId = actionButton.dataset.crewId;
      const crew = getAllCrewsList().find(c => c.id === cId);
      if (crew && id) {
        crew.memberIds = (crew.memberIds || []).filter(m => m !== id);
        if (Array.isArray(crew.coAdminIds)) crew.coAdminIds = crew.coAdminIds.filter(m => m !== id);
        crewMemberActionTarget = null;
        if (!save()) return;
        render();
        toast('Removed from crew');
      }
    } else if (action === 'crew-member-connect-from-sheet') {
      crewMemberActionTarget = null;
      const personName = actionButton.dataset.name || 'Crew Member';
      const personHandle = actionButton.dataset.handle || '';
      const personAvatar = actionButton.dataset.avatar || '';
      connectModalProfile = {
        id: id || personName,
        name: personName,
        handle: personHandle,
        avatar: personAvatar,
        contacts: getPersonContacts(id || personName, personName, personHandle)
      };
      render();
    } else if (action === 'lp-add-sample-image') {
      const lp = getLightPostDraft();
      const src = actionButton.dataset.src || '';
      if (src) {
        if (!Array.isArray(lp.images)) lp.images = lp.image ? [lp.image] : [];
        if (lp.images.length < 4 && !lp.images.includes(src)) {
          lp.images.push(src);
          lp.image = lp.images[0];
          render();
        }
      }
    } else if (action === 'lp-remove-image') {
      const lp = getLightPostDraft();
      const idx = Number(actionButton.dataset.index);
      if (!Array.isArray(lp.images)) lp.images = lp.image ? [lp.image] : [];
      if (!Number.isNaN(idx)) lp.images.splice(idx, 1);
      lp.image = lp.images[0] || '';
      render();
    }
    else if (action === 'feed-comments') go('post', id);
    else if (action === 'feed-share') {
      const post = state.feedPosts.find(item => item.id === id);
      if (post) await shareLink('Truss post', post.title || post.body, shareUrl('post', post.id));
    }
    else if (action === 'save-event') {
      const item = state.events.find(row => row.id === id);
      if (item) { item.saved = !item.saved; if (!save()) return; render(); toast(item.saved ? 'Event saved' : 'Event removed from saved'); }
    } else if (action === 'follow') {
      const wasInCircle = state.following.includes(id);
      state.following = wasInCircle ? state.following.filter(item => item !== id) : [...state.following, id];
      if (!save()) return;
      render();
      toast(wasInCircle ? 'Removed from your Circle' : 'Added to your Circle');
    } else if (action === 'follow-crew-person') {
      const person = crewPeople.find(p => crewPersonId(p) === id);
      if (!person) return;
      const personId = `crew-${id}`;
      const wasInCircle = state.following.includes(personId);
      state.following = wasInCircle ? state.following.filter(item => item !== personId) : [...state.following, personId];
      if (!save()) return;
      render();
      toast(wasInCircle ? `Removed ${person.name} from your Circle` : `Added ${person.name} to your Circle`);
    } else if (action === 'open-connect-modal') {
      const personName = actionButton.dataset.name || 'Creator';
      const personHandle = normalizeHandle(actionButton.dataset.handle || '');
      const personAvatar = actionButton.dataset.avatar || '';
      const contacts = getPersonContacts(id || personName, personName, personHandle);
      connectModalProfile = {
        id: id || personName,
        name: personName,
        handle: personHandle,
        avatar: personAvatar,
        contacts
      };
      render();
    } else if (action === 'close-connect-modal') {
      if (event.target.closest('.connect-modal-sheet') && !event.target.closest('.sm-close-btn')) return;
      connectModalProfile = null;
      render();
    } else if (action === 'connect-channel') {
      const channel = actionButton.dataset.channel || 'Contact';
      const value = actionButton.dataset.value || '';
      try {
        if (navigator.clipboard && window.isSecureContext && value) await navigator.clipboard.writeText(value);
      } catch (_) {}
      toast(`${channel} copied: ${value}`);
    } else if (action === 'open-crew-search') {
      crewSearchOpen = true;
      render();
      const inp = document.getElementById('crew-search');
      if (inp) inp.focus();
    } else if (action === 'close-crew-search') {
      crewSearchOpen = false;
      crewSearch = '';
      render();
    } else if (action === 'see-all-discover') {
      searchExpanded = true;
      go('search');
      const inp = document.getElementById('search');
      if (inp) inp.focus();
    } else if (action === 'open-create-crew') {
      resetCrewDraft();
      go('create-crew');
    } else if (action === 'create-crew-pick-photo') {
      const draft = getCrewDraft();
      draft.photo = actionButton.dataset.src || '';
      render();
    } else if (action === 'create-crew-toggle-member' || action === 'create-crew-remove-member') {
      const draft = getCrewDraft();
      const idx = draft.memberIds.indexOf(id);
      if (action === 'create-crew-remove-member') {
        if (idx >= 0) draft.memberIds.splice(idx, 1);
      } else if (idx >= 0) {
        draft.memberIds.splice(idx, 1);
      } else {
        draft.memberIds.push(id);
      }
      render();
    } else if (action === 'submit-create-crew') {
      const draft = getCrewDraft();
      const cleanName = String(draft.name || '').trim();
      if (!cleanName) {
        toast('Please enter a crew name.');
        return;
      }
      const newCrewId = `crew-${Date.now()}`;
      const newCrew = {
        id: newCrewId,
        name: cleanName,
        photo: draft.photo || crewPhotoPresets[0],
        description: String(draft.description || '').trim() || 'Production crew & direct contact roster.',
        location: String(draft.location || '').trim() || state.profile.city || 'Mumbai, India',
        adminId: 'ansh-kapadia',
        memberIds: ['ansh-kapadia', ...draft.memberIds.filter(m => m !== 'ansh-kapadia' && m !== 'self')]
      };
      state.customCrews = [newCrew, ...(Array.isArray(state.customCrews) ? state.customCrews : [])];
      if (!state.circleMembers.includes(newCrewId)) state.circleMembers.push(newCrewId);
      resetCrewDraft();
      if (!save()) return;
      page = historyStack.pop() || 'crews';
      go('circle', newCrewId);
      toast(`Crew "${cleanName}" created`);
    } else if (action === 'share-other-profile') {
      shareCopied = false;
      shareModalProfile = {
        name: actionButton.dataset.name || 'Truss Creator',
        handle: normalizeHandle(actionButton.dataset.handle || `@${String(actionButton.dataset.name || 'creator').toLowerCase().replace(/[^a-z0-9]+/g, '.')}`),
        subtitle: `Share ${actionButton.dataset.name || 'this creator'}'s profile and portfolio & event projects with your crew!`
      };
      render();
    } else if (action === 'close-share-modal') {
      if (event.target.closest('.share-modal-sheet') && !event.target.closest('.sm-close-btn')) return;
      shareModalProfile = null;
      shareCopied = false;
      render();
    } else if (action === 'copy-share-link') {
      const url = actionButton.dataset.url || '';
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(url);
      } catch (_) {}
      shareCopied = true;
      render();
      toast('Profile link copied');
    } else if (action === 'share-channel') {
      const channel = actionButton.dataset.channel || 'More';
      const url = actionButton.dataset.url || '';
      const name = actionButton.dataset.name || 'Truss';
      if (channel === 'More') {
        await shareLink(`${name} on Truss`, `Check out ${name}'s profile on Truss`, url);
      } else {
        try {
          if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(url);
        } catch (_) {}
        toast(`Link ready to share on ${channel}`);
      }
    } else if (action === 'share-profile-native') {
      const url = actionButton.dataset.url || '';
      const name = actionButton.dataset.name || 'Truss';
      await shareLink(`${name} on Truss`, `Check out ${name}'s profile on Truss`, url);
    } else if (action === 'spot-stats') {
      toast(actionButton.dataset.stats || '1.8k views · 142 saves · 24 comments');
    } else if (action === 'cancel-edit-profile') {
      resetEditProfileDrafts();
      back();
    } else if (action === 'toggle-profile-skills') {
      profileSkillsExpanded = !profileSkillsExpanded;
      render();
    } else if (action === 'open-primary-discipline') {
      syncEditProfileDraftFields();
      disciplineReturnTarget = page === 'profile' ? 'profile' : 'edit-profile';
      disciplineSearch = '';
      disciplineSkillSearch = '';
      disciplineDraftRole = state.profile.primaryCategory || (editProfileDraftFields && editProfileDraftFields.role) || state.profile.role || 'Event Design & Experience';
      disciplineDraftSecondary = Array.isArray(editProfileDraftExtraDisciplines)
        ? [...editProfileDraftExtraDisciplines]
        : (Array.isArray(state.profile.extraDisciplines) ? [...state.profile.extraDisciplines] : []);
      disciplineDraftHardSkills = Array.isArray(state.profile.hardSkills) ? [...state.profile.hardSkills] : [...seed.profile.hardSkills];
      disciplineDraftSoftSkills = Array.isArray(state.profile.softSkills) ? [...state.profile.softSkills] : [...seed.profile.softSkills];
      disciplineDraftShowBadge = editProfileDraftShowBadge !== null
        ? editProfileDraftShowBadge
        : (state.profile.showDisciplineBadge !== false);
      go('primary-discipline');
    } else if (action === 'add-extra-discipline') {
      syncEditProfileDraftFields();
      disciplineReturnTarget = 'edit-profile-extra';
      disciplineSearch = '';
      disciplineSkillSearch = '';
      disciplineDraftRole = state.profile.primaryCategory || 'Event Design & Experience';
      disciplineDraftSecondary = Array.isArray(editProfileDraftExtraDisciplines)
        ? [...editProfileDraftExtraDisciplines]
        : (Array.isArray(state.profile.extraDisciplines) ? [...state.profile.extraDisciplines] : []);
      disciplineDraftHardSkills = Array.isArray(state.profile.hardSkills) ? [...state.profile.hardSkills] : [...seed.profile.hardSkills];
      disciplineDraftSoftSkills = Array.isArray(state.profile.softSkills) ? [...state.profile.softSkills] : [...seed.profile.softSkills];
      disciplineDraftShowBadge = editProfileDraftShowBadge !== null
        ? editProfileDraftShowBadge
        : (state.profile.showDisciplineBadge !== false);
      go('primary-discipline');
    } else if (action === 'remove-extra-discipline') {
      syncEditProfileDraftFields();
      const val = actionButton.dataset.value || '';
      const current = editProfileDraftExtraDisciplines !== null
        ? [...editProfileDraftExtraDisciplines]
        : (Array.isArray(state.profile.extraDisciplines) ? [...state.profile.extraDisciplines] : []);
      editProfileDraftExtraDisciplines = current.filter(item => item !== val);
      render();
    } else if (action === 'close-primary-discipline') {
      back();
    } else if (action === 'save-primary-discipline') {
      if (disciplineReturnTarget === 'create-details') {
        const pf = getPostFlow();
        pf.credential = disciplineDraftSecondary[0] || disciplineDraftRole || pf.credential;
        disciplineReturnTarget = 'edit-profile';
        back();
        toast(`Your role set to ${pf.credential}`);
      } else {
        const chosenPrimary = disciplineDraftRole || 'Event Design & Experience';
        state.profile.primaryCategory = chosenPrimary;
        state.profile.role = chosenPrimary;
        state.profile.extraDisciplines = [...disciplineDraftSecondary];
        state.profile.hardSkills = [...disciplineDraftHardSkills];
        state.profile.softSkills = [...disciplineDraftSoftSkills];
        state.profile.showDisciplineBadge = disciplineDraftShowBadge;
        editProfileDraftFields = {
          ...(editProfileDraftFields || {}),
          role: chosenPrimary
        };
        editProfileDraftExtraDisciplines = [...disciplineDraftSecondary];
        editProfileDraftShowBadge = disciplineDraftShowBadge;
        save();
        back();
        toast('Specialisations & skills saved');
      }
    } else if (action === 'pf-toggle-media') {
      const pf = getPostFlow();
      const idx = pf.selectedMediaIds.indexOf(id);
      if (idx !== -1) {
        pf.selectedMediaIds.splice(idx, 1);
      } else if (pf.multiSelect) {
        pf.selectedMediaIds.push(id);
      } else {
        pf.selectedMediaIds = [id];
      }
      render();
    } else if (action === 'pf-remove-media') {
      const pf = getPostFlow();
      pf.selectedMediaIds = pf.selectedMediaIds.filter(item => item !== id);
      render();
    } else if (action === 'pf-clear-media') {
      const pf = getPostFlow();
      pf.selectedMediaIds = [];
      render();
    } else if (action === 'pf-toggle-album-menu') {
      const pf = getPostFlow();
      pf.albumMenuOpen = !pf.albumMenuOpen;
      render();
    } else if (action === 'pf-select-album') {
      const pf = getPostFlow();
      const nextAlbum = actionButton.dataset.value || 'Recents';
      pf.album = postAlbumOptions.includes(nextAlbum) ? nextAlbum : 'Recents';
      pf.albumMenuOpen = false;
      render();
    } else if (action === 'pf-toggle-multiselect') {
      const pf = getPostFlow();
      pf.multiSelect = !pf.multiSelect;
      if (!pf.multiSelect && pf.selectedMediaIds.length > 1) {
        pf.selectedMediaIds = [pf.selectedMediaIds[0]];
      }
      render();
    } else if (action === 'pf-toggle-proof-filter') {
      const pf = getPostFlow();
      pf.proofOnly = !pf.proofOnly;
      render();
    } else if (action === 'toggle-own-profile-search') {
      profileSearchOpen = !profileSearchOpen;
      if (!profileSearchOpen) profileSearchQuery = '';
      render();
      if (profileSearchOpen) {
        const inp = document.getElementById('own-profile-search');
        if (inp) inp.focus();
      }
    } else if (action === 'clear-own-profile-search') {
      profileSearchQuery = '';
      render();
    } else if (action === 'toggle-own-profile-filter') {
      profileFilterOpen = !profileFilterOpen;
      render();
    } else if (action === 'set-own-place-filter') {
      profilePlaceFilter = actionButton.dataset.value || 'All Places';
      render();
    } else if (action === 'toggle-other-profile-search') {
      otherProfileSearchOpen = !otherProfileSearchOpen;
      if (!otherProfileSearchOpen) otherProfileSearchQuery = '';
      render();
      if (otherProfileSearchOpen) {
        const inp = document.getElementById('other-profile-search');
        if (inp) inp.focus();
      }
    } else if (action === 'clear-other-profile-search') {
      otherProfileSearchQuery = '';
      render();
    } else if (action === 'toggle-other-profile-filter') {
      otherProfileFilterOpen = !otherProfileFilterOpen;
      render();
    } else if (action === 'set-other-cat-filter') {
      otherProfileCategoryFilter = actionButton.dataset.value || 'All';
      render();
    } else if (action === 'set-other-place-filter') {
      otherProfilePlaceFilter = actionButton.dataset.value || 'All Places';
      render();
    } else if (action === 'cp-toggle-vendor-form') {
      const pf = getPostFlow();
      pf.projectDetails.vendorOpen = !pf.projectDetails.vendorOpen;
      render();
    } else if (action === 'cp-add-vendor') {
      const pf = getPostFlow();
      const pd = pf.projectDetails;
      const vName = String(pd.vendorDraft.name || '').trim();
      if (!vName) { toast('Enter a vendor name.'); return; }
      pd.vendors.push({
        id: `v-${Date.now()}`,
        name: vName,
        category: pd.vendorDraft.category || 'Decor',
        service: String(pd.vendorDraft.service || '').trim()
      });
      pd.vendorDraft = { name: '', category: 'Decor', service: '' };
      pd.vendorOpen = false;
      render();
    } else if (action === 'cp-remove-vendor') {
      const pf = getPostFlow();
      pf.projectDetails.vendors = pf.projectDetails.vendors.filter(v => v.id !== id);
      render();
    } else if (action === 'pf-project-to-media') {
      const pf = getPostFlow();
      const pd = pf.projectDetails;
      if (!String(pd.title || '').trim()) { toast('Please enter a project title.'); return; }
      if (!String(pd.description || '').trim()) { toast('Please add a project description.'); return; }
      if (pd.location) pf.venue = pd.location;
      if (pd.role) pf.credential = pd.role;
      pf.logStatement = pd.description.trim().slice(0, 60);
      go('create-media');
    } else if (action === 'lp-pick-keyword') {
      getLightPostDraft().keyword = actionButton.dataset.value || 'Idea';
      render();
    } else if (action === 'lp-pick-topic') {
      const lp = getLightPostDraft();
      const val = actionButton.dataset.value || '';
      lp.topic = lp.topic === val ? '' : val;
      render();
    } else if (action === 'submit-light-post') {
      const lp = getLightPostDraft();
      const body = String(lp.body || '').trim();
      if (!body) { toast('Write a short thought or note first.'); return; }
      const newPostId = `post-${Date.now()}`;
      const postTitle = String(lp.title || '').trim() || `${lp.keyword || 'Idea'} Note`;
      const newPost = {
        id: newPostId,
        kind: 'post',
        audience: state.profile.role || 'Designer',
        author: state.profile.name || 'Ansh Kapadia',
        handle: normalizeHandle(state.profile.handle || '@ansh.intent'),
        time: 'Just now',
        category: String(lp.keyword || 'Idea').toUpperCase(),
        title: postTitle,
        location: state.profile.city || 'Mumbai, India',
        tag: lp.keyword || 'Idea',
        tags: [lp.keyword ? `#${lp.keyword.toLowerCase()}` : '#idea', ...(lp.topic ? [`#${lp.topic.toLowerCase().replace(/[^a-z0-9]+/g, '')}`] : [])],
        avatar: state.profile.avatar || defaultUserAvatar,
        image: (Array.isArray(lp.images) && lp.images[0]) || lp.image || 'assets/post-design-studio.jpg',
        images: (Array.isArray(lp.images) && lp.images.length) ? [...lp.images] : [lp.image || 'assets/post-design-studio.jpg'],
        body,
        projectMeta: {
          postType: lp.keyword || 'Idea',
          topic: lp.topic || 'General'
        },
        likes: 0,
        comments: 0,
        liked: false,
        saved: false,
        featured: false
      };
      state.feedPosts.unshift(newPost);
      state.commentsByPost[newPostId] = [];
      addNotification(`Published ${lp.keyword || 'Idea'} post: ${postTitle}`, 'post', newPostId);
      resetLightPostDraft();
      if (!save()) return;
      profileTab = 'posts';
      historyStack = [];
      go('profile');
      toast('Post published to your profile');
    } else if (action === 'pf-next-step2') {
      const pf = getPostFlow();
      if (!pf.selectedMediaIds.length) {
        toast('Select at least one photo or video to continue.');
        return;
      }
      pf.carouselIndex = 0;
      go('create-details');
    } else if (action === 'pf-toggle-aspect') {
      const pf = getPostFlow();
      pf.aspectRatio = pf.aspectRatio === '1:1' ? '4:5' : '1:1';
      render();
    } else if (action === 'pf-slide-prev') {
      const pf = getPostFlow();
      const len = Math.max(1, pf.selectedMediaIds.length);
      pf.carouselIndex = (pf.carouselIndex - 1 + len) % len;
      render();
    } else if (action === 'pf-slide-next') {
      const pf = getPostFlow();
      const len = Math.max(1, pf.selectedMediaIds.length);
      pf.carouselIndex = (pf.carouselIndex + 1) % len;
      render();
    } else if (action === 'pf-open-tag-people') {
      const pf = getPostFlow();
      pf.tagSearch = '';
      pf.tagDept = 'All Crew';
      go('create-tag-people');
    } else if (action === 'pf-open-event-dir') {
      const pf = getPostFlow();
      const allEvents = [...eventDirectoryRoster, ...pf.customEvents];
      const cur = allEvents.find(e => e.id === pf.eventId) || eventDirectoryRoster[0];
      pf.eventSearch = cur.name;
      pf.eventTier = 'All Tiers';
      go('create-event-dir');
    } else if (action === 'pf-open-credential') {
      const pf = getPostFlow();
      disciplineReturnTarget = 'create-details';
      disciplineSearch = '';
      disciplineDraftRole = pf.credential || 'Designer';
      disciplineDraftShowBadge = true;
      go('primary-discipline');
    } else if (action === 'pf-open-prod-shift') {
      go('create-prod-shift');
    } else if (action === 'pf-share-project') {
      const pf = getPostFlow();
      const allEvents = [...eventDirectoryRoster, ...pf.customEvents];
      const ev = allEvents.find(e => e.id === pf.eventId) || eventDirectoryRoster[0];
      const shift = productionShifts.find(s => s.id === pf.shiftId) || productionShifts[0];
      const selectedMedia = pf.selectedMediaIds
        .map(mid => postMediaLibrary.find(m => m.id === mid))
        .filter(Boolean);
      const imgs = selectedMedia.length
        ? selectedMedia.map((m, idx) => (idx === 0 && m.previewImage ? m.previewImage : m.image))
        : ['assets/post-flow/step2_details_preview_13.jpg'];
      const taggedHandles = pf.taggedIds
        .map(tid => tagCrewDirectory.find(m => m.id === tid))
        .filter(Boolean)
        .map(m => normalizeHandle(m.handle));
      const pd = pf.projectDetails || {};
      const finalTitle = String(pd.title || '').trim() || ev.name;
      const finalBody = String(pd.description || '').trim() || pf.logStatement.trim() || 'Verified stage production milestone.';
      const finalLocation = String(pd.location || '').trim() || pf.venue || ev.venue;
      const finalRole = String(pd.role || '').trim() || pf.credential;
      const newPostId = `p${Date.now()}`;
      const newPost = {
        id: newPostId,
        kind: 'project',
        audience: state.profile.role || 'Designer',
        author: state.profile.name || 'ANSH',
        handle: normalizeHandle(state.profile.handle || '@ansh.intent'),
        time: 'Just now',
        category: (pd.eventType || ev.shortName || 'PROJECT').toUpperCase(),
        title: finalTitle,
        location: finalLocation,
        tag: (pd.eventType || ev.tier || 'VERIFIED').toUpperCase(),
        tags: [
          `#${String(finalRole || 'rigging').split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '') || 'rigging'}`,
          `#${String(pd.eventType || ev.shortName || 'event').split(/\s+/)[0].toLowerCase().replace(/[^a-z0-9]/g, '') || 'event'}`,
          '#verified'
        ],
        avatar: state.profile.avatar || defaultUserAvatar,
        image: imgs[0],
        images: imgs,
        body: finalBody,
        projectMeta: {
          eventType: pd.eventType || 'Other',
          timelineMode: pd.timelineMode || 'single',
          timelineStart: pd.timelineStart || '',
          timelineEnd: pd.timelineMode === 'range' ? (pd.timelineEnd || '') : '',
          timeline: formatProjectTimeline(pd.timelineMode || 'single', pd.timelineStart, pd.timelineEnd, formatProductionDateRange(pf)),
          year: '',
          guests: pd.guests || '',
          clientName: pd.clientName || '',
          organizingTeam: pd.organizingTeam || '',
          organisationName: pd.organisationName || '',
          coordinatorName: pd.coordinatorName || '',
          theme: pd.theme || '',
          skills: pd.skills ? pd.skills.split(',').map(s => s.trim()).filter(Boolean) : [],
          sponsors: pd.sponsors ? pd.sponsors.split(',').map(s => s.trim()).filter(Boolean) : [],
          link: pd.link || '',
          vendors: Array.isArray(pd.vendors) ? pd.vendors : [],
          team: taggedHandles.length ? taggedHandles.join(', ') : state.profile.name,
          deliverables: finalRole
        },
        likes: 1,
        comments: 0,
        liked: false,
        saved: false,
        featured: true
      };
      state.feedPosts.unshift(newPost);
      state.commentsByPost[newPostId] = [];
      addNotification(`${ev.name} entry was published to your Home feed.`, 'post', newPostId);
      if (!save()) return;
      resetPostFlowState();
      homeFilter = 'All Spots';
      historyStack = [];
      page = 'home';
      selectedId = '';
      navBarAnimate = true;
      nextPageTransition = 'anim-fade-up';
      render();
      scrollScreenTop();
      toast('Project shared to Home feed');
    } else if (action === 'pf-remove-tag') {
      const pf = getPostFlow();
      pf.taggedIds = pf.taggedIds.filter(tid => tid !== id);
      const body = document.getElementById('pf-tp-body');
      if (body) body.innerHTML = renderTagPeopleBodyMarkup(pf);
    } else if (action === 'pf-clear-tags') {
      const pf = getPostFlow();
      pf.taggedIds = [];
      const body = document.getElementById('pf-tp-body');
      if (body) body.innerHTML = renderTagPeopleBodyMarkup(pf);
    } else if (action === 'pf-tag-dept') {
      const pf = getPostFlow();
      pf.tagDept = actionButton.dataset.value || 'All Crew';
      const hasQuery = Boolean(String(pf.tagSearch || '').trim());
      app.querySelectorAll('#pf-tag-chips .pf-tp-chip').forEach(btn => {
        const val = btn.dataset.value;
        const active = val === pf.tagDept;
        const peachActive = hasQuery && val === 'Audio / FOH' && active;
        btn.classList.toggle('active', active && !peachActive);
        btn.classList.toggle('peach-active', peachActive);
        btn.innerHTML = `${peachActive ? '<i></i>' : ''}<span>${esc(val)}</span>`;
      });
      const body = document.getElementById('pf-tp-body');
      if (body) body.innerHTML = renderTagPeopleBodyMarkup(pf);
    } else if (action === 'pf-toggle-tag-result') {
      const pf = getPostFlow();
      if (pf.taggedIds.includes(id)) {
        pf.taggedIds = pf.taggedIds.filter(tid => tid !== id);
      } else if (pf.taggedIds.length < 10) {
        pf.taggedIds.push(id);
      } else {
        toast('Maximum 10 crew members can be tagged.');
      }
      const body = document.getElementById('pf-tp-body');
      if (body) body.innerHTML = renderTagPeopleBodyMarkup(pf);
    } else if (action === 'pf-clear-tag-search') {
      const pf = getPostFlow();
      pf.tagSearch = '';
      pf.tagDept = 'All Crew';
      render();
      const input = document.getElementById('pf-tag-search');
      if (input) input.focus();
    } else if (action === 'pf-scan-qr-tag') {
      toast('NFC / QR Truss badge scanner ready.');
    } else if (action === 'pf-generate-invite') {
      toast('Truss Guest Attestation Link copied to clipboard.');
    } else if (action === 'pf-invite-whatsapp') {
      toast('WhatsApp guest operator invite ready.');
    } else if (action === 'pf-invite-sms') {
      toast('SMS / Direct crew invite ready.');
    } else if (action === 'pf-confirm-tags') {
      back();
      toast('Tagged crew updated');
    } else if (action === 'pf-clear-event-search') {
      const pf = getPostFlow();
      pf.eventSearch = '';
      const input = document.getElementById('pf-event-search');
      if (input) { input.value = ''; input.focus(); }
      actionButton.hidden = true;
      const body = document.getElementById('pf-ed-body');
      if (body) body.innerHTML = renderEventDirectoryBodyMarkup(pf);
    } else if (action === 'pf-event-tier') {
      const pf = getPostFlow();
      pf.eventTier = actionButton.dataset.value || 'All Tiers';
      app.querySelectorAll('.pf-ed-tier-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.value === pf.eventTier));
      const body = document.getElementById('pf-ed-body');
      if (body) body.innerHTML = renderEventDirectoryBodyMarkup(pf);
    } else if (action === 'pf-select-event') {
      const pf = getPostFlow();
      pf.eventId = id;
      const body = document.getElementById('pf-ed-body');
      if (body) body.innerHTML = renderEventDirectoryBodyMarkup(pf);
    } else if (action === 'pf-register-event') {
      const pf = getPostFlow();
      const name = window.prompt('Enter event name to register spec (+ DWG):');
      const cleanName = String(name || '').trim().slice(0, 60);
      if (cleanName) {
        const venue = String(window.prompt('Enter venue & city:', 'Mumbai, India') || 'Mumbai, India').trim().slice(0, 80);
        const newEvt = {
          id: `evt-custom-${Date.now()}`,
          name: cleanName,
          shortName: cleanName.split(/\s+/).slice(0, 2).join(' '),
          venue,
          shortVenue: venue,
          house: 'Independent Production Spec',
          dateLabel: `${formatProductionDateRange(pf)}`,
          fullDate: formatProductionDateRange(pf),
          tier: 'Custom / DWG',
          filterTier: 'Corporate / Arena',
          code: `#EVT-${Math.floor(1000 + Math.random() * 8999)}`,
          verified: false,
          detailLine: 'Submitted DWG Spec • Pending Verification'
        };
        pf.customEvents.push(newEvt);
        pf.eventId = newEvt.id;
        pf.eventSearch = '';
        render();
        toast(`Registered ${cleanName}`);
      }
    } else if (action === 'pf-confirm-event') {
      const pf = getPostFlow();
      const allEvents = [...eventDirectoryRoster, ...pf.customEvents];
      const chosen = allEvents.find(e => e.id === pf.eventId) || eventDirectoryRoster[0];
      pf.venue = chosen.venue;
      back();
      toast(`Linked to ${chosen.name}`);
    } else if (action === 'pf-cal-prev') {
      const pf = getPostFlow();
      pf.monthIndex -= 1;
      if (pf.monthIndex < 0) { pf.monthIndex = 11; pf.year -= 1; }
      const maxD = new Date(pf.year, pf.monthIndex + 1, 0).getDate();
      pf.startDay = Math.min(pf.startDay, maxD);
      pf.endDay = Math.min(pf.endDay, maxD);
      render();
    } else if (action === 'pf-cal-next') {
      const pf = getPostFlow();
      pf.monthIndex += 1;
      if (pf.monthIndex > 11) { pf.monthIndex = 0; pf.year += 1; }
      const maxD = new Date(pf.year, pf.monthIndex + 1, 0).getDate();
      pf.startDay = Math.min(pf.startDay, maxD);
      pf.endDay = Math.min(pf.endDay, maxD);
      render();
    } else if (action === 'pf-pick-day') {
      const pf = getPostFlow();
      const day = Number(actionButton.dataset.day);
      if (!Number.isFinite(day)) return;
      if (!pf.pickingEnd) {
        pf.startDay = day;
        pf.endDay = day;
        pf.pickingEnd = true;
      } else {
        if (day < pf.startDay) {
          pf.endDay = pf.startDay;
          pf.startDay = day;
        } else {
          pf.endDay = day;
        }
        pf.pickingEnd = false;
      }
      render();
    } else if (action === 'pf-select-shift') {
      const pf = getPostFlow();
      pf.shiftId = id || 'shift-01';
      render();
    } else if (action === 'pf-toggle-geofence') {
      const pf = getPostFlow();
      pf.geofenceEnabled = !pf.geofenceEnabled;
      actionButton.classList.toggle('on', pf.geofenceEnabled);
      actionButton.setAttribute('aria-checked', String(pf.geofenceEnabled));
    } else if (action === 'pf-toggle-wage') {
      const pf = getPostFlow();
      pf.wageLedgerEnabled = !pf.wageLedgerEnabled;
      actionButton.classList.toggle('on', pf.wageLedgerEnabled);
      actionButton.setAttribute('aria-checked', String(pf.wageLedgerEnabled));
    } else if (action === 'pf-apply-schedule') {
      const pf = getPostFlow();
      pf.pickingEnd = false;
      const shift = productionShifts.find(s => s.id === pf.shiftId) || productionShifts[0];
      back();
      toast(`Schedule applied (${formatShortDateRange(pf)}, ${shift.shortLabel})`);
    } else if (action === 'select-discipline') {
      disciplineDraftRole = actionButton.dataset.title || 'Event Design & Experience';
      const list = document.getElementById('pd-cards-list');
      if (list) list.innerHTML = renderDisciplineCardsMarkup();
      const secList = document.getElementById('pd-secondary-list');
      if (secList) secList.innerHTML = renderSecondarySpecialisationsMarkup();
      render();
    } else if (action === 'toggle-secondary-spec') {
      const val = actionButton.dataset.value || '';
      if (val) {
        if (disciplineReturnTarget === 'create-details') {
          disciplineDraftSecondary = [val];
        } else if (disciplineDraftSecondary.includes(val)) {
          disciplineDraftSecondary = disciplineDraftSecondary.filter(s => s !== val);
        } else {
          disciplineDraftSecondary = [...disciplineDraftSecondary, val];
        }
        const secList = document.getElementById('pd-secondary-list');
        if (secList) secList.innerHTML = renderSecondarySpecialisationsMarkup();
      }
    } else if (action === 'add-custom-specialisation') {
      const entered = window.prompt('Add your specialisation:', disciplineSearch.trim());
      const clean = String(entered || '').trim().slice(0, 48);
      if (clean) {
        if (!disciplineCustomSecondaries.includes(clean)) disciplineCustomSecondaries.push(clean);
        if (!disciplineDraftSecondary.includes(clean)) disciplineDraftSecondary.push(clean);
        const secList = document.getElementById('pd-secondary-list');
        if (secList) secList.innerHTML = renderSecondarySpecialisationsMarkup();
        toast(`Added "${clean}"`);
      }
    } else if (action === 'toggle-hard-skill') {
      const val = actionButton.dataset.value || '';
      if (val) {
        disciplineDraftHardSkills = disciplineDraftHardSkills.includes(val)
          ? disciplineDraftHardSkills.filter(s => s !== val)
          : [...disciplineDraftHardSkills, val];
        const sk = document.getElementById('pd-skills-list');
        if (sk) sk.innerHTML = renderSkillsPickerMarkup();
      }
    } else if (action === 'toggle-soft-skill') {
      const val = actionButton.dataset.value || '';
      if (val) {
        disciplineDraftSoftSkills = disciplineDraftSoftSkills.includes(val)
          ? disciplineDraftSoftSkills.filter(s => s !== val)
          : [...disciplineDraftSoftSkills, val];
        const sk = document.getElementById('pd-skills-list');
        if (sk) sk.innerHTML = renderSkillsPickerMarkup();
      }
    } else if (action === 'add-custom-skill') {
      const kind = actionButton.dataset.kind || 'hard';
      const entered = window.prompt(`Add a ${kind} skill:`, disciplineSkillSearch.trim());
      const clean = String(entered || '').trim().slice(0, 48);
      if (clean) {
        if (kind === 'soft') {
          if (!disciplineCustomSoftSkills.includes(clean)) disciplineCustomSoftSkills.push(clean);
          if (!disciplineDraftSoftSkills.includes(clean)) disciplineDraftSoftSkills.push(clean);
        } else {
          if (!disciplineCustomHardSkills.includes(clean)) disciplineCustomHardSkills.push(clean);
          if (!disciplineDraftHardSkills.includes(clean)) disciplineDraftHardSkills.push(clean);
        }
        const sk = document.getElementById('pd-skills-list');
        if (sk) sk.innerHTML = renderSkillsPickerMarkup();
        toast(`Added ${kind} skill "${clean}"`);
      }
    } else if (action === 'toggle-discipline-badge') {
      disciplineDraftShowBadge = !disciplineDraftShowBadge;
      actionButton.classList.toggle('on', disciplineDraftShowBadge);
      actionButton.setAttribute('aria-checked', String(disciplineDraftShowBadge));
    } else if (action === 'request-custom-discipline') {
      const defaultVal = disciplineSearch.trim();
      const entered = window.prompt('Enter your custom discipline title:', defaultVal);
      const clean = String(entered || '').trim().slice(0, 48);
      if (clean) {
        const allItems = [...primaryDisciplineRegistry, ...disciplineCustomEntries];
        if (!allItems.some(item => item.title.toLowerCase() === clean.toLowerCase())) {
          disciplineCustomEntries.push({
            id: `custom-${Date.now()}`,
            title: clean,
            subtitle: 'Custom Truss Title • Pending Registry Review',
            icon: 'spark',
            tone: 'orange'
          });
        }
        disciplineDraftRole = clean;
        disciplineSearch = '';
        const input = document.getElementById('pd-search');
        if (input) input.value = '';
        const list = document.getElementById('pd-cards-list');
        if (list) list.innerHTML = renderDisciplineCardsMarkup();
        toast(`Selected "${clean}"`);
      }
    } else if (action === 'update-banner-art') {
      toast('Banner art preview updated locally.');
    } else if (action === 'remove-affiliation') {
      const targetVal = actionButton.dataset.value || '';
      const current = editProfileDraftAffiliations !== null
        ? [...editProfileDraftAffiliations]
        : [...(Array.isArray(state.profile.affiliations) ? state.profile.affiliations : ['Intent Studio'])];
      editProfileDraftAffiliations = current.filter(item => item !== targetVal);
      const row = document.getElementById('ep-affiliations-row');
      if (row) row.innerHTML = renderEditAffiliationsMarkup(editProfileDraftAffiliations);
    } else if (action === 'add-affiliation') {
      const next = window.prompt('Add associated space or collective:');
      const trimmed = String(next || '').trim();
      if (trimmed) {
        const current = editProfileDraftAffiliations !== null
          ? [...editProfileDraftAffiliations]
          : [...(Array.isArray(state.profile.affiliations) ? state.profile.affiliations : ['Intent Studio'])];
        if (!current.some(item => item.toLowerCase() === trimmed.toLowerCase())) {
          current.push(trimmed.slice(0, 40));
          editProfileDraftAffiliations = current;
          const row = document.getElementById('ep-affiliations-row');
          if (row) row.innerHTML = renderEditAffiliationsMarkup(editProfileDraftAffiliations);
        }
      }
    } else if (action === 'toggle-edit-verified') {
      const currentOn = editProfileDraftVerified !== null
        ? editProfileDraftVerified
        : (state.profile.showVerifiedBadge !== false);
      editProfileDraftVerified = !currentOn;
      actionButton.classList.toggle('on', editProfileDraftVerified);
      actionButton.setAttribute('aria-checked', String(editProfileDraftVerified));
      const badge = document.getElementById('ep-verified-badge');
      if (badge) badge.hidden = !editProfileDraftVerified;
    } else if (action === 'preview-beacon-qr') {
      syncEditProfileDraftFields();
      const draftName = (editProfileDraftFields && editProfileDraftFields.name ? editProfileDraftFields.name.trim() : '') || state.profile.name || 'Ansh Kapadia';
      const draftHandleRaw = (editProfileDraftFields && editProfileDraftFields.handle ? editProfileDraftFields.handle.trim() : '') || state.profile.handle || '@ansh.intent';
      const draftHandle = normalizeHandle(draftHandleRaw.startsWith('@') ? draftHandleRaw : `@${draftHandleRaw}`);
      shareCopied = false;
      shareModalProfile = {
        name: draftName,
        handle: draftHandle,
        subtitle: `Share ${draftName}'s profile and portfolio & event projects with your crew!`
      };
      render();
    } else if (action === 'deactivate-profile') {
      state.settings.publicProfile = !state.settings.publicProfile;
      if (!save()) return;
      actionButton.textContent = state.settings.publicProfile ? 'Deactivate Public Profile' : 'Reactivate Public Profile';
      toast(state.settings.publicProfile ? 'Public profile reactivated in this preview.' : 'Public profile deactivated in this preview.');
    } else if (action === 'toggle-catalog-save') {
      if (savedCatalogItems.has(id)) { savedCatalogItems.delete(id); toast('Removed from saved'); }
      else { savedCatalogItems.add(id); toast('Saved spot'); }
      render();
    } else if (action === 'toggle-catalog-like') {
      const offKey = `off:${id}`;
      if (likedCatalogItems.has(id)) {
        likedCatalogItems.delete(id);
      } else if (likedCatalogItems.has(offKey)) {
        likedCatalogItems.delete(offKey);
      } else {
        const allItems = [...unfollowedCatalogItems, ...followedCatalogItems, ...curatedCatalogItems];
        const found = allItems.find(item => item.id === id);
        if (found && found.likedDefault) likedCatalogItems.add(offKey);
        else likedCatalogItems.add(id);
      }
      render();
    } else if (action === 'request-project-credit') {
      const post = state.feedPosts.find(item => item.id === id);
      if (!post) return;
      state.creditRequests = state.creditRequests || {};
      if (state.creditRequests[id]) {
        delete state.creditRequests[id];
        if (!save()) return;
        render();
        toast('Credit request withdrawn');
      } else {
        state.creditRequests[id] = { requestedAt: new Date().toISOString(), role: state.profile.role || 'Designer' };
        addNotification(`Credit request sent to ${post.author} for ${post.title}.`, 'post', post.id);
        if (!save()) return;
        render();
        toast(`Credit request sent to ${post.author}`);
      }
    } else if (action === 'focus-comments') {
      const target = document.getElementById('comment-text') || document.getElementById('post-comments-section');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (typeof target.focus === 'function') target.focus();
      }
    } else if (action === 'crew-toggle-verified') {
      crewVerifiedOnly = !crewVerifiedOnly;
      render();
    } else if (action === 'circle-share') {
      const post = state.feedPosts.find(item => item.circleId === id);
      if (post) await shareLink('Truss crew', `Join ${post.title} near ${post.location}.`, shareUrl('circle', id));
    } else if (action === 'tickets') go('ticket-preview', id || selectedId);
    else if (action === 'filters') { showFilterSheet = true; render(); }
    else if (action === 'close-filters' || action === 'apply-filters') { showFilterSheet = false; render(); }
    else if (action === 'reset-filters') { searchCity = 'All locations'; searchSort = 'Relevance'; showFilterSheet = false; render(); }
    else if (action === 'hidden-spot' || action === 'create-spot') go('create-spot');
    else if (action === 'create-project-from-field') {
      resetPostFlowState();
      const pf = getPostFlow();
      const fieldName = actionButton.dataset.field || '';
      if (fieldName && fieldName !== 'All Spots') {
        pf.projectDetails.role = fieldName;
        pf.credential = fieldName;
      }
      go('create-project');
    }
    else if (action === 'create-post') {
      resetPostFlowState();
      const pf = getPostFlow();
      const aud = actionButton.dataset.audience || '';
      if (aud && aud !== 'All Spots') {
        pf.projectDetails.role = aud;
        pf.credential = aud;
      }
      go('create-project');
    }
    else if (action === 'focus-search') {
      const input = document.getElementById('search');
      if (input && document.activeElement !== input) input.focus();
      if (!searchExpanded) expandSearch();
    } else if (action === 'close-search') {
      collapseSearch(true);
    } else if (action === 'clear-search') {
      query = '';
      activeSuggestionIndex = -1;
      const input = document.getElementById('search');
      if (input) {
        input.value = '';
        input.focus();
      }
      updateSearchClearButton();
      if (!searchExpanded) expandSearch();
      else updateSearchSuggestions();
      updateDiscoveryBody();
    } else if (action === 'remove-recent') {
      const value = actionButton.dataset.value || '';
      state.recentSearches = state.recentSearches.filter(item => item.toLowerCase() !== value.toLowerCase());
      if (!save()) return;
      if (searchExpanded) {
        updateSearchSuggestions();
        updateDiscoveryBody();
      } else {
        render();
      }
    } else if (action === 'fill-suggestion') {
      const value = actionButton.dataset.value || '';
      query = value;
      activeSuggestionIndex = -1;
      const input = document.getElementById('search');
      if (input) {
        input.value = query;
        input.focus();
        input.setSelectionRange(query.length, query.length);
      }
      updateSearchClearButton();
      if (!searchExpanded) expandSearch();
      else updateSearchSuggestions();
      updateDiscoveryBody();
    } else if (action === 'select-suggestion') {
      const value = actionButton.dataset.value || '';
      const targetPage = actionButton.dataset.targetPage;
      const targetId = actionButton.dataset.targetId || '';
      addRecentSearch(value);
      if (targetPage) {
        go(targetPage, targetId);
      } else {
        query = value;
        searchCategory = 'All';
        searchType = 'All';
        searchExpanded = false;
        activeSuggestionIndex = -1;
        render();
      }
    } else if (action === 'clear-recent-searches') {
      state.recentSearches = [];
      if (!save()) return;
      if (searchExpanded) {
        updateSearchSuggestions();
        updateDiscoveryBody();
      } else {
        render();
      }
    } else if (action === 'use-recent') {
      historyStack.push(page);
      page = 'search';
      query = actionButton.dataset.value || '';
      searchCategory = 'All';
      searchType = 'All';
      searchExpanded = false;
      activeSuggestionIndex = -1;
      render();
    } else if (action === 'toggle-setting') {
      const key = id;
      if (Object.prototype.hasOwnProperty.call(state.settings, key)) {
        state.settings[key] = !state.settings[key];
        if (!save()) return;
        render();
      }
    } else if (action === 'settings-help') {
      toast('Truss Ops Support Desk • 24/7 Venue & DigiLocker Helpline');
    } else if (action === 'set-truss-visibility') {
      const val = actionButton.dataset.value || 'Circle Only';
      state.settings.trussVisibility = val;
      if (!save()) return;
      render();
    } else if (action === 'set-call-sheet-access') {
      const val = actionButton.dataset.value || 'Any Verified Lead';
      state.settings.callSheetAccess = val;
      if (!save()) return;
      render();
    } else if (action === 'toggle-2fa') {
      state.settings.twoFactorActive = !state.settings.twoFactorActive;
      if (!save()) return;
      render();
      toast(state.settings.twoFactorActive ? 'Two-Factor Authentication active' : 'Two-Factor Authentication paused in preview');
    } else if (action === 'export-rigging-log') {
      const csvRows = [
        ['Truss ID', 'Name', 'Discipline', 'Spot', 'Status'],
        ['TRUSS-IN-8842', state.profile.name, state.profile.role, 'Sub-Level 2 Concrete Vault', 'Verified'],
        ['TRUSS-IN-8842', state.profile.name, state.profile.role, 'Jio Arena Main Grid', 'Verified']
      ];
      const csvContent = csvRows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
      try {
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'truss-rigging-audit-log.csv';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (_) {}
      toast('Exported Work Record & Rigging Log (CSV)');
    } else if (action === 'logout-terminals') {
      toast('Signed out of your Truss account.');
    } else if (action === 'reset-prototype') {
      try { localStorage.removeItem(storageKey); } catch (_) {}
      try { sessionStorage.clear(); } catch (_) {}
      toast('Resetting prototype to defaults...');
      window.setTimeout(() => {
        window.location.hash = '#home';
        window.location.reload();
      }, 220);
    } else if (action === 'archive-rigging-profile') {
      state.settings.publicProfile = !state.settings.publicProfile;
      if (!save()) return;
      render();
      toast(state.settings.publicProfile ? 'Rigging profile reactivated in preview.' : 'Rigging profile archived in preview.');
    } else if (action === 'circle-join') {
      state.circleMembers = state.circleMembers.includes(id) ? state.circleMembers.filter(item => item !== id) : [...state.circleMembers, id];
      if (!save()) return;
      render();
      toast(state.circleMembers.includes(id) ? 'Join request saved in this browser.' : 'Join request removed from this browser.');
    } else if (action === 'auth-skip-splash') {
      if (splashTimer) { window.clearTimeout(splashTimer); splashTimer = null; }
      authState.error = '';
      go('login');
    } else if (action === 'auth-login-submit') {
      const emailEl = document.getElementById('auth-login-email');
      const passEl = document.getElementById('auth-login-pass');
      authState.email = emailEl ? emailEl.value.trim() : authState.email;
      authState.password = passEl ? passEl.value : authState.password;
      if (!authState.email || !authState.password) {
        authState.error = 'Please enter your email and password.';
        render();
        return;
      }
      authState.error = '';
      historyStack = [];
      go('home');
      toast(`Welcome back, ${state.profile.name || 'Ansh'}!`);
    } else if (action === 'auth-social-login') {
      const provider = actionButton.dataset.provider || 'Google';
      authState.error = '';
      historyStack = [];
      go('home');
      toast(`Signed in with ${provider}`);
    } else if (action === 'auth-signup-submit') {
      const nameEl = document.getElementById('auth-signup-name');
      const emailEl = document.getElementById('auth-signup-email');
      const passEl = document.getElementById('auth-signup-pass');
      authState.fullName = nameEl ? nameEl.value.trim() : authState.fullName;
      authState.email = emailEl ? emailEl.value.trim() : authState.email;
      authState.password = passEl ? passEl.value : authState.password;
      if (!authState.email || !authState.password) {
        authState.error = 'Please enter your email and password to sign up.';
        render();
        return;
      }
      authState.error = '';
      go('verify-email');
    } else if (action === 'auth-resend-otp') {
      toast(`Verification code resent to ${authState.email || 'your email'}`);
    } else if (action === 'auth-verify-submit') {
      if (authState.fullName) {
        state.profile.name = authState.fullName;
        save();
      }
      historyStack = [];
      go('home');
      toast('Email verified! Welcome to Truss.');
    } else if (action === 'auth-forgot-submit') {
      const emailEl = document.getElementById('auth-forgot-email');
      if (emailEl && emailEl.value.trim()) authState.email = emailEl.value.trim();
      authState.resetDone = false;
      go('reset-password');
      toast('Reset link verified in preview');
    } else if (action === 'auth-reset-submit') {
      authState.resetDone = true;
      render();
    } else if (action === 'auth-reset-done-login') {
      authState.resetDone = false;
      historyStack = [];
      go('login');
    } else if (action === 'auth-preview') {
      go('login');
    }
    else if (action === 'share') {
      if (!state.settings.publicProfile) toast('Profile preview sharing is turned off in Settings.');
      else {
        const ownHandle = normalizeHandle(state.profile.handle || `@${String(state.profile.name || 'ansh').toLowerCase().split(/\s+/)[0]}.intent`);
        shareCopied = false;
        shareModalProfile = {
          name: state.profile.name || 'Ansh Kapadia',
          handle: ownHandle,
          subtitle: `Share ${state.profile.name || 'Ansh Kapadia'}'s profile and portfolio & event projects with your crew!`
        };
        render();
      }
    } else if (action === 'approve-project-credit') {
      const postId = actionButton.dataset.postId || selectedId;
      const targetPost = state.feedPosts.find(p => p.id === postId);
      const list = (state.incomingCreditRequests && state.incomingCreditRequests[postId]) || [];
      const req = list.find(r => r.id === id);
      if (targetPost && req) {
        targetPost.contributors = Array.isArray(targetPost.contributors) && targetPost.contributors.length
          ? [...targetPost.contributors]
          : [...projectContributorsDefault];
        if (!targetPost.contributors.some(c => c.name === req.name)) {
          targetPost.contributors.push({
            id: req.personId || req.id,
            name: req.name,
            handle: req.handle,
            role: req.role,
            avatar: req.avatar || 'assets/avatar-rohan.jpg',
            status: 'verified',
            statusLabel: 'VERIFIED CONTRIBUTOR'
          });
        }
        state.incomingCreditRequests[postId] = list.filter(r => r.id !== id);
        state.notifications = (state.notifications || []).filter(n => !(n.type === 'credit-request' && n.targetId === postId && n.actor === req.name));
        if (!save()) return;
        render();
        toast(`${req.name} added to project credits`);
      }
    } else if (action === 'decline-project-credit') {
      const postId = actionButton.dataset.postId || selectedId;
      const list = (state.incomingCreditRequests && state.incomingCreditRequests[postId]) || [];
      const req = list.find(r => r.id === id);
      if (state.incomingCreditRequests && state.incomingCreditRequests[postId]) {
        state.incomingCreditRequests[postId] = list.filter(r => r.id !== id);
      }
      if (req) {
        state.notifications = (state.notifications || []).filter(n => !(n.type === 'credit-request' && n.targetId === postId && n.actor === req.name));
      }
      if (!save()) return;
      render();
      toast('Credit request declined');
    } else if (action === 'clear-notifications') { state.notifications = []; if (!save()) return; render(); }
    else if (action === 'reset') {
      if (window.confirm('Reset all Truss demo data in this browser?')) {
        state = structuredClone(seed);
        if (!save()) return;
        page = 'home'; historyStack = []; query = ''; activeFilter = 'All'; searchCategory = 'All'; searchType = 'All'; searchCity = 'All locations'; searchSort = 'Relevance'; homeFilter = 'All Spots'; createAudience = 'Designer'; profileTab = 'activity'; savedTab = 'events'; circleTab = 'overview'; showFilterSheet = false; searchExpanded = false; activeSuggestionIndex = -1; render();
      }
    }
    return;
  }

  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    if (pageButton.tagName === 'A') event.preventDefault();
    if (pageButton.dataset.page === 'create-post') createAudience = 'Designer';
    go(pageButton.dataset.page, pageButton.dataset.id);
    return;
  }

  const card = event.target.closest('[data-open]');
  if (card && !event.target.closest('button')) go(card.dataset.open, card.dataset.id);
});

app.addEventListener('focusin', event => {
  if (event.target.id === 'search' && page === 'search' && !searchExpanded) {
    expandSearch();
  }
});

app.addEventListener('keydown', event => {
  if (event.key === 'Escape' && moreMenuPostId) {
    event.preventDefault();
    moreMenuPostId = null;
    render();
    return;
  }
  if (event.key === 'Escape' && connectModalProfile) {
    event.preventDefault();
    connectModalProfile = null;
    render();
    return;
  }
  if (event.key === 'Escape' && shareModalProfile) {
    event.preventDefault();
    shareModalProfile = null;
    shareCopied = false;
    render();
    return;
  }
  if (event.target.id === 'search' && page === 'search') {
    if (event.key === 'Escape') {
      event.preventDefault();
      collapseSearch(true);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (!searchExpanded) expandSearch();
      const rows = [...app.querySelectorAll('#search-suggestions .suggestion-row')];
      if (!rows.length) return;
      event.preventDefault();
      activeSuggestionIndex = event.key === 'ArrowDown'
        ? (activeSuggestionIndex + 1) % rows.length
        : (activeSuggestionIndex <= 0 ? rows.length - 1 : activeSuggestionIndex - 1);
      rows.forEach((row, index) => {
        const isCurrent = index === activeSuggestionIndex;
        row.classList.toggle('active', isCurrent);
        row.setAttribute('aria-selected', String(isCurrent));
        if (isCurrent) row.scrollIntoView({ block: 'nearest' });
      });
      return;
    }
    if (event.key === 'Enter' && searchExpanded && activeSuggestionIndex >= 0) {
      const activeMain = app.querySelector(`#search-suggestions .suggestion-row[data-suggestion-index="${activeSuggestionIndex}"] .suggestion-main`);
      if (activeMain) {
        event.preventDefault();
        activeMain.click();
        return;
      }
    }
  }
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-open]')) {
    event.preventDefault();
    go(event.target.dataset.open, event.target.dataset.id);
  }
});

app.addEventListener('input', event => {
  if (event.target.id === 'search') {
    query = event.target.value;
    activeSuggestionIndex = -1;
    updateSearchClearButton();
    if (!searchExpanded) expandSearch();
    else updateSearchSuggestions();
    updateDiscoveryBody();
  } else if (event.target.id === 'crew-search') {
    const position = event.target.selectionStart;
    crewSearch = event.target.value;
    render();
    const input = document.getElementById('crew-search');
    input.focus();
    if (position !== null) input.setSelectionRange(position, position);
  } else if (event.target.id === 'ep-bio') {
    const counter = document.getElementById('ep-bio-count');
    if (counter) counter.textContent = `${event.target.value.length}/150`;
  } else if (event.target.id === 'pd-search') {
    disciplineSearch = event.target.value;
    const list = document.getElementById('pd-cards-list');
    if (list) list.innerHTML = renderDisciplineCardsMarkup();
    const secList = document.getElementById('pd-secondary-list');
    if (secList) secList.innerHTML = renderSecondarySpecialisationsMarkup();
  } else if (event.target.id === 'pd-skill-search') {
    disciplineSkillSearch = event.target.value;
    const sk = document.getElementById('pd-skills-list');
    if (sk) sk.innerHTML = renderSkillsPickerMarkup();
  } else if (event.target.id === 'pf-log-statement') {
    const pf = getPostFlow();
    pf.logStatement = event.target.value;
    const counter = document.getElementById('pf-log-count');
    if (counter) counter.textContent = `${pf.logStatement.length} / 60`;
  } else if (event.target.id === 'pf-tag-search') {
    const pf = getPostFlow();
    const hadQuery = Boolean(String(pf.tagSearch || '').trim());
    pf.tagSearch = event.target.value;
    const hasQuery = Boolean(String(pf.tagSearch || '').trim());
    if (hadQuery !== hasQuery) {
      const pos = event.target.selectionStart;
      render();
      const input = document.getElementById('pf-tag-search');
      if (input) {
        input.focus();
        if (pos !== null) input.setSelectionRange(pos, pos);
      }
    } else {
      const body = document.getElementById('pf-tp-body');
      if (body) body.innerHTML = renderTagPeopleBodyMarkup(pf);
    }
  } else if (event.target.id === 'pf-event-search') {
    const pf = getPostFlow();
    pf.eventSearch = event.target.value;
    const clearBtn = app.querySelector('.pf-ed-clear-btn');
    if (clearBtn) clearBtn.hidden = !pf.eventSearch;
    const body = document.getElementById('pf-ed-body');
    if (body) body.innerHTML = renderEventDirectoryBodyMarkup(pf);
  } else if (event.target.id === 'crew-name-input') {
    const draft = getCrewDraft();
    draft.name = event.target.value;
    const btn = app.querySelector('.cc-create-btn');
    if (btn) btn.disabled = !draft.name.trim();
  } else if (event.target.id === 'crew-desc-input') {
    getCrewDraft().description = event.target.value;
  } else if (event.target.id === 'crew-loc-input') {
    getCrewDraft().location = event.target.value;
  } else if (event.target.id === 'crew-member-search') {
    const position = event.target.selectionStart;
    getCrewDraft().search = event.target.value;
    render();
    const input = document.getElementById('crew-member-search');
    if (input) {
      input.focus();
      if (position !== null) input.setSelectionRange(position, position);
    }
  } else if (event.target.matches('[data-otp-index]')) {
    const idx = Number(event.target.dataset.otpIndex);
    const val = event.target.value.replace(/\D/g, '').slice(-1);
    event.target.value = val;
    authState.otp[idx] = val;
    if (val && idx < 5) {
      const next = app.querySelector(`[data-otp-index="${idx + 1}"]`);
      if (next) next.focus();
    }
  } else if (event.target.id === 'own-profile-search') {
    const pos = event.target.selectionStart;
    profileSearchQuery = event.target.value;
    render();
    const inp = document.getElementById('own-profile-search');
    if (inp) { inp.focus(); if (pos !== null) inp.setSelectionRange(pos, pos); }
  } else if (event.target.id === 'other-profile-search') {
    const pos = event.target.selectionStart;
    otherProfileSearchQuery = event.target.value;
    render();
    const inp = document.getElementById('other-profile-search');
    if (inp) { inp.focus(); if (pos !== null) inp.setSelectionRange(pos, pos); }
  } else if (event.target.id === 'lp-body') {
    const lp = getLightPostDraft();
    lp.body = event.target.value;
    const countEl = document.getElementById('lp-char-count');
    if (countEl) {
      countEl.textContent = `${lp.body.length} / 160`;
      countEl.classList.toggle('warn', 160 - lp.body.length < 20);
    }
    const pubBtn = app.querySelector('[data-action="submit-light-post"]');
    if (pubBtn) pubBtn.disabled = !lp.body.trim();
  } else if (event.target.id === 'lp-title') {
    getLightPostDraft().title = event.target.value;
  } else if (event.target.id.startsWith('ee-') && editEntryDraft) {
    const eid = event.target.id;
    if (eid === 'ee-title') editEntryDraft.title = event.target.value;
    else if (eid === 'ee-body') {
      editEntryDraft.body = event.target.value;
      const cnt = document.getElementById('ee-char-count');
      if (cnt) cnt.textContent = `${editEntryDraft.body.length} / 160`;
    }
    else if (eid === 'ee-event-type') editEntryDraft.eventType = event.target.value;
    else if (eid === 'ee-timeline-start') editEntryDraft.timelineStart = event.target.value;
    else if (eid === 'ee-timeline-end') editEntryDraft.timelineEnd = event.target.value;
    else if (eid === 'ee-location') editEntryDraft.location = event.target.value;
    else if (eid === 'ee-role') editEntryDraft.role = event.target.value;
    else if (eid === 'ee-client') editEntryDraft.clientName = event.target.value;
    else if (eid === 'ee-org-team') editEntryDraft.organizingTeam = event.target.value;
    else if (eid === 'ee-guests') editEntryDraft.guests = event.target.value;
    else if (eid === 'ee-theme') editEntryDraft.theme = event.target.value;
    else if (eid === 'ee-skills') editEntryDraft.skills = event.target.value;
    else if (eid === 'ee-vendor-name') { if (editEntryDraft.vendorDraft) editEntryDraft.vendorDraft.name = event.target.value; }
    else if (eid === 'ee-vendor-cat') { if (editEntryDraft.vendorDraft) editEntryDraft.vendorDraft.category = event.target.value; }
    else if (eid === 'ee-link') editEntryDraft.link = event.target.value;
  } else if (event.target.id.startsWith('cp-')) {
    const pd = getPostFlow().projectDetails;
    const id = event.target.id;
    if (id === 'cp-title') pd.title = event.target.value;
    else if (id === 'cp-client') pd.clientName = event.target.value;
    else if (id === 'cp-org-team') pd.organizingTeam = event.target.value;
    else if (id === 'cp-event-type') pd.eventType = event.target.value;
    else if (id === 'cp-timeline-start') pd.timelineStart = event.target.value;
    else if (id === 'cp-timeline-end') pd.timelineEnd = event.target.value;
    else if (id === 'cp-location') pd.location = event.target.value;
    else if (id === 'cp-role') pd.role = event.target.value;
    else if (id === 'cp-guests') pd.guests = event.target.value;
    else if (id === 'cp-theme') pd.theme = event.target.value;
    else if (id === 'cp-description') pd.description = event.target.value;
    else if (id === 'cp-org') pd.organisationName = event.target.value;
    else if (id === 'cp-coord') pd.coordinatorName = event.target.value;
    else if (id === 'cp-skills') pd.skills = event.target.value;
    else if (id === 'cp-sponsors') pd.sponsors = event.target.value;
    else if (id === 'cp-link') pd.link = event.target.value;
    else if (id === 'cp-vendor-name') pd.vendorDraft.name = event.target.value;
    else if (id === 'cp-vendor-cat') pd.vendorDraft.category = event.target.value;
    else if (id === 'cp-vendor-service') pd.vendorDraft.service = event.target.value;
  } else if (event.target.id === 'ep-handle') {
    const clean = event.target.value.replace(/^@+/, '').replace(/\s+/g, '').toLowerCase();
    if (event.target.value !== clean) {
      const pos = event.target.selectionStart;
      event.target.value = clean;
      if (pos !== null) event.target.setSelectionRange(Math.min(pos, clean.length), Math.min(pos, clean.length));
    }
    const preview = document.getElementById('ep-handle-preview');
    if (preview) preview.textContent = `truss.network/@${clean || 'ansh.intent'}`;
  }
});

app.addEventListener('change', async event => {
  if (event.target.id === 'lp-image-input' && page === 'create-post-light') {
    try {
      const lp = getLightPostDraft();
      if (!Array.isArray(lp.images)) lp.images = lp.image ? [lp.image] : [];
      const files = Array.from(event.target.files || []).slice(0, Math.max(0, 4 - lp.images.length));
      for (const file of files) {
        if (!file.type.startsWith('image/') || file.size > 1500000) continue;
        const dataUrl = await new Promise((res, rej) => {
          const r = new FileReader();
          r.onload = () => res(String(r.result));
          r.onerror = () => rej(new Error('Could not read image'));
          r.readAsDataURL(file);
        });
        if (dataUrl) lp.images.push(dataUrl);
      }
      lp.image = lp.images[0] || '';
      render();
      if (files.length) toast(`${files.length} ${files.length === 1 ? 'photo' : 'photos'} attached`);
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (event.target.id === 'crew-photo-input' && page === 'create-crew') {
    try {
      const img = await readImage(event.target);
      if (img) {
        getCrewDraft().photo = img;
        render();
        toast('Crew photo updated.');
      }
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (event.target.id === 'avatar' && page === 'edit-profile') {
    try {
      const img = await readImage(event.target);
      if (img) {
        editProfileDraftAvatar = img;
        const preview = document.getElementById('ep-avatar-preview');
        if (preview) preview.innerHTML = `<img src="${esc(img)}" alt="Profile portrait">`;
        toast('Portrait preview updated.');
      }
    } catch (error) {
      toast(error.message);
    }
  }
});

app.addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  try {
    if (form.id === 'search-form') {
      addRecentSearch(query);
      searchExpanded = false;
      activeSuggestionIndex = -1;
      render();
    } else if (form.id === 'event-form') {
      const image = await readImage(form.querySelector('#image'));
      const id = `e${Date.now()}`;
      state.events.unshift({
        id, title: String(data.get('title')).trim(), category: data.get('category'), date: String(data.get('date')).trim(),
        venue: String(data.get('venue')).trim(), price: data.get('price') || 'Free', detail: 'Demo listing',
        description: String(data.get('description') || '').trim(), image: image || 'assets/event-2.png',
        lineup: [state.profile.name], spots: 'Sample availability', saved: false
      });
      addNotification(`${data.get('title')} was added to your local event previews.`, 'event', id);
      if (!save()) return;
      go('event', id); toast('Event preview saved');
    } else if (form.id === 'profile-form') {
      const uploadedAvatar = await readImage(form.querySelector('#avatar'));
      const rawHandle = String(data.get('handle') || state.profile.handle || 'ansh.intent').trim().replace(/^@+/, '').replace(/\s+/g, '').toLowerCase();
      const nextHandle = normalizeHandle(`@${rawHandle || 'ansh.intent'}`);
      const nextAffiliations = editProfileDraftAffiliations !== null
        ? [...editProfileDraftAffiliations]
        : (Array.isArray(state.profile.affiliations) ? state.profile.affiliations : ['Intent Studio']);
      const nextExtraDisciplines = editProfileDraftExtraDisciplines !== null
        ? [...editProfileDraftExtraDisciplines]
        : (Array.isArray(state.profile.extraDisciplines) ? state.profile.extraDisciplines : []);
      const nextVerified = editProfileDraftVerified !== null
        ? editProfileDraftVerified
        : (state.profile.showVerifiedBadge !== false);
      const nextShowBadge = editProfileDraftShowBadge !== null
        ? editProfileDraftShowBadge
        : (state.profile.showDisciplineBadge !== false);
      const nextAvatar = uploadedAvatar || (editProfileDraftAvatar !== null ? editProfileDraftAvatar : state.profile.avatar);
      state.profile = {
        ...state.profile,
        name: String(data.get('name') || state.profile.name).trim(),
        handle: nextHandle,
        role: String(data.get('role') || state.profile.role).trim(),
        extraDisciplines: nextExtraDisciplines,
        city: String(data.get('city') || state.profile.city).trim(),
        bio: String(data.get('bio') || '').trim(),
        website: String(data.get('website') || '').trim(),
        affiliations: nextAffiliations,
        showVerifiedBadge: nextVerified,
        showDisciplineBadge: nextShowBadge,
        avatar: nextAvatar
      };
      resetEditProfileDrafts();
      if (!save()) return;
      go('profile'); toast('Profile updated');
    } else if (form.id === 'comment-form') {
      const postId = String(data.get('postId'));
      const text = String(data.get('text') || '').trim();
      const post = state.feedPosts.find(item => item.id === postId);
      if (post && text) {
        state.commentsByPost[postId] = state.commentsByPost[postId] || [];
        state.commentsByPost[postId].push({ author: state.profile.name, text, time: 'Just now' });
        post.comments += 1;
        if (!save()) return;
        render();
        toast('Comment saved in this browser.');
      }
    } else if (form.id === 'ticket-form') {
      const eventId = String(data.get('eventId'));
      const quantity = Number(data.get('quantity'));
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 4) throw new Error('Choose between 1 and 4 demo spots.');
      state.reservations = state.reservations.filter(item => item.eventId !== eventId);
      state.reservations.push({ id: `r${Date.now()}`, eventId, quantity, createdAt: new Date().toISOString() });
      const ticketEvent = state.events.find(item => item.id === eventId);
      addNotification(`Demo reservation saved for ${ticketEvent ? ticketEvent.title : 'an event'}. No ticket was issued.`, 'ticket-preview', eventId);
      if (!save()) return;
      go('ticket-preview', eventId);
      toast('Demo reservation saved; no payment was taken.');
    } else if (form.id === 'spot-form') {
      const image = await readImage(form.querySelector('#spot-image'));
      const id = `p${Date.now()}`;
      const name = String(data.get('name')).trim();
      const post = {
        id, kind: 'spot', audience: 'Anchor', author: state.profile.name, handle: '@you',
        time: 'Just now', category: String(data.get('category')).toUpperCase(),
        title: name.toUpperCase(), location: String(data.get('location')).trim(),
        tag: 'COMMUNITY SPOT', tags: ['#spot', `#${String(data.get('category')).toLowerCase().replace(/[^a-z0-9]+/g, '')}`],
        body: String(data.get('notes') || 'A community-submitted spot for review.').trim(),
        image: image || 'assets/home-feature.png', likes: 0, comments: 0, liked: false, saved: false, featured: false
      };
      state.feedPosts.unshift(post);
      state.commentsByPost[id] = [];
      addNotification(`${name} was added as a local spot preview.`, 'post', id);
      if (!save()) return;
      go('post', id);
      toast('Spot preview saved locally.');
    } else if (form.id === 'post-form') {
      const image = await readImage(form.querySelector('#post-image'));
      const id = `p${Date.now()}`;
      const post = {
        id, kind: 'post', audience: String(data.get('audience')), author: state.profile.name, handle: '@you',
        time: 'Just now', category: 'COMMUNITY', title: 'COMMUNITY UPDATE',
        location: state.profile.city, tag: 'POST', tags: ['#community'],
        body: String(data.get('body')).trim(), image: image || 'assets/home-feature.png',
        likes: 0, comments: 0, liked: false, saved: false, featured: false
      };
      state.feedPosts.unshift(post);
      state.commentsByPost[id] = [];
      addNotification('Your post was saved in this browser.', 'post', id);
      if (!save()) return;
      go('post', id);
      toast('Post preview saved locally.');
      }
  } catch (error) {
    toast(error.message);
  }
});

const sharedRoute = new URLSearchParams(window.location.hash.slice(1));
const routeFromHash = ['post', 'event', 'venue', 'artist', 'profile', 'circle', 'crews'].find(key => sharedRoute.has(key) || window.location.hash === `#${key}`);
if (routeFromHash && views[routeFromHash]) {
  page = routeFromHash;
  selectedId = sharedRoute.get(routeFromHash) || '';
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && postFlow && postFlow.albumMenuOpen) {
    postFlow.albumMenuOpen = false;
    render();
  }
  if (event.key === 'Escape' && (otherProfileCircleMenuOpen || crewMemberActionTarget || crewAddPeopleModalCrewId)) {
    otherProfileCircleMenuOpen = false;
    crewMemberActionTarget = null;
    crewAddPeopleModalCrewId = null;
    render();
  }
});

// Long-press (500ms) or right-click on any crew member row opens the Admin / Member action modal (WhatsApp Group Info pattern)
let crewHoldTimer = null;
function openCrewHoldFromRow(row) {
  if (!row || row.dataset.memberId === 'ansh-kapadia') return;
  crewMemberActionTarget = {
    crewId: row.dataset.crewId || selectedId,
    memberId: row.dataset.memberId || '',
    memberName: row.dataset.memberName || 'Crew Member',
    memberRole: row.dataset.memberRole || 'Crew',
    memberHandle: row.dataset.memberHandle || '',
    memberAvatar: row.dataset.memberAvatar || '',
    isSuperAdmin: row.dataset.isSuper === '1',
    isAdmin: row.dataset.isAdmin === '1',
    canManage: row.dataset.canManage === '1'
  };
  render();
}
app.addEventListener('pointerdown', event => {
  const row = event.target.closest('[data-crew-member-hold]');
  if (!row || event.target.closest('button[data-action]')) return;
  window.clearTimeout(crewHoldTimer);
  crewHoldTimer = window.setTimeout(() => openCrewHoldFromRow(row), 500);
});
['pointerup', 'pointerleave', 'pointercancel'].forEach(evt => {
  app.addEventListener(evt, () => { window.clearTimeout(crewHoldTimer); crewHoldTimer = null; });
});
app.addEventListener('contextmenu', event => {
  const row = event.target.closest('[data-crew-member-hold]');
  if (!row) return;
  event.preventDefault();
  openCrewHoldFromRow(row);
});

// Wire hardware/browser back button so phone back steps inside prototype instead of closing it
if (window.history && typeof window.history.replaceState === 'function') {
  try {
    window.history.replaceState({ truss: true, root: true, page, id: selectedId }, '', window.location.hash || '#home');
    window.history.pushState({ truss: true, page, id: selectedId }, '', window.location.hash || '#home');
  } catch (_) {}
}
window.addEventListener('popstate', () => {
  if (crewMemberActionTarget || crewSettingsModalCrewId || connectModalProfile || shareModalProfile || crewMoreMenuOpen) {
    crewMemberActionTarget = null;
    crewSettingsModalCrewId = null;
    connectModalProfile = null;
    shareModalProfile = null;
    crewMoreMenuOpen = false;
    try { window.history.pushState({ truss: true, page, id: selectedId }, '', `#${page}`); } catch (_) {}
    render();
    return;
  }
  if (historyStack.length > 0) {
    isPopStateNav = true;
    back();
    isPopStateNav = false;
    try { window.history.pushState({ truss: true, page, id: selectedId }, '', `#${page}`); } catch (_) {}
  } else if (page !== 'home') {
    isPopStateNav = true;
    go('home');
    isPopStateNav = false;
    try { window.history.pushState({ truss: true, page: 'home', id: '' }, '', '#home'); } catch (_) {}
  } else {
    try { window.history.pushState({ truss: true, page: 'home', id: '' }, '', '#home'); } catch (_) {}
  }
});

app.addEventListener('input', event => {
  if (event.target && event.target.id === 'crew-inline-search-input') {
    crewInlineSearchQuery = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const inp = document.getElementById('crew-inline-search-input');
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (_) {} }
  } else if (event.target && event.target.id === 'crew-add-people-search') {
    crewAddPeopleQuery = event.target.value;
    const pos = event.target.selectionStart;
    render();
    const inp = document.getElementById('crew-add-people-search');
    if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (_) {} }
  }
});

app.addEventListener('change', event => {
  if (event.target && event.target.id === 'ee-photo-input' && editEntryDraft) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    editEntryDraft.photos = Array.isArray(editEntryDraft.photos) ? editEntryDraft.photos : [];
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          editEntryDraft.photos.push(reader.result);
          render();
        }
      };
      reader.readAsDataURL(file);
    });
    return;
  }
  if (event.target && event.target.id === 'crew-photo-edit-input') {
    const file = event.target.files && event.target.files[0];
    const cId = event.target.dataset.crewId || selectedId;
    if (!file || !cId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const crew = getAllCrewsList().find(c => c.id === cId);
      if (crew && typeof reader.result === 'string') {
        crew.photo = reader.result;
        if (!save()) return;
        render();
        toast('Crew photo updated');
      }
    };
    reader.readAsDataURL(file);
  }
});

/* Swipe / drag down on More bottom sheet (.mm-handle / .more-menu-sheet) to close */
(() => {
  let dragSheet = null;
  let startY = 0;
  let currentDy = 0;

  const beginDrag = (sheet, clientY) => {
    dragSheet = sheet;
    startY = clientY;
    currentDy = 0;
    dragSheet.classList.add('is-dragging');
  };
  const moveDrag = (clientY) => {
    if (!dragSheet) return;
    currentDy = Math.max(0, clientY - startY);
    dragSheet.style.transform = `translateY(${currentDy}px)`;
  };
  const endDrag = () => {
    if (!dragSheet) return;
    const sheet = dragSheet;
    const dy = currentDy;
    dragSheet = null;
    currentDy = 0;
    sheet.classList.remove('is-dragging');
    if (dy > 60) {
      sheet.style.transform = 'translateY(100%)';
      window.setTimeout(() => {
        moreMenuPostId = null;
        crewMemberActionTarget = null;
        render();
      }, 160);
    } else {
      sheet.style.transform = '';
    }
  };

  app.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest('.mm-handle, .mm-head');
    if (!handle) return;
    const sheet = handle.closest('.more-menu-sheet');
    if (!sheet) return;
    beginDrag(sheet, e.clientY);
  });
  window.addEventListener('pointermove', (e) => { if (dragSheet) moveDrag(e.clientY); });
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
})();

updateAndroidClock();
window.setInterval(updateAndroidClock, 30000);
render();
if (storageLoadError) toast(storageLoadError);
