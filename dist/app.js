'use strict';

const app = document.getElementById('app');
const storageKey = 'truss-wireframes-v2';
const seed = {
  profile: { name: 'Siddharth Singh', role: 'Designer', city: 'Delhi', bio: 'Creating memorable nights, bringing good people and creative ideas together.', avatar: 'assets/profile.png', interests: ['Design', 'Live music', 'Community'], stats: { events: 12, followers: 248, following: 86 } },
  events: [
    { id: 'e1', title: 'seedhe maut show', category: 'Show', date: 'Tonight, 10 PM', venue: 'JNS Stadium, Delhi', venueId: 'v3', price: '$24', detail: 'Tier 2', image: 'assets/event-1.png', lineup: ['encore', 'calm', '+2 more'], spots: '180 spots left', saved: false },
    { id: 'e2', title: 'design workshop', category: 'Design', date: 'Saturday, 4 PM', venue: 'IIT Delhi · Innovation Park', venueId: 'v2', price: 'Free', detail: 'Limited entry', image: 'assets/event-2.png', lineup: ['Studio Truss', 'ansh'], spots: 'Limited entry', saved: false },
    { id: 'e3', title: 'Afterlight Live', category: 'Music', date: 'Friday, 8 PM', venue: 'The Black Box Annex, Mumbai', venueId: 'v1', price: '$18', detail: 'General admission', image: 'assets/event-1.png', lineup: ['Afterlight', 'Rhea'], spots: 'Tickets available', saved: false }
  ],
  feedPosts: [
    {
      id: 'fp1', kind: 'event', audience: 'Designer', author: 'ANSH', handle: '@ansh.intent', time: '18m ago',
      category: 'FIGCOM', title: 'DESIGNER JAMMING', location: 'Bengaluru, Karnataka · 0.8 mi away',
      tag: 'CONFERENCE', tags: ['#designer', '#figma', '#conference'],
      image: 'assets/post-design-studio.jpg',
      images: ['assets/post-design-studio.jpg', 'assets/home-photo-1.png', 'assets/post-gallery-night.jpg'],
      body: 'Had an opportunity to collaborate with the Bengaluru design community to organize FigCom as an event speaker and workshop lead. Over 90 product and visual designers joined for live system critiques, rapid prototyping sprints, and open portfolio reviews.',
      projectMeta: { timeline: 'Nov 2026 · 1-day sprint', team: 'ANSH + 6 workshop mentors', deliverables: 'Live talk, Figma kit & showcase' },
      likes: 142, comments: 28, liked: false, saved: false, featured: true, eventId: 'e1'
    },
    {
      id: 'fp2', kind: 'crew', audience: 'Manager', author: 'Rahul', handle: '@rahul.collective', time: '2h ago',
      category: 'HACKATHON', title: 'Need crew', location: 'IIT Delhi · Innovation Park Spot',
      tag: 'CREW CALL', tags: ['#hackathon', '#manager', '#crew'],
      image: 'assets/home-photo-1.png',
      images: ['assets/home-photo-1.png', 'assets/home-photo-2.png', 'assets/home-photo-3.png', 'assets/post-design-studio.jpg'],
      body: 'We are organizing a 36-hour creative hackathon at IIT Delhi Innovation Park bringing together product designers, stage managers, speakers, and visual storytellers. Looking for hands-on crew members to co-run stage ops, hospitality, and live documentation.',
      projectMeta: { timeline: 'Dec 2026 · Weekend build', team: 'Rahul Collective · 12 crew', deliverables: 'Stage ops, mentorship & showcase night' },
      likes: 89, comments: 12, liked: false, saved: false, circleId: 'c1'
    },
    {
      id: 'fp3', kind: 'event', audience: 'Musician', author: 'Keshav', handle: '@keshav.sound', time: '3h ago',
      category: 'LIVE SET', title: 'AFTERHOURS WAREHOUSE', location: 'The Black Box Annex, Mumbai',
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
      category: 'EXHIBITION', title: 'TERRACOTTA & LIGHT', location: 'Ballard Estate Loft, Mumbai',
      tag: 'CURATION', tags: ['#curator', '#exhibition', '#sculpture'],
      image: 'assets/post-gallery-night.jpg',
      images: ['assets/post-gallery-night.jpg', 'assets/home-photo-1.png', 'assets/venue-1.png'],
      body: 'Curated a three-night pop-up exhibition pairing tactile terracotta sculptures with frosted glass and warm tungsten light installations by nine independent makers from Mumbai and Pune.',
      projectMeta: { timeline: 'Open through Sunday', team: 'Tara Mehta · 9 featured artists', deliverables: 'Pop-up gallery & catalog zine' },
      likes: 218, comments: 24, liked: false, saved: false, featured: true
    },
    {
      id: 'fp6', kind: 'event', audience: 'Anchor', author: 'Aradhya', handle: '@aradhya.live', time: '6h ago',
      category: 'STAGE NIGHT', title: 'OPEN MIC & CONVERSATIONS', location: 'Indiranagar Courtyard, Bengaluru',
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
      category: 'PRODUCTION', title: 'MODULAR STAGE BUILD 04', location: 'Lower Parel Warehouse, Mumbai',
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
  messages: [
    { id: 'm1', name: 'Rahul Singh', preview: 'Are you coming to the show tonight?', time: '10m', unread: true, messages: ['Hey! Are you going to the show tonight?'] },
    { id: 'm2', name: 'Studio Truss', preview: 'Thanks for joining the workshop.', time: '2h', unread: false, messages: ['Thanks for joining the workshop. See you Saturday!'] }
  ],
  notifications: [
    { id: 'n1', text: 'Your profile is ready to share.', page: 'profile' },
    { id: 'n2', text: 'New events were added near Delhi.', page: 'events' }
  ],
  recentSearches: ['rahul singh', 'JNS Stadium', 'design'],
  commentsByPost: {
    fp1: [{ author: 'Mira Shah', text: 'This looks like a great night for the design community.', time: '12m ago' }],
    fp2: [{ author: 'Anika Rao', text: 'I can help with visual identity. What dates are you planning for?', time: '34m ago' }]
  },
  reservations: [],
  circleMembers: [],
  settings: { notifications: true, publicProfile: true, location: false },
  following: [],
  version: 4
};

const homeFields = [
  'All Spots',
  'Designer',
  'Manager',
  'Anchor',
  'Musician',
  'Photographer',
  'Producer',
  'Filmmaker',
  'Curator',
  'Sound Artist'
];

const extraFieldDirectory = [
  { name: 'Visual Artist', detail: 'Installations, murals, and exhibition design' },
  { name: 'Stage Tech', detail: 'Lighting plots, rigging, and AV engineering' },
  { name: 'Community Host', detail: 'Meetups, salons, and neighborhood pop-ups' },
  { name: 'Stylist', detail: 'Wardrobe direction for shoots and live sets' }
];

const crewPeople = [
  {
    name: 'Aarav Mehta', handle: '@aarav.mehta', role: 'Creative Director', city: 'Mumbai',
    verified: true, featuredDiscover: true, image: 'assets/avatar-aarav.jpg',
    bio: 'Leading brand systems, spatial visual identities, and interactive event art direction for independent cultural collectives.',
    interests: ['Brand systems', 'Spatial design', 'Creative direction'],
    update: 'Wrapping visual identity and signage specs for an upcoming winter design showcase in Mumbai.'
  },
  {
    name: 'Pooja Sundaram', handle: '@pooja.sundaram', role: 'Sound Designer', city: 'Bengaluru',
    verified: true, featuredDiscover: true, image: 'assets/avatar-pooja.jpg',
    bio: 'Crafting spatial soundscapes, live synth arrangements, and acoustic setups for galleries and intimate music rooms.',
    interests: ['Spatial audio', 'Modular synth', 'Live sound'],
    update: 'Testing a four-channel ambient rig for an upcoming exhibition night in Indiranagar.'
  },
  {
    name: 'Rohan Varma', handle: '@rohan.varma', role: 'Stage Producer', city: 'New Delhi',
    verified: true, featuredDiscover: true, image: 'assets/avatar-rohan.jpg',
    bio: 'Producing modular live stages, lighting plots, and end-to-end festival crew operations across North India.',
    interests: ['Stage builds', 'Lighting design', 'Live production'],
    update: 'Assembling lighting and rigging crew for two warehouse showcases in New Delhi next month.'
  },
  {
    name: 'Elena Rostova', handle: '@elena.rostova', role: 'Exhibition Curator', city: 'Goa',
    verified: true, featuredDiscover: true, image: 'assets/avatar-elena.jpg',
    bio: 'Curating contemporary pop-up exhibitions, tactile sculpture installations, and coastal artist residencies.',
    interests: ['Curation', 'Contemporary art', 'Residencies'],
    update: 'Open call for sculptural and light-based works for our winter courtyard salon in Goa.'
  },
  { name: 'Sid', handle: '@sid.truss', role: 'Visual Designer', city: 'Delhi', verified: true, featuredDiscover: true, image: 'assets/profile.png' },
  { name: 'Mohit' },
  { name: 'Aradhya', verified: true },
  { name: 'Rudra' },
  { name: 'Manvendra' },
  { name: 'Monty', online: true },
  { name: 'Ginni' },
  { name: 'Yash', verified: true },
  { name: 'Mi' },
  { name: 'Kabir', verified: true },
  { name: 'Uma' },
  { name: 'Aditya', verified: true },
  { name: 'Maya Sen', verified: true },
  { name: 'David Zhang' },
  { name: 'Tara Mehta' },
  { name: 'Leo Vance' },
  { name: 'Ananya Roy', verified: true },
  { name: 'Marcus Bell' },
  { name: 'Sofia', verified: true },
  { name: 'Vikram Patel' },
  { name: 'Varisha', verified: true }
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
  const isV4 = saved && saved.version === 4;
  state = saved && (saved.version >= 2 && saved.version <= 4) ? saved : structuredClone(seed);
  state.profile = { ...seed.profile, ...(state.profile || {}) };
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
      return isV4
        ? { ...structuredClone(seedPost), ...existing, handle: String(existing.handle || seedPost.handle).trim().toLowerCase() }
        : { ...structuredClone(seedPost), liked: Boolean(existing.liked), saved: Boolean(existing.saved), likes: existing.likes ?? seedPost.likes, comments: existing.comments ?? seedPost.comments };
    })
  ];
  state.feedPosts.forEach(post => {
    if (post.handle) post.handle = String(post.handle).trim().toLowerCase();
  });
  state.notifications = Array.isArray(state.notifications) ? state.notifications.map((item, index) => typeof item === 'string' ? { id: `migrated-${index}`, text: item, page: 'notifications' } : item) : [];
  state.recentSearches = Array.isArray(state.recentSearches) ? state.recentSearches : structuredClone(seed.recentSearches);
  state.commentsByPost = { ...seed.commentsByPost, ...(state.commentsByPost || {}) };
  state.reservations = Array.isArray(state.reservations) ? state.reservations : [];
  state.circleMembers = Array.isArray(state.circleMembers) ? state.circleMembers : [];
  state.settings = { ...seed.settings, ...(state.settings || {}) };
  state.following = Array.isArray(state.following) ? state.following : [];
  state.version = 4;
} catch (error) {
  state = structuredClone(seed);
  storageLoadError = error.name === 'SecurityError' ? 'Browser storage is unavailable; changes will not persist.' : 'Saved demo data could not be read; starting with fresh data.';
}

let page = 'home';
let historyStack = [];
let query = '';
let activeFilter = 'All';
let homeFilter = 'All Spots';
let searchCategory = 'All';
let searchType = 'All';
let searchCity = 'All locations';
let searchSort = 'Relevance';
let showFilterSheet = false;
let searchExpanded = false;
let activeSuggestionIndex = -1;
let createAudience = 'Designer';
let profileTab = 'activity';
let savedTab = 'events';
let circleTab = 'overview';
let crewCategory = 'All';
let crewSearch = '';
let crewVerifiedOnly = false;
let crewProfileTab = 'activity';
let selectedId = '';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const normalizeHandle = value => String(value || '').trim().toLowerCase();
const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toUpperCase();
const crewPersonId = person => person.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const profileAvatar = () => esc(state.profile.avatar || 'assets/profile.png');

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

function go(nextPage, id) {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  if (nextPage === 'events') { activeFilter = 'All'; }
  if (nextPage === 'search') { query = ''; searchCategory = 'All'; searchType = 'All'; searchCity = 'All locations'; searchSort = 'Relevance'; }
  if (nextPage === 'circle') circleTab = 'overview';
  if (nextPage === 'crews') { crewCategory = 'All'; crewSearch = ''; crewVerifiedOnly = false; }
  if (nextPage === 'crew-person') crewProfileTab = 'activity';
  historyStack.push(page);
  page = nextPage;
  selectedId = id || '';
  render();
  window.scrollTo(0, 0);
}

function back() {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  page = historyStack.pop() || 'home';
  render();
  window.scrollTo(0, 0);
}

const homeSliderHeader = () => `
  <header class="home-slider-header" aria-label="Browse creative fields">
    <div class="home-filters" role="tablist" aria-label="Creative fields">
      ${homeFields.map(filter => `<button class="home-filter ${homeFilter === filter ? 'active' : ''}" data-home-filter="${esc(filter)}" role="tab" aria-selected="${homeFilter === filter}">${esc(filter)}</button>`).join('')}
      <button class="home-filter home-filter-more" data-page="fields" aria-label="See more creative fields">See More →</button>
    </div>
  </header>`;

const header = () => page === 'home' ? homeSliderHeader() : `
  <header class="header header-no-logo">
    <div class="header-actions">
      <button class="icon-btn notification-btn" data-page="notifications" aria-label="Notifications"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>${state.notifications.length && state.settings.notifications ? '<span class="bubble"></span>' : ''}</button>
      <button class="avatar-button" data-page="profile" aria-label="Open profile"><img src="${profileAvatar()}" alt=""></button>
    </div>
  </header>`;

const navIcons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3.5 10 8.5-6.5 8.5 6.5M5.5 9.5V20h13V9.5M9.5 20v-6h5v6"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="m15.7 8.3-2.4 5-5 2.4 2.4-5z"/></svg>',
  create: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  crews: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1zM16 4.8a3.5 3.5 0 0 1 0 6.4M17 14a5.5 5.5 0 0 1 4.5 5.4v.6h-3"/></svg>',
  profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1z"/></svg>'
};
const navItems = [
  ['home', navIcons.home, 'Home'],
  ['search', navIcons.search, 'Search'],
  ['create', navIcons.create, 'Create'],
  ['crews', navIcons.crews, 'Crew'],
  ['profile', navIcons.profile, 'Profile']
];

function nav() {
  return `<nav class="navbar" aria-label="Main navigation">${navItems.map(([id, icon, label]) => {
    const active = page === id || (id === 'crews' && page === 'circle');
    return `
    <button class="navitem ${active ? 'active ' : ''}${id === 'create' ? 'create' : ''}" data-nav="${id}" aria-label="${label}"${active ? ' aria-current="page"' : ''}>
      <span class="symbol">${icon}</span><small>${label}</small>
    </button>`;
  }).join('')}</nav>`;
}

const shell = content => `${header()}<main class="view">${content}</main>${nav()}`;
const sectionHeading = (title, subtitle = '', actionLabel = '', action = '') => `
  <div class="section-heading">
    <div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div>
    ${actionLabel ? `<button class="text-action" data-page="${action}">${actionLabel} <span>→</span></button>` : ''}
  </div>`;
const backButton = label => `<button class="back" data-action="back">‹ <span>${label}</span></button>`;

const suggestionIcons = {
  recent: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  event: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/></svg>',
  venue: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"/><circle cx="12" cy="10.5" r="2.2"/></svg>',
  artist: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/></svg>',
  crew: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9.5" cy="8.5" r="3"/><path d="M3.5 19.5a6 6 0 0 1 12 0M16 5.5a2.8 2.8 0 0 1 0 5.4M17 13.8a4.8 4.8 0 0 1 3.5 4.7"/></svg>',
  post: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5 14 9l4.8.5-3.6 3.2 1.1 4.8L12 15l-4.3 2.5 1.1-4.8-3.6-3.2L10 9z"/></svg>',
  trending: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16 5.5-5.5 4 4L20 8M15 8h5v5"/></svg>'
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
  const filterPill = searchCity !== 'All locations'
    ? `<div class="suggestion-filter-bar"><span>Filtering in <strong>${esc(searchCity)}</strong></span><button type="button" data-action="filters">Change</button></div>`
    : '';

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
  const hasActiveFilters = searchCity !== 'All locations' || searchSort !== 'Relevance';
  return `<div class="search-backdrop${searchExpanded ? ' active' : ''}" data-action="close-search" aria-hidden="${!searchExpanded}"></div>
  <div class="search-controls${searchExpanded ? ' is-focused' : ''}">
    <div class="search-bar-shell">
      <form id="search-form" class="search-row" autocomplete="off">
        <div class="search-box" data-action="focus-search">
          <button class="search-back-btn" type="button" data-action="close-search" aria-label="Close search suggestions" tabindex="${searchExpanded ? '0' : '-1'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>
          <span class="search-leading-icon" aria-hidden="true">⌕</span>
          <input id="search" type="search" value="${esc(query)}" placeholder="Search spots, artists, venues" aria-label="Search spots, artists, venues" aria-autocomplete="list" aria-controls="search-suggestions" aria-expanded="${searchExpanded}">
          <button class="search-clear" type="button" data-action="clear-search" aria-label="Clear search"${query ? '' : ' hidden'}>×</button>
        </div>
        <button class="filter-button${hasActiveFilters ? ' has-filter' : ''}" type="button" data-action="filters" aria-label="Filter results">☷<i></i></button>
        <button class="search-submit" type="submit" aria-label="Search" tabindex="${searchExpanded ? '-1' : '0'}">→</button>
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
      <button class="image-bookmark ${event.saved ? 'saved' : ''}" data-action="save-event" data-id="${esc(event.id)}" aria-label="${event.saved ? 'Remove bookmark' : 'Bookmark event'}">${event.saved ? '★' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/></svg>'}</button>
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

function artistRow(artist) {
  const followed = state.following.includes(artist.id);
  return `<article class="artist-row">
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
  const resultHeading = `<div class="search-results-heading"><div><small>${term ? `RESULTS FOR “${esc(query.trim())}”` : 'BROWSE BY CATEGORY'}</small><h2>${resultCount} ${resultCount === 1 ? 'result' : 'results'}</h2></div><button class="sort-button" data-action="filters">Filter & sort <span>☷</span></button></div>`;

  if (isLanding) {
    const landingArtists = state.artists.filter(artist => matchesLocation(artist.city));
    const recents = state.recentSearches.map(item => `<button class="recent-chip" data-action="use-recent" data-value="${esc(item)}">⌕ ${esc(item)} <span>×</span></button>`).join('');
    return `<section class="recent-searches"><div class="subsection-heading"><h2>Recent Searches</h2><button data-action="clear-recent-searches">Clear all</button></div><div class="recent-chip-list">${recents || '<p class="muted-copy">Your recent searches will appear here.</p>'}</div></section>
      ${sectionHeading('Featured Artists', 'Creators shaping sound, visuals, and nights', 'View all', 'artists')}
      <div class="artist-list">${landingArtists.length ? landingArtists.slice(0, 3).map(artistRow).join('') : '<div class="empty">No creators match this location.</div>'}</div>
      <button class="crew-discovery-link" data-page="crews"><span class="crew-discovery-icon">♟</span><span><strong>Find your crew</strong><small>Explore community circles and open roles.</small></span><b>→</b></button>
      <button class="hidden-spot" data-action="hidden-spot"><span class="spot-icon">◎</span><span><strong>Found a hidden spot?</strong><small>Create a local spot preview.</small></span><b>+</b></button>`;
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

function feedPost(post) {
  const following = state.following.includes(post.author.toLowerCase());
  const galleryImages = Array.isArray(post.images) && post.images.length >= 2
    ? post.images.slice(0, 4)
    : [post.image || 'assets/home-feature.png'];
  const coverImage = post.image || galleryImages[0] || 'assets/home-feature.png';
  const gallery = post.kind === 'crew'
    ? `<div class="feed-gallery">${galleryImages.map((src, index) => `
    <div class="feed-gallery-cell"><img src="${esc(src)}" alt="${esc(post.title || 'Crew')} photo ${index + 1}">${index === 3 ? '<span>+4 Photos</span>' : ''}</div>`).join('')}</div>`
    : `<div class="feed-cover">
      <img class="feed-cover-photo" src="${esc(coverImage)}" alt="${esc(post.title || 'Community post image')}">
      ${post.category ? `<span class="feed-category">${esc(post.category)}</span>` : ''}<button class="feed-star ${post.featured !== false ? 'active' : ''}" data-action="feed-feature" data-id="${esc(post.id)}" aria-label="Featured spot" aria-pressed="${post.featured !== false}">★</button>
      <div class="feed-cover-caption"><strong>${esc(post.title)}</strong><small>⌖ ${esc(post.location)}</small></div>${post.tag ? `<span class="feed-tag">${esc(post.tag)}</span>` : ''}
    </div>`;
  return `<article class="feed-post" data-open="post" data-id="${esc(post.id)}" tabindex="0" role="article" aria-label="Post by ${esc(post.author)}">
    <div class="feed-author">
      <span class="feed-avatar ${post.id === 'fp1' ? 'has-image' : ''}" aria-hidden="true">${post.id === 'fp1' ? `<img src="${esc(state.profile.avatar || 'assets/profile.png')}" alt="">` : esc(initials(post.author))}</span>
      <div class="feed-author-copy"><strong>${esc(post.author)} <i>✿</i></strong><small>${esc(normalizeHandle(post.handle))} · ${esc(post.time)}</small></div>
      ${post.kind === 'crew' ? `<button class="feed-follow ${following ? 'following' : ''}" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>` : '<button class="feed-more" data-action="feed-more" data-id="' + esc(post.id) + '" aria-label="More options">···</button>'}
    </div>
    ${post.kind === 'crew' ? `<button class="crew-heading" data-page="${post.circleId ? 'circle' : 'post'}" data-id="${esc(post.circleId || post.id)}"><span class="crew-icon">♟</span><span class="crew-heading-copy"><strong>${esc(post.title)}</strong><small>${esc(post.location)}</small></span><span class="chevron">›</span></button>` : ''}
    ${gallery}
    <div class="feed-actions">
      <button data-action="feed-like" data-id="${esc(post.id)}" aria-label="Like post">${post.liked ? '♥' : '♡'} <span>${post.likes}</span></button>
      <button data-action="feed-comments" data-id="${esc(post.id)}" aria-label="View comments">▱ <span>${post.comments}</span></button>
      <button data-action="feed-share" data-id="${esc(post.id)}" aria-label="Share project">♧</button>
      <button class="feed-save-icon ${post.saved ? 'saved' : ''}" data-action="feed-save" data-id="${esc(post.id)}" aria-label="${post.saved ? 'Remove saved project' : 'Save project'}" aria-pressed="${Boolean(post.saved)}">${post.saved ? '★' : '☆'}</button>
      <button class="entry-button read-button" data-action="feed-read" data-id="${esc(post.id)}">Read →</button>
    </div>
  </article>`;
}

function discoverPeopleSection() {
  const people = crewPeople.filter(person => person.featuredDiscover);
  const pinSvg = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M6 13s4.5-3.8 4.5-7.4a4.5 4.5 0 1 0-9 0C1.5 9.2 6 13 6 13z"/><circle cx="6" cy="5.6" r="1.6"/></svg>';
  const checkSvg = '<svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1.5 5.2 4.5 8.2 10.5 2"/></svg>';
  return `<section class="discover-people-section" aria-labelledby="discover-people-heading">
    <div class="discover-people-header">
      <div class="discover-people-title">
        <h2 id="discover-people-heading">People to discover</h2>
        <span class="discover-dot" aria-hidden="true"></span>
      </div>
      <button class="discover-see-all" type="button" data-page="crews">See all</button>
    </div>
    <div class="discover-people-carousel" role="list" aria-label="Suggested professionals">
      ${people.map(person => {
        const id = crewPersonId(person);
        const following = state.following.includes(`crew-${id}`);
        return `<article class="discover-person-card" role="listitem">
          <button class="discover-person-link" type="button" data-page="crew-person" data-id="${esc(id)}" aria-label="View ${esc(person.name)}'s profile">
            <span class="discover-avatar-wrap">
              ${person.image ? `<img src="${esc(person.image)}" alt="${esc(person.name)}">` : `<span class="discover-avatar-fallback">${esc(initials(person.name))}</span>`}
              ${person.verified ? `<span class="discover-verified" aria-label="Verified">${checkSvg}</span>` : ''}
            </span>
            <h3>${esc(person.name)}</h3>
            <p>${esc(person.role || 'Creator')}</p>
            <span class="discover-location-pill">${pinSvg}<span>${esc(person.city || 'India')}</span></span>
          </button>
          <button class="discover-follow-btn ${following ? 'following' : ''}" type="button" data-action="follow-crew-person" data-id="${esc(id)}" aria-pressed="${following}">${following ? 'Following' : 'Follow'}</button>
        </article>`;
      }).join('')}
    </div>
  </section>`;
}

function home() {
  const posts = state.feedPosts.filter(post => homeFilter === 'All Spots' || post.audience === homeFilter);
  const feedContent = posts.length
    ? `${feedPost(posts[0])}${discoverPeopleSection()}${posts.slice(1).map(feedPost).join('')}`
    : `<div class="empty">No ${esc(homeFilter.toLowerCase())} spots yet.<br><button class="inline-action" data-action="${homeFilter === 'Anchor' ? 'create-spot' : 'create-post'}" data-audience="${esc(homeFilter)}">Add the first one</button></div>${discoverPeopleSection()}`;
  return `<div class="home-feed">${feedContent}</div>
    <button class="home-cta" data-action="create-spot"><span><strong>Found an undiscovered nook?</strong><small>Add the details to create a local preview.</small></span><b>+ Drop Spot</b></button>`;
}

function fieldsPage() {
  const primaryFields = homeFields.filter(item => item !== 'All Spots').map(name => ({
    name,
    count: state.feedPosts.filter(post => post.audience === name).length,
    detail: {
      Designer: 'Product, visual, typography & spatial design',
      Manager: 'Event ops, hackathons, and community logistics',
      Anchor: 'Stage hosts, moderators, and live speakers',
      Musician: 'Live performers, bands, and indie sets',
      Photographer: 'Editorial portraits, photowalks, and event stills',
      Producer: 'Stage builds, show direction, and creative production',
      Filmmaker: 'Short films, reels, and documentary crews',
      Curator: 'Pop-up galleries, exhibitions, and lineups',
      'Sound Artist': 'Modular synths, spatial sound, and audio design'
    }[name] || 'Creative projects and community spots'
  }));
  const extraFields = extraFieldDirectory.map(item => ({
    ...item,
    count: state.feedPosts.filter(post => post.audience === item.name).length
  }));
  return `${backButton('Home')}
    <div class="page-heading"><h1>Explore Fields</h1><p>Choose a creative discipline to filter the feed or discover collaborators.</p></div>
    <button class="fields-all-card ${homeFilter === 'All Spots' ? 'active' : ''}" data-action="select-field" data-value="All Spots">
      <div><strong>All Spots</strong><small>View every project across all creative fields</small></div>
      <span>${state.feedPosts.length} projects →</span>
    </button>
    <div class="fields-section-label">Active fields</div>
    <div class="fields-grid">${primaryFields.map(field => `
      <button class="field-card ${homeFilter === field.name ? 'active' : ''}" data-action="select-field" data-value="${esc(field.name)}">
        <div class="field-card-top"><strong>${esc(field.name)}</strong><span>${field.count} ${field.count === 1 ? 'post' : 'posts'}</span></div>
        <small>${esc(field.detail)}</small>
      </button>`).join('')}
    </div>
    <div class="fields-section-label">More disciplines</div>
    <div class="fields-grid">${extraFields.map(field => `
      <button class="field-card ${homeFilter === field.name ? 'active' : ''}" data-action="select-field" data-value="${esc(field.name)}">
        <div class="field-card-top"><strong>${esc(field.name)}</strong><span>${field.count ? `${field.count} posts` : 'Explore'}</span></div>
        <small>${esc(field.detail)}</small>
      </button>`).join('')}
    </div>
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
  const followed = state.following.includes(artist.id);
  return `${backButton('Artist')}<div class="artist-profile"><span class="artist-detail-avatar">${esc(initials(artist.name))}</span><span class="verified">COMMUNITY PROFILE</span><h1>${esc(artist.name)}</h1><p>${esc(artist.role)} · ${esc(artist.city || 'Delhi')}</p><div class="artist-profile-stats"><span><b>${esc(artist.followers)}</b> followers</span><span><b>${esc(artist.shows)}</b> activity</span><span><b>—</b> rating</span></div><div class="notice">Sample creator profile; stats and availability are not live.</div><button class="primary-button" data-action="follow" data-id="${esc(artist.id)}">${followed ? 'Following' : 'Follow artist'}</button><button class="secondary-button wide" data-action="message-artist" data-id="${esc(artist.id)}">Message</button></div>
    ${sectionHeading('Upcoming shows', 'Catch them live')}<div class="event-list">${state.events.slice(0, 2).map(event => eventCard(event, true)).join('')}</div>`;
}

function messagesPage() {
  return `${backButton('Messages')}<div class="page-heading"><h1>Messages</h1><p>Your conversations with the community.</p></div>
    <label class="search-box message-search"><span>⌕</span><input id="message-search" type="search" placeholder="Search messages" aria-label="Search messages"></label>
    <div class="conversation-list">${state.messages.map(message => `<button class="conversation-row" data-page="conversation" data-id="${esc(message.id)}"><span class="list-avatar" aria-hidden="true">${esc(initials(message.name))}</span><span class="conversation-copy"><strong>${esc(message.name)}</strong><small>${esc(message.preview)}</small></span><span class="conversation-time">${esc(message.time)}${message.unread ? '<i></i>' : ''}</span></button>`).join('')}</div>
    <div class="empty" id="message-empty" hidden>No conversations match that search.</div>
    <div class="notice">Demo inbox: messages are saved only in this browser and are not delivered to other people.</div>`;
}

function conversationPage() {
  const conversation = state.messages.find(item => item.id === selectedId) || state.messages[0];
  const previousPage = historyStack[historyStack.length - 1];
  const backLabel = previousPage === 'crew-person' ? 'Profile' : previousPage === 'circle' ? 'Crew' : previousPage === 'artist' ? 'Artist' : 'Messages';
  return `${backButton(backLabel)}<div class="conversation-header"><span class="list-avatar" aria-hidden="true">${esc(initials(conversation.name))}</span><div><strong>${esc(conversation.name)}</strong><small>Local demo conversation</small></div></div>
    <div class="chat-thread">${conversation.messages.map((message, index) => `<p class="chat-bubble ${index % 2 ? 'mine' : ''}">${esc(message)}</p>`).join('')}</div>
    <div class="notice">Messages are saved locally and are not sent to another person.</div>
    <form id="message-form" class="message-form"><input name="message" maxlength="300" required placeholder="Write a message..." aria-label="Write a message"><button type="submit" aria-label="Send message">➤</button></form>`;
}

function profilePage() {
  const saved = state.events.filter(event => event.saved);
  const savedPosts = state.feedPosts.filter(post => post.saved);
  const myPosts = state.feedPosts.filter(post => post.author.toLowerCase() === state.profile.name.toLowerCase());
  const stats = state.profile.stats || seed.profile.stats;
  const profileInterests = Array.isArray(state.profile.interests) ? state.profile.interests : seed.profile.interests;
  const savedContent = savedTab === 'events'
    ? (saved.length ? `<div class="event-list">${saved.map(event => eventCard(event, true)).join('')}</div>` : '<div class="empty">Your saved events will appear here. Browse events and tap the bookmark to keep one.</div>')
    : (savedPosts.length ? savedPosts.map(post => `<button class="saved-post-row" data-page="post" data-id="${esc(post.id)}"><strong>${esc(post.title || 'Crew post')}</strong><span>${esc(post.author)} · Saved spot</span><b>›</b></button>`).join('') : '<div class="empty">Your saved spots will appear here. Save a place or crew post from Home.</div>');
  let profileContent;
  if (profileTab === 'saved') {
    profileContent = `<div class="profile-section-tabs" role="group" aria-label="Saved collections"><button class="${savedTab === 'events' ? 'active' : ''}" data-saved-tab="events">Events (${saved.length})</button><button class="${savedTab === 'spots' ? 'active' : ''}" data-saved-tab="spots">Spots (${savedPosts.length})</button></div>${savedContent}`;
  } else if (profileTab === 'about') {
    profileContent = `<section class="profile-about-card"><h2>About</h2><p>${esc(state.profile.bio || 'Add a short introduction so people know what you are about.')}</p><div class="profile-detail-row"><span>Role</span><strong>${esc(state.profile.role || 'Add your role')}</strong></div><div class="profile-detail-row"><span>Based in</span><strong>${esc(state.profile.city || 'Add your city')}</strong></div><div class="profile-interest-block"><strong>Interests</strong><div class="profile-interest-list">${profileInterests.length ? profileInterests.map(item => `<span>${esc(item)}</span>`).join('') : '<small>Add interests in Edit profile.</small>'}</div></div></section>`;
  } else {
    profileContent = myPosts.length
      ? `<div class="home-feed profile-activity">${myPosts.map(feedPost).join('')}</div>`
      : `<div class="profile-empty-state"><span class="profile-empty-icon">✦</span><h2>Your story starts here</h2><p>Share an update or find a crew to start building your community.</p><div><button class="primary-button" data-page="create-post">Share an update</button><button class="secondary-button" data-page="crews">Find a crew</button></div></div>`;
  }
  return `${backButton('Profile')}
    <section class="profile-card">
      <div class="profile-cover"><span>TRUSS COMMUNITY</span><i></i><b></b></div>
      <div class="profile-identity"><img src="${profileAvatar()}" alt="Profile photo"><div><span class="badge">${esc(state.profile.role.toUpperCase())}</span><h1>${esc(state.profile.name)}</h1><p>${esc(state.profile.role)} · ${esc(state.profile.city)}</p></div></div>
      <p class="profile-bio">${esc(state.profile.bio)}</p>
      <div class="profile-actions"><button class="primary-button" data-page="edit-profile">Edit profile</button><button class="secondary-button" data-action="share">Share profile</button><button class="profile-settings-button" data-page="settings" aria-label="Profile settings">⚙</button></div>
    </section>
    <div class="stats"><div><b>${esc(stats.events)}</b><span>Events</span></div><div><b>${esc(stats.followers)}</b><span>Followers</span></div><div><b>${esc(stats.following)}</b><span>Following</span></div></div>
    <div class="profile-tabs" role="tablist" aria-label="Profile sections">
      <button class="${profileTab === 'activity' ? 'active' : ''}" data-profile-tab="activity" role="tab" aria-selected="${profileTab === 'activity'}">Activity</button>
      <button class="${profileTab === 'saved' ? 'active' : ''}" data-profile-tab="saved" role="tab" aria-selected="${profileTab === 'saved'}">Saved</button>
      <button class="${profileTab === 'about' ? 'active' : ''}" data-profile-tab="about" role="tab" aria-selected="${profileTab === 'about'}">About</button>
    </div>
    ${profileContent}
    <div class="notice">Demo profile: statistics and changes are stored locally and are not connected to a live account.</div>`;
}

function editProfilePage() {
  return `${backButton('Profile')}<div class="page-heading"><h1>Edit profile</h1><p>Keep your details up to date.</p></div><form id="profile-form">
    <div class="field"><label for="name">Name</label><input id="name" name="name" value="${esc(state.profile.name)}" required></div>
    <div class="field"><label for="role">Role</label><input id="role" name="role" value="${esc(state.profile.role)}" required></div>
    <div class="field"><label for="city">City</label><input id="city" name="city" value="${esc(state.profile.city)}" required></div>
    <div class="field"><label for="bio">Bio</label><textarea id="bio" name="bio" maxlength="180" rows="3">${esc(state.profile.bio)}</textarea><small>Up to 180 characters.</small></div>
    <div class="field"><label for="interests">Interests</label><input id="interests" name="interests" value="${esc((state.profile.interests || []).join(', '))}" maxlength="160" placeholder="Design, live music, community"><small>Separate interests with commas.</small></div>
    <div class="field"><label for="avatar">Profile photo</label><input id="avatar" name="avatar" type="file" accept="image/*"><small>Optional image, up to 1.5 MB.</small></div>
    <button class="primary-button wide" type="submit">Save changes</button></form>`;
}

function createHubPage() {
  return `${backButton('Create')}<div class="page-heading"><h1>What would you like to share?</h1><p>Choose a flow. Your changes stay in this browser.</p></div>
    <div class="create-options">
      <button data-page="create-post"><span>✎</span><strong>Share a post</strong><small>Start a conversation with your community.</small><b>›</b></button>
      <button data-page="create-event"><span>◉</span><strong>Create an event</strong><small>List a night, meetup, or workshop.</small><b>›</b></button>
      <button data-page="create-spot"><span>⌖</span><strong>Drop a spot</strong><small>Create a local place preview.</small><b>›</b></button>
    </div>
    <div class="notice">Demo mode: posts and listings are stored locally. No public account or real ticket sale is created.</div>`;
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
  const audiences = homeFields.filter(item => item !== 'All Spots');
  return `${backButton('Create')}<div class="page-heading"><h1>Share a post</h1><p>Start a conversation with your community.</p></div>
    <form id="post-form"><div class="field"><label for="post-text">What’s happening?</label><textarea id="post-text" name="body" rows="5" required maxlength="500" placeholder="Share an update, ask for help, or invite people along."></textarea></div>
    <div class="field"><label for="post-audience">Field</label><select id="post-audience" name="audience">${audiences.map(item => `<option ${createAudience === item ? 'selected' : ''}>${esc(item)}</option>`).join('')}</select></div>
    <div class="field"><label for="post-image">Photo (optional)</label><input id="post-image" name="image" type="file" accept="image/*"><small>Image limit: 1.5 MB.</small></div>
    <div class="notice">Local demo post. It will appear in this browser only.</div><button class="primary-button wide" type="submit">Publish preview</button></form>`;
}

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
  return `${backButton('Project')}
    <article class="project-page">
      <div class="project-hero-wrap">
        <img class="project-hero-image" src="${esc(heroImage)}" alt="${esc(post.title || 'Project image')}">
        ${post.category ? `<span class="project-category-pill">${esc(post.category)}</span>` : ''}
        ${post.tag ? `<span class="project-tag-pill">${esc(post.tag)}</span>` : ''}
      </div>
      <div class="project-header">
        <div class="feed-author project-author-bar">
          <span class="feed-avatar ${post.id === 'fp1' ? 'has-image' : ''}" aria-hidden="true">${post.id === 'fp1' ? `<img src="${esc(state.profile.avatar || 'assets/profile.png')}" alt="">` : esc(initials(post.author))}</span>
          <div class="feed-author-copy"><strong>${esc(post.author)} <i>✿</i></strong><small>${esc(normalizeHandle(post.handle))} · ${esc(post.time)}</small></div>
          <button class="feed-follow ${following ? 'following' : ''}" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>
        </div>
        <h1 class="project-title">${esc(post.title || 'Community Project')}</h1>
        <p class="location-line"><span>⌖</span> ${esc(post.location)}</p>
      </div>
      <section class="project-story">
        <h2>About this project</h2>
        <p>${esc(post.body)}</p>
        ${post.tags && post.tags.length ? `<div class="project-tags">${post.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}</div>` : ''}
      </section>
      <div class="detail-panel project-meta-panel">
        <div class="detail-row"><span>Field</span><b>${esc(post.audience || 'Community')}</b></div>
        <div class="detail-row"><span>Location</span><b>${esc(post.location)}</b></div>
        ${meta.timeline ? `<div class="detail-row"><span>Timeline</span><b>${esc(meta.timeline)}</b></div>` : ''}
        ${meta.team ? `<div class="detail-row"><span>Team</span><b>${esc(meta.team)}</b></div>` : ''}
        ${meta.deliverables ? `<div class="detail-row"><span>Deliverables</span><b>${esc(meta.deliverables)}</b></div>` : ''}
      </div>
      ${extraImages.length ? `<section class="project-gallery-section"><h2>Project gallery</h2><div class="project-gallery-grid">${extraImages.map((src, index) => `<div class="project-gallery-tile"><img src="${esc(src)}" alt="${esc(post.title || 'Project')} gallery photo ${index + 1}"></div>`).join('')}</div></section>` : ''}
      <div class="project-action-bar">
        <button class="secondary-button" data-action="feed-like" data-id="${esc(post.id)}">${post.liked ? '♥ Liked' : '♡ Like'} (${post.likes})</button>
        <button class="secondary-button" data-action="feed-save" data-id="${esc(post.id)}">${post.saved ? '★ Saved' : '☆ Save'}</button>
        <button class="secondary-button" data-action="feed-share" data-id="${esc(post.id)}">Share</button>
      </div>
      ${post.circleId ? `<button class="primary-button wide project-link-btn" data-page="circle" data-id="${esc(post.circleId)}">Open Crew Circle →</button>` : ''}
      ${post.eventId ? `<button class="primary-button wide project-link-btn" data-page="event" data-id="${esc(post.eventId)}">View Linked Event →</button>` : ''}
    </article>
    <section class="post-comments"><div class="section-heading"><div><h2>Comments</h2><p>${post.comments} total · sample comments shown below</p></div></div>
    ${comments.length ? comments.map(comment => `<article class="comment-row"><span class="list-avatar">${esc(initials(comment.author))}</span><div><strong>${esc(comment.author)}</strong><small>${esc(comment.time)}</small><p>${esc(comment.text)}</p></div></article>`).join('') : '<div class="empty">No comments yet. Start the conversation.</div>'}
    <form id="comment-form" class="comment-form"><input type="hidden" name="postId" value="${esc(post.id)}"><label for="comment-text">Add a comment</label><textarea id="comment-text" name="text" rows="3" maxlength="300" required placeholder="Write something helpful..."></textarea><button class="primary-button" type="submit">Post comment</button></form>
    <div class="notice">Comments in this prototype are visible only in this browser.</div></section>`;
}

function circlePage() {
  const post = state.feedPosts.find(item => item.circleId === selectedId) || state.feedPosts.find(item => item.kind === 'crew');
  if (!post) return '<div class="empty">This crew is no longer available.</div>';
  const circleId = post.circleId || 'c1';
  const joined = state.circleMembers.includes(circleId);
  const roles = [
    { title: 'Designer', detail: 'Help shape the visual identity and event experience.' },
    { title: 'Speaker', detail: 'Share your knowledge with the creative community.' }
  ];
  const members = [
    { name: 'Rahul', role: 'Organizer', initials: 'R' },
    { name: 'Anika Rao', role: 'Designer', initials: 'AR' }
  ];
  const gallery = (post.images || []).slice(0, 3);
  let circleContent;
  if (circleTab === 'roles') {
    circleContent = `<section class="circle-panel"><div class="circle-section-heading"><div><h2>Open roles</h2><p>Choose how you would like to contribute.</p></div><span>${roles.length} open</span></div>${roles.map(role => `<article class="role-card"><div class="role-card-icon">✦</div><div><strong>${esc(role.title)}</strong><small>${esc(role.detail)}</small></div><span>Open · sample role</span></article>`).join('')}<div class="notice">Role listings are sample content. Join requests stay in this browser.</div></section>`;
  } else if (circleTab === 'members') {
    circleContent = `<section class="circle-panel"><div class="circle-section-heading"><div><h2>People in this crew</h2><p>Meet the community organizing this gathering.</p></div><span>${members.length} shown</span></div>${members.map(member => `<div class="circle-member"><span class="list-avatar">${esc(member.initials)}</span><div><strong>${esc(member.name)}</strong><small>${esc(member.role)} · sample profile</small></div>${member.role === 'Organizer' ? '<span class="organizer-tag">Organizer</span>' : ''}</div>`).join('')}<div class="notice">Member profiles are examples for this local prototype.</div></section>`;
  } else {
    circleContent = `<section class="circle-panel"><div class="circle-section-heading"><div><h2>About this crew</h2><p>What they are creating together</p></div></div><p class="circle-about-copy">${esc(post.body)}</p><div class="circle-info-grid"><div><span>Location</span><strong>${esc(post.location)}</strong></div><div><span>Looking for</span><strong>${roles.map(role => esc(role.title)).join(' · ')}</strong></div></div><div class="organizer-card"><span class="list-avatar">R</span><div><small>ORGANIZER</small><strong>Rahul</strong><span>Community host · sample profile</span></div><button class="text-action" data-action="message-circle" data-id="${esc(circleId)}">Message</button></div><div class="notice">This crew is a local community preview. Dates, roles, and organizer details are sample content.</div></section>`;
  }
  return `${backButton('Find a crew')}
    <section class="circle-hero">
      <div class="circle-cover">${gallery.map((image, index) => `<img src="${esc(image)}" alt="${esc(post.title)} crew photo ${index + 1}">`).join('') || '<span>♟</span>'}<span class="circle-cover-label">COMMUNITY PREVIEW</span></div>
      <div class="circle-hero-content"><div class="circle-title-row"><div><span class="circle-status"><i></i> Recruiting</span><h1>${esc(post.title)}</h1><p>⌖ ${esc(post.location)}</p></div><button class="circle-share" data-action="circle-share" data-id="${esc(circleId)}" aria-label="Share this crew">↗</button></div><p class="circle-lede">${esc(post.body)}</p><div class="circle-meta"><span>♟ ${members.length} sample members</span><span>✦ ${roles.length} open roles</span></div></div>
    </section>
    <div class="circle-actions"><button class="primary-button" data-action="circle-join" data-id="${esc(circleId)}" aria-pressed="${joined}">${joined ? 'Request sent · Cancel' : 'Request to join'}</button><button class="secondary-button" data-action="message-circle" data-id="${esc(circleId)}">Message organizer</button></div>
    <div class="circle-tabs" role="tablist" aria-label="Crew details"><button class="${circleTab === 'overview' ? 'active' : ''}" data-circle-tab="overview" role="tab" aria-selected="${circleTab === 'overview'}">Overview</button><button class="${circleTab === 'roles' ? 'active' : ''}" data-circle-tab="roles" role="tab" aria-selected="${circleTab === 'roles'}">Roles (${roles.length})</button><button class="${circleTab === 'members' ? 'active' : ''}" data-circle-tab="members" role="tab" aria-selected="${circleTab === 'members'}">Members (${members.length})</button></div>
    ${circleContent}`;
}

function crewsPage() {
  const circles = state.feedPosts.filter(post => post.kind === 'crew');
  const term = crewSearch.trim().toLowerCase();
  const filteredPeople = crewPeople.filter(person =>
    (!term || `${person.name} crew production`.toLowerCase().includes(term)) &&
    (!crewVerifiedOnly || person.verified) &&
    (crewCategory !== 'Circle')
  );
  const filteredCircles = circles.filter(post =>
    (!term || `${post.title} ${post.location} ${post.author}`.toLowerCase().includes(term)) &&
    (crewCategory !== 'Crew')
  );
  const countFor = category => category === 'Circle' ? circles.length : category === 'Crew' ? crewPeople.length : circles.length + crewPeople.length;
  const tabs = ['All', 'Circle', 'Crew'].map(category => `<button class="${crewCategory === category ? 'active' : ''}" data-crew-category="${category}" aria-pressed="${crewCategory === category}">${category}<span>${countFor(category)}</span></button>`).join('');
  const personCards = filteredPeople.map(person => `<button class="people-card" data-page="crew-person" data-id="${esc(crewPersonId(person))}" aria-label="View ${esc(person.name)}'s profile">
    <span class="people-portrait tone-${crewPeople.indexOf(person) % 6}">${person.image ? `<img src="${esc(person.image)}" alt="">` : `<span>${esc(initials(person.name))}</span>`}
      <span class="people-name">${esc(person.name)}</span>${person.verified ? '<span class="people-status verified" aria-label="Verified">✓</span>' : person.online ? '<span class="people-status online" aria-label="Available now"></span>' : ''}
    </span>
  </button>`).join('');
  const circleCards = filteredCircles.map(post => `<button class="circle-directory-card" data-page="circle" data-id="${esc(post.circleId || 'c1')}">
    <span class="circle-directory-image"><img src="${esc(post.image || (post.images && post.images[0]) || 'assets/home-feature.png')}" alt=""><span>♟</span></span>
    <span class="circle-directory-title">${esc(post.title)}</span><span class="circle-directory-meta">${esc(post.location)}</span>
  </button>`).join('');
  const cards = crewCategory === 'Circle' ? circleCards : `${personCards}${crewCategory === 'All' ? circleCards : ''}`;
  const hasResults = crewCategory === 'Circle' ? filteredCircles.length > 0 : filteredPeople.length > 0 || (crewCategory === 'All' && filteredCircles.length > 0);
  return `${backButton('Explore')}
    <div class="people-crew-heading"><div><span class="badge">COMMUNITY DIRECTORY</span><h1>People &amp; Crew</h1><p>Find people and circles for your next production.</p></div></div>
    <div class="people-search-row"><label class="people-search"><span aria-hidden="true">⌕</span><input id="crew-search" type="search" value="${esc(crewSearch)}" placeholder="Search crews, roles, names" aria-label="Search crews, roles, and names"></label><button class="people-filter-button ${crewVerifiedOnly ? 'active' : ''}" data-action="crew-toggle-verified" aria-label="${crewVerifiedOnly ? 'Show all profiles' : 'Show verified profiles'}" aria-pressed="${crewVerifiedOnly}" ${crewCategory === 'Circle' ? 'disabled title="Verified filtering applies to people only"' : ''}>☷</button></div>
    <div class="people-tabs" role="group" aria-label="Directory type">${tabs}</div>
    <div class="people-grid">${hasResults ? cards : '<div class="empty people-empty">No matches found. Try a different name or category.</div>'}</div>
    <div class="people-directory-note">Profiles and circles are sample content in this local prototype.</div>`;
}

function crewPersonPage() {
  const person = crewPeople.find(item => crewPersonId(item) === selectedId);
  if (!person) return '<div class="empty">This profile is no longer available.</div>';
  const personIndex = crewPeople.indexOf(person);
  const sample = crewProfileSamples[personIndex % crewProfileSamples.length];
  const details = {
    role: person.role || sample.role,
    city: person.city || sample.city,
    bio: person.bio || sample.bio,
    interests: person.interests || sample.interests,
    update: person.update || sample.update
  };
  const personId = `crew-${crewPersonId(person)}`;
  const following = state.following.includes(personId);
  const handleText = person.handle ? `${normalizeHandle(person.handle)} · ` : '';
  const avatar = person.image
    ? `<img src="${esc(person.image)}" alt="${esc(person.name)}">`
    : `<span class="crew-profile-avatar" aria-hidden="true">${esc(initials(person.name))}</span>`;
  let content;
  if (crewProfileTab === 'about') {
    content = `<section class="profile-about-card"><h2>About ${esc(person.name)}</h2><p>${esc(details.bio)}</p>
      <div class="profile-detail-row"><span>Role</span><strong>${esc(details.role)}</strong></div>
      <div class="profile-detail-row"><span>Based in</span><strong>${esc(details.city)}</strong></div>
      <div class="profile-interest-block"><strong>Interests</strong><div class="profile-interest-list">${details.interests.map(interest => `<span>${esc(interest)}</span>`).join('')}</div></div>
    </section>`;
  } else if (crewProfileTab === 'circles') {
    content = `<div class="profile-empty-state"><span class="profile-empty-icon">♟</span><h2>No circles listed yet</h2><p>This sample profile has not shared any Circle memberships.</p><button class="secondary-button" data-page="crews">Browse Circles</button></div>`;
  } else {
    content = `<article class="crew-profile-post"><div class="crew-profile-post-heading"><span class="list-avatar">${esc(initials(person.name))}</span><div><strong>${esc(person.name)}</strong><small>Recent activity · sample preview</small></div></div><p>${esc(details.update)}</p><div class="profile-interest-list">${details.interests.map(interest => `<span>${esc(interest)}</span>`).join('')}</div></article>`;
  }
  return `${backButton('People & Crew')}
    <section class="profile-card other-profile-card">
      <div class="profile-cover"><span>COMMUNITY PROFILE</span><i></i><b></b></div>
      <div class="profile-identity">${avatar}<div><span class="badge">${esc(details.role.toUpperCase())}${person.verified ? ' · VERIFIED' : ''}</span><h1>${esc(person.name)}</h1><p>${esc(handleText)}${esc(details.city)}${person.online ? ' · Available now' : ''}</p></div></div>
      <p class="profile-bio">${esc(details.bio)}</p>
      <div class="profile-actions"><button class="primary-button" data-action="follow-crew-person" data-id="${esc(crewPersonId(person))}" aria-pressed="${following}">${following ? 'Following' : 'Follow'}</button><button class="secondary-button" data-action="message-crew-person" data-id="${esc(crewPersonId(person))}">Message</button></div>
    </section>
    <div class="stats"><div><b>${3 + personIndex % 8}</b><span>Updates</span></div><div><b>${128 + personIndex * 37}</b><span>Followers</span></div><div><b>${64 + personIndex * 19}</b><span>Following</span></div></div>
    <div class="profile-tabs" role="tablist" aria-label="Member profile sections">
      <button class="${crewProfileTab === 'activity' ? 'active' : ''}" data-crew-profile-tab="activity" role="tab" aria-selected="${crewProfileTab === 'activity'}">Activity</button>
      <button class="${crewProfileTab === 'about' ? 'active' : ''}" data-crew-profile-tab="about" role="tab" aria-selected="${crewProfileTab === 'about'}">About</button>
      <button class="${crewProfileTab === 'circles' ? 'active' : ''}" data-crew-profile-tab="circles" role="tab" aria-selected="${crewProfileTab === 'circles'}">Circles</button>
    </div>
    ${content}
    <div class="notice">Profile details and statistics are sample preview content. Messages stay in this browser and are not delivered to another person.</div>`;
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

function loginPage() {
  return `${backButton('Welcome')}<div class="auth-panel"><h1>Find your people and places.</h1><p>Sign-in and account creation are not connected in this local prototype.</p>
    <button class="primary-button wide" data-action="auth-preview">Preview sign in</button><button class="secondary-button wide" data-page="home">Continue as guest</button>
    <small>No email or password is collected or stored.</small></div>`;
}

function notificationsPage() {
  return `${backButton('Notifications')}<div class="page-heading"><h1>Notifications</h1><p>Updates from this local demo.</p></div>
    ${state.notifications.length ? state.notifications.map(item => `<button class="notification-card" data-page="${esc(item.page || 'notifications')}" data-id="${esc(item.targetId || '')}"><span>✦</span><p>${esc(item.text)}</p><small>Sample update</small><b>›</b></button>`).join('') : '<div class="empty">You’re all caught up.</div>'}
    ${state.notifications.length ? '<button class="secondary-button wide" data-action="clear-notifications">Clear notifications</button>' : ''}`;
}

function settingsPage() {
  const toggle = (id, label, detail) => `<button class="settings-toggle" data-action="toggle-setting" data-id="${id}" aria-pressed="${state.settings[id]}"><span><strong>${label}</strong><small>${detail}</small></span><i class="${state.settings[id] ? 'on' : ''}"></i></button>`;
  return `${backButton('Profile')}<div class="page-heading"><h1>Settings</h1><p>Preferences for this browser preview.</p></div>
    <div class="settings-section"><h2>Account</h2><div class="settings-list"><button data-page="login">Sign in / create account <span>›</span></button><button data-page="edit-profile">Edit profile <span>›</span></button><button data-action="share">Share profile preview <span>›</span></button></div></div>
    <div class="settings-section"><h2>Preferences</h2><div class="settings-list">${toggle('notifications', 'Notifications', 'Show sample updates in this browser')}${toggle('publicProfile', 'Public profile preview', 'Controls only this local demo')}${toggle('location', 'Use location', 'No device location is collected')}</div></div>
    <div class="settings-section"><h2>Data</h2><div class="settings-list"><button data-action="reset">Reset demo data <span>›</span></button></div></div>
    <div class="notice">No real account, cloud sync, payment, or location service is connected. Your demo data stays in browser storage.</div>`;
}

const views = {
  home, fields: fieldsPage, search: discovery, events: eventListing, event: eventDetail, map: mapPage,
  venues: venuesPage, venue: venueDetail, artists: artistsPage, artist: artistDetail,
  messages: messagesPage, conversation: conversationPage, profile: profilePage, post: postPage,
  crews: crewsPage, circle: circlePage, 'crew-person': crewPersonPage, 'ticket-preview': ticketPreviewPage, login: loginPage,
  'edit-profile': editProfilePage, create: createHubPage, 'create-event': createEventPage,
  'create-spot': createSpotPage, 'create-post': createPostPage,
  notifications: notificationsPage, settings: settingsPage
};

function render() {
  app.innerHTML = shell((views[page] || home)());
  document.body.dataset.screen = page;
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
  const navButton = event.target.closest('[data-nav]');
  if (navButton) {
    const destination = navButton.dataset.nav;
    if (destination === 'create') { go('create'); return; }
    if (destination === 'profile') { profileTab = 'activity'; savedTab = 'events'; }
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

  const crewProfileTabButton = event.target.closest('[data-crew-profile-tab]');
  if (crewProfileTabButton) {
    crewProfileTab = crewProfileTabButton.dataset.crewProfileTab;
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
        else if (action === 'feed-save') post.saved = !post.saved;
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
    }
    else if (action === 'feed-more') go('post', id);
    else if (action === 'feed-comments') go('post', id);
    else if (action === 'feed-share') {
      const post = state.feedPosts.find(item => item.id === id);
      if (post) await shareLink('Truss post', post.title || post.body, shareUrl('post', post.id));
    }
    else if (action === 'save-event') {
      const item = state.events.find(row => row.id === id);
      if (item) { item.saved = !item.saved; if (!save()) return; render(); toast(item.saved ? 'Event saved' : 'Event removed from saved'); }
    } else if (action === 'follow') {
      state.following = state.following.includes(id) ? state.following.filter(item => item !== id) : [...state.following, id];
      if (!save()) return;
      render();
    } else if (action === 'follow-crew-person') {
      if (!crewPeople.some(person => crewPersonId(person) === id)) return;
      const personId = `crew-${id}`;
      state.following = state.following.includes(personId) ? state.following.filter(item => item !== personId) : [...state.following, personId];
      if (!save()) return;
      render();
    } else if (action === 'message-artist') {
      const artist = state.artists.find(item => item.id === id);
      if (!artist) return;
      const conversationId = `artist-${artist.id}`;
      if (!state.messages.some(item => item.id === conversationId)) {
        state.messages.unshift({ id: conversationId, name: artist.name, preview: 'You started a local demo conversation.', time: 'now', unread: false, messages: [`You started a demo conversation with ${artist.name}.`] });
        if (!save()) return;
      }
      go('conversation', conversationId);
    } else if (action === 'message-crew-person') {
      const person = crewPeople.find(item => crewPersonId(item) === id);
      if (!person) return;
      const conversationId = `crew-${id}`;
      if (!state.messages.some(item => item.id === conversationId)) {
        state.messages.unshift({ id: conversationId, name: person.name, preview: 'You started a local demo conversation.', time: 'now', unread: false, messages: [`You started a demo conversation with ${person.name}.`] });
        if (!save()) return;
      }
      go('conversation', conversationId);
    } else if (action === 'message-circle') {
      const conversationId = `circle-${id}`;
      if (!state.messages.some(item => item.id === conversationId)) {
        state.messages.unshift({ id: conversationId, name: 'Rahul · Need crew', preview: 'Local demo conversation with the organizer.', time: 'now', unread: false, messages: ['This is a local demo conversation with the organizer.'] });
        if (!save()) return;
      }
      go('conversation', conversationId);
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
    else if (action === 'create-post') {
      createAudience = ['Designer', 'Manager', 'Anchor'].includes(actionButton.dataset.audience) ? actionButton.dataset.audience : 'Designer';
      go('create-post');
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
    } else if (action === 'circle-join') {
      state.circleMembers = state.circleMembers.includes(id) ? state.circleMembers.filter(item => item !== id) : [...state.circleMembers, id];
      if (!save()) return;
      render();
      toast(state.circleMembers.includes(id) ? 'Join request saved in this browser.' : 'Join request removed from this browser.');
    } else if (action === 'auth-preview') toast('Sign-in is a visual preview only. Continue as guest to use the prototype.');
    else if (action === 'share') {
      if (!state.settings.publicProfile) toast('Profile preview sharing is turned off in Settings.');
      else await shareLink('Truss profile', `Preview ${state.profile.name}'s profile`, shareUrl('profile'));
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
  } else if (event.target.id === 'message-search') {
    const term = event.target.value.toLowerCase();
    const rows = [...app.querySelectorAll('.conversation-row')];
    rows.forEach(row => {
      row.hidden = !row.innerText.toLowerCase().includes(term);
    });
    document.getElementById('message-empty').hidden = rows.some(row => !row.hidden);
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
      const avatar = await readImage(form.querySelector('#avatar'));
      state.profile = {
        ...state.profile,
        name: String(data.get('name')).trim(),
        role: String(data.get('role')).trim(),
        city: String(data.get('city')).trim(),
        bio: String(data.get('bio') || '').trim(),
        interests: String(data.get('interests') || '').split(',').map(item => item.trim()).filter(Boolean).slice(0, 8),
        avatar: avatar || state.profile.avatar
      };
      if (!save()) return;
      go('profile'); toast('Profile updated');
    } else if (form.id === 'message-form') {
      const conversation = state.messages.find(item => item.id === selectedId) || state.messages[0];
      const message = String(data.get('message') || '').trim();
      if (message) {
        conversation.messages.push(message);
        conversation.preview = message;
        conversation.time = 'now';
        conversation.unread = false;
        if (!save()) return;
        render();
        toast('Saved in this browser only.');
      }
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

render();
if (storageLoadError) toast(storageLoadError);
