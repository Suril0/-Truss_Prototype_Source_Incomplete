'use strict';

const app = document.getElementById('app');
const storageKey = 'truss-wireframes-v2';
const seed = {
  profile: { name: 'Ansh Kapadia', handle: '@ansh.intent', role: 'Designer', city: 'Greenpoint, Brooklyn • NY', bio: 'founder of intent studio, designer by profession', website: 'https://intentstudio.design', affiliations: ['Intent Studio'], showVerifiedBadge: true, showDisciplineBadge: true, avatar: '', interests: ['Design', 'Venue Acoustics', 'Rigging'], stats: { projects: '42', followers: '3.4k', following: '582' } },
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
      avatar: 'assets/profile.png',
      image: 'assets/post-design-studio.jpg',
      images: ['assets/post-design-studio.jpg', 'assets/home-photo-1.png', 'assets/post-gallery-night.jpg'],
      body: 'Had an opportunity to work for figma to organize figcom as an event speaker. had great experience',
      projectMeta: { timeline: 'Nov 2026 · 1-day sprint', team: 'ANSH + 6 workshop mentors', deliverables: 'Live talk, Figma kit & showcase' },
      likes: 142, comments: 28, liked: false, saved: false, featured: true, eventId: 'e1'
    },
    {
      id: 'fp-sid', kind: 'event', audience: 'Designer', author: 'sid', handle: '@sid.intent', time: '20m ago',
      category: 'FIGCOM', title: 'DESIGNER JAMMING', location: 'Bengaluru, Karnataka · 0.8 mi away',
      tag: 'CONFERENCE', tags: ['#designer', '#figma', '#conference'],
      avatar: 'assets/profile.png',
      image: 'assets/post-gallery-night.jpg',
      images: ['assets/post-gallery-night.jpg', 'assets/post-design-studio.jpg', 'assets/home-photo-2.png'],
      body: 'Had an opportunity to work for figma to organize figcom as an event speaker. had great experience',
      projectMeta: { timeline: 'Nov 2026 · Community panel', team: 'sid + Studio Truss', deliverables: 'Design systems talk & live critique' },
      likes: 142, comments: 28, liked: false, saved: false, featured: true, eventId: 'e2'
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
  settings: {
    notifications: true,
    publicProfile: true,
    location: false,
    tocoVisibility: 'Circle Only',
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
  'Manager',
  'Anchor',
  'Designer',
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
    name: 'Ansh Kapadia', handle: '@ansh.intent', role: 'Designer', city: 'Brooklyn, NY',
    verified: true, image: 'assets/profile.png',
    bioHtml: 'Founder of <strong>Intent Studio.</strong> Technical venue design, acoustic staging &amp; rigging specs • Brooklyn, NY',
    bio: 'Founder of Intent Studio. Technical venue design, acoustic staging & rigging specs • Brooklyn, NY',
    stats: { spots: '42', followers: '3.4k', following: '582', mutuals: '21', curated: '18' },
    mutualNames: '<strong>Vikram Malhotra</strong>, <strong>Rahul</strong> &amp; 19 crew',
    interests: ['Venue design', 'Acoustic staging', 'Rigging specs']
  },
  {
    name: 'Aarav Mehta', handle: '@aarav.mehta', role: 'Creative Director', city: 'Mumbai',
    verified: true, featuredDiscover: true, image: 'assets/avatar-aarav.jpg',
    bioHtml: 'Lead at <strong>Studio Form.</strong> Spatial visual identities, exhibition signage &amp; art direction • Mumbai',
    bio: 'Lead at Studio Form. Spatial visual identities, exhibition signage & art direction • Mumbai',
    stats: { spots: '28', followers: '2.1k', following: '410', mutuals: '14', curated: '12' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Pooja</strong> &amp; 12 crew',
    interests: ['Brand systems', 'Spatial design', 'Creative direction']
  },
  {
    name: 'Pooja Sundaram', handle: '@pooja.sundaram', role: 'Sound Designer', city: 'Bengaluru',
    verified: true, featuredDiscover: true, image: 'assets/avatar-pooja.jpg',
    bioHtml: 'Founder of <strong>Wavecraft Lab.</strong> Spatial soundscapes, live synth staging &amp; acoustics • Bengaluru',
    bio: 'Founder of Wavecraft Lab. Spatial soundscapes, live synth staging & acoustics • Bengaluru',
    stats: { spots: '34', followers: '4.2k', following: '390', mutuals: '18', curated: '15' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Rohan</strong> &amp; 16 crew',
    interests: ['Spatial audio', 'Modular synth', 'Live sound']
  },
  {
    name: 'Rohan Varma', handle: '@rohan.varma', role: 'Stage Producer', city: 'New Delhi',
    verified: true, featuredDiscover: true, image: 'assets/avatar-rohan.jpg',
    bioHtml: 'Director at <strong>Truss Stageworks.</strong> Modular live stages, rigging plots &amp; crew ops • New Delhi',
    bio: 'Director at Truss Stageworks. Modular live stages, rigging plots & crew ops • New Delhi',
    stats: { spots: '39', followers: '2.9k', following: '512', mutuals: '16', curated: '11' },
    mutualNames: '<strong>Vikram Malhotra</strong>, <strong>Ansh</strong> &amp; 14 crew',
    interests: ['Stage builds', 'Lighting design', 'Live production']
  },
  {
    name: 'Elena Rostova', handle: '@elena.rostova', role: 'Exhibition Curator', city: 'Goa',
    verified: true, featuredDiscover: true, image: 'assets/avatar-elena.jpg',
    bioHtml: 'Curator at <strong>Saltline Loft.</strong> Contemporary pop-up exhibitions &amp; light installations • Goa',
    bio: 'Curator at Saltline Loft. Contemporary pop-up exhibitions & light installations • Goa',
    stats: { spots: '24', followers: '1.8k', following: '305', mutuals: '9', curated: '14' },
    mutualNames: '<strong>Tara Mehta</strong>, <strong>Pooja</strong> &amp; 7 crew',
    interests: ['Curation', 'Contemporary art', 'Residencies']
  },
  {
    name: 'Rahul', handle: '@rahul.collective', role: 'Manager', city: 'New Delhi',
    verified: true, image: 'assets/avatar-rohan.jpg',
    bioHtml: 'Organizer at <strong>Rahul Collective.</strong> Creative hackathons, venue ops &amp; production crews • New Delhi',
    bio: 'Organizer at Rahul Collective. Creative hackathons, venue ops & production crews • New Delhi',
    stats: { spots: '31', followers: '1.9k', following: '448', mutuals: '19', curated: '10' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Sid</strong> &amp; 17 crew',
    interests: ['Hackathons', 'Stage ops', 'Community']
  },
  { name: 'Sid', handle: '@sid.intent', role: 'Visual Designer', city: 'Delhi', verified: true, featuredDiscover: true, image: 'assets/profile.png' },
  { name: 'Keshav', handle: '@keshav.sound', role: 'Musician', city: 'Mumbai', verified: true, image: 'assets/avatar-aarav.jpg' },
  { name: 'Mohit' },
  { name: 'Aradhya', handle: '@aradhya.live', role: 'Anchor', city: 'Bengaluru', verified: true },
  { name: 'Rudra' },
  { name: 'Manvendra' },
  { name: 'Monty', online: true },
  { name: 'Ginni' },
  { name: 'Yash', handle: '@yash.hosts', role: 'Anchor', city: 'Bengaluru', verified: true },
  { name: 'Mi' },
  { name: 'Kabir', handle: '@kabir.stage', role: 'Producer', city: 'Mumbai', verified: true },
  { name: 'Uma' },
  { name: 'Aditya', verified: true },
  { name: 'Maya Sen', handle: '@maya.frames', role: 'Filmmaker', city: 'Delhi', verified: true },
  { name: 'David Zhang' },
  { name: 'Tara Mehta', handle: '@tara.curates', role: 'Curator', city: 'Mumbai' },
  { name: 'Leo Vance' },
  { name: 'Ananya Roy', handle: '@ananya.audio', role: 'Sound Artist', city: 'Pune', verified: true },
  { name: 'Marcus Bell' },
  { name: 'Sofia', handle: '@sofia.type', role: 'Designer', city: 'Hyderabad', verified: true },
  { name: 'Vikram Patel', handle: '@vikram.lens', role: 'Photographer', city: 'Delhi' },
  { name: 'Varisha', verified: true },
  { name: 'Anika Rao', handle: '@anika.design', role: 'Designer', city: 'Delhi', verified: true }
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
  });
  state.notifications = Array.isArray(state.notifications) ? state.notifications.map((item, index) => typeof item === 'string' ? { id: `migrated-${index}`, text: item, page: 'notifications' } : item) : [];
  state.recentSearches = Array.isArray(state.recentSearches) ? state.recentSearches : structuredClone(seed.recentSearches);
  state.commentsByPost = { ...seed.commentsByPost, ...(state.commentsByPost || {}) };
  state.reservations = Array.isArray(state.reservations) ? state.reservations : [];
  state.circleMembers = Array.isArray(state.circleMembers) ? state.circleMembers : [];
  state.settings = { ...seed.settings, ...(state.settings || {}) };
  state.following = Array.isArray(state.following)
    ? (isV6 ? state.following : Array.from(new Set([...state.following, ...seed.following])))
    : structuredClone(seed.following);
  state.profileCardDismissed = isV6 ? Boolean(state.profileCardDismissed) : false;
  state.version = 6;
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
let shareModalProfile = null;
let shareCopied = false;
let searchExpanded = false;
let activeSuggestionIndex = -1;
let createAudience = 'Designer';
let profileTab = 'posts';
let profileSubCategory = 'All Posts';
let savedTab = 'events';
let circleTab = 'overview';
let crewCategory = 'All';
let crewSearch = '';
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

function resetEditProfileDrafts() {
  editProfileDraftAffiliations = null;
  editProfileDraftVerified = null;
  editProfileDraftShowBadge = null;
  editProfileDraftAvatar = null;
  editProfileDraftFields = null;
}

function go(nextPage, id) {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  shareModalProfile = null;
  shareCopied = false;
  const editFlow = new Set(['edit-profile', 'primary-discipline']);
  if (!editFlow.has(page) && nextPage === 'edit-profile') resetEditProfileDrafts();
  if (editFlow.has(page) && !editFlow.has(nextPage)) resetEditProfileDrafts();
  if (nextPage === 'events') { activeFilter = 'All'; }
  if (nextPage === 'search') { query = ''; searchCategory = 'All'; searchType = 'All'; searchCity = 'All locations'; searchSort = 'Relevance'; }
  if (nextPage === 'circle') circleTab = 'overview';
  if (nextPage === 'crews') { crewCategory = 'All'; crewSearch = ''; crewVerifiedOnly = false; }
  if (nextPage === 'crew-person' || nextPage === 'artist') { crewProfileTab = 'catalog'; crewProfileFilter = 'All'; }
  historyStack.push(page);
  page = nextPage;
  selectedId = id || '';
  render();
  window.scrollTo(0, 0);
}

function back() {
  searchExpanded = false;
  activeSuggestionIndex = -1;
  shareModalProfile = null;
  shareCopied = false;
  const prevPage = historyStack.pop() || 'home';
  const editFlow = new Set(['edit-profile', 'primary-discipline']);
  if (editFlow.has(page) && !editFlow.has(prevPage)) resetEditProfileDrafts();
  page = prevPage;
  render();
  window.scrollTo(0, 0);
}

const activeFilterSparkleSvg = '<svg class="home-filter-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.2 9.45 6.55 13.8 8 9.45 9.45 8 13.8 6.55 9.45 2.2 8 6.55 6.55Z"/></svg>';
const bellIconSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8.5a6 6 0 0 0-12 0c0 7-3 7-3 9.5h18c0-2.5-3-2.5-3-9.5"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';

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
  </header>`;

const header = () => {
  if (page === 'home') return homeSliderHeader();
  if (page === 'crew-person' || page === 'artist' || page === 'profile' || page === 'edit-profile' || page === 'primary-discipline' || page === 'settings') return '';
  return `
  <header class="header header-no-logo">
    <div class="header-actions">
      <button class="icon-btn notification-btn" data-page="notifications" aria-label="Notifications">${bellIconSvg}${state.notifications.length && state.settings.notifications ? '<span class="bubble"></span>' : ''}</button>
      <button class="avatar-button" data-page="profile" aria-label="Open profile"><img src="${profileAvatar()}" alt=""></button>
    </div>
  </header>`;
};

const navIcons = {
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10.5 9-7.5 9 7.5"/><path d="M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5"/><path d="M9.5 21v-6.5h5V21"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2"/></svg>',
  create: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  messages: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  profile: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>'
};
const navItems = [
  ['home', navIcons.home, 'Home'],
  ['search', navIcons.search, 'Discover'],
  ['create', navIcons.create, 'Create'],
  ['messages', navIcons.messages, 'Messages'],
  ['profile', navIcons.profile, 'Profile']
];

function nav() {
  const hasUnreadMessages = state.messages.some(item => item.unread);
  return `<nav class="navbar" aria-label="Main navigation">${navItems.map(([id, icon, label]) => {
    const active = page === id || (id === 'messages' && page === 'conversation') || (id === 'search' && (page === 'crews' || page === 'circle' || page === 'crew-person'));
    const dot = id === 'messages' && hasUnreadMessages ? '<span class="nav-dot" aria-hidden="true"></span>' : '';
    return `
    <button class="navitem ${active ? 'active ' : ''}${id === 'create' ? 'create' : ''}" data-nav="${id}" aria-label="${label}"${active ? ' aria-current="page"' : ''}>
      <span class="symbol">${icon}${dot}</span>
    </button>`;
  }).join('')}</nav>`;
}

const shareModalIcons = {
  link: '<svg viewBox="0 0 24 20" aria-hidden="true"><path d="M9.5 13.5a4 4 0 0 0 5.66 0l3.2-3.2a4 4 0 0 0-5.66-5.66l-1.6 1.6"/><path d="M14.5 6.5a4 4 0 0 0-5.66 0l-3.2 3.2a4 4 0 0 0 5.66 5.66l1.6-1.6"/></svg>',
  close: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 2.5 9.5 9.5M9.5 2.5 2.5 9.5"/></svg>',
  globe: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2a9 9 0 0 1 0 12M8 2a9 9 0 0 0 0 12"/></svg>',
  copy: '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="4.5" y="4.5" width="7.5" height="7.5" rx="1.5"/><path d="M9.5 4.5V3A1.5 1.5 0 0 0 8 1.5H3A1.5 1.5 0 0 0 1.5 3v5A1.5 1.5 0 0 0 3 9.5h1.5"/></svg>',
  shareBox: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5"/><path d="M12 9v3.5a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 2 12.5v-7A1.5 1.5 0 0 1 3.5 4H7"/></svg>',
  whatsapp: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5a7.5 7.5 0 0 0-6.48 11.27L2.5 17.5l3.84-1A7.5 7.5 0 1 0 10 2.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.7 7.3c.2-.4.4-.4.6-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c.4.8 1.1 1.5 2 1.9l.5-.4c.2-.1.4-.2.6-.1l1.5.7c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.8-.5.3-1.4.4-2.8-.2-1.4-.6-2.7-1.9-3.4-3.2-.6-1.2-.6-2.2-.2-2.8Z" fill="currentColor"/></svg>',
  x: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.6 2h2.2l-4.8 5.5L15.6 14h-4.4L7.8 9.9 4.2 14H2l5.1-5.9L1.7 2h4.5l3.1 3.8L12.6 2Zm-.8 10.8h1.2L5.6 3.1H4.3l7.5 9.7Z" fill="currentColor"/></svg>',
  telegram: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M17.4 3.6 2.8 9.3c-.9.4-.9 1-.1 1.2l3.7 1.2 8.6-5.4c.4-.3.8-.1.5.2l-7 6.3-.3 3.8c.4 0 .6-.2.8-.4l1.9-1.8 3.9 2.9c.7.4 1.2.2 1.4-.7l2.5-11.8c.2-1-.4-1.5-1.3-1.2Z" fill="currentColor"/></svg>',
  linkedin: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 5.9H2.1v7.6h2.1V5.9Zm-1.05-3.4a1.22 1.22 0 1 0 0 2.44 1.22 1.22 0 0 0 0-2.44ZM13.9 13.5V9.3c0-2.25-1.2-3.3-2.8-3.3-1.3 0-1.88.72-2.2 1.22V5.9H6.8c.03.65 0 7.6 0 7.6h2.1V9.25c0-.23.02-.45.09-.61.18-.45.6-.92 1.31-.92.92 0 1.29.7 1.29 1.72v4.06h2.31Z" fill="currentColor"/></svg>',
  more: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.2" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="12.8" cy="8" r="1.4" fill="currentColor"/></svg>'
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
  const subtitle = shareModalProfile.subtitle || `Share ${name}'s profile and verified rigging spots with your crew!`;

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

const shell = content => `${header()}<main class="view">${content}</main>${page === 'edit-profile' || page === 'primary-discipline' || page === 'settings' ? '' : nav()}${shareProfileModal()}`;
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

const cardIcons = {
  check: '<svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1.5 5.2 4.5 8.2 10.5 2"/></svg>',
  more: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg>',
  pin: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 14.2s4.8-4 4.8-7.8a4.8 4.8 0 1 0-9.6 0c0 3.8 4.8 7.8 4.8 7.8Z"/><circle cx="8" cy="6.4" r="1.8" fill="#18181B"/></svg>',
  bookmark: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5A1.2 1.2 0 0 1 5.2 1.3h5.6A1.2 1.2 0 0 1 12 2.5v12.2l-4-2.8-4 2.8Z"/></svg>',
  heart: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.7 2.5 8.6a3.5 3.5 0 0 1 5-4.9L8 4.3l.5-.6a3.5 3.5 0 0 1 5 4.9Z"/></svg>',
  comment: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.8a1.5 1.5 0 0 1-1.5 1.5H5.2L2.5 13.8V3.8a1.5 1.5 0 0 1 1.5-1.5h8a1.5 1.5 0 0 1 1.5 1.5Z"/></svg>',
  share: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="12" cy="3.5" r="1.8"/><circle cx="4" cy="8" r="1.8"/><circle cx="12" cy="12.5" r="1.8"/><path d="m5.6 7.1 4.8-2.7M5.6 8.9l4.8 2.7"/></svg>',
  view: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8s2.4-4.2 6.5-4.2S14.5 8 14.5 8s-2.4 4.2-6.5 4.2S1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/></svg>',
  arrowRight: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7h9M8 3.5 11.5 7 8 10.5"/></svg>',
  close: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8"/></svg>'
};

function profileCompletionCard() {
  if (state.profileCardDismissed) return '';
  const hasCustomPost = state.feedPosts.some(post => post.handle === '@you');
  const hasBio = Boolean(String(state.profile.bio || '').trim());
  const hasInterests = Array.isArray(state.profile.interests) && state.profile.interests.length > 0;
  const percent = hasCustomPost ? 100 : (hasBio && hasInterests ? 60 : 40);
  const stepsLeft = hasCustomPost ? 0 : (hasBio && hasInterests ? 2 : 3);
  return `<section class="profile-completion-section" aria-label="Profile completion reminder">
    <div class="profile-completion-card">
      <div class="profile-completion-content">
        <h2>Your profile is ${percent}% complete</h2>
        <p>${hasCustomPost ? 'Your profile and first project are live.' : 'Add your first project to get discovered.'}</p>
        <div class="profile-progress-track" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="profile-progress-fill" style="width:${percent}%"></div>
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
  const avatarSrc = post.avatar || (post.id === 'fp1' || post.id === 'fp-sid' ? (state.profile.avatar || 'assets/profile.png') : '');
  const tags = Array.isArray(post.tags) ? post.tags : [];
  const mediaBlock = post.kind === 'crew'
    ? `<div class="feed-gallery">${galleryImages.map((src, index) => `
    <div class="feed-gallery-cell"><img src="${esc(src)}" alt="${esc(post.title || 'Crew')} photo ${index + 1}">${index === 3 ? '<span>+4 Photos</span>' : ''}</div>`).join('')}</div>`
    : `<div class="feed-cover">
      <img class="feed-cover-photo" src="${esc(coverImage)}" alt="${esc(post.title || 'Community post image')}">
      <div class="feed-top-overlays">
        ${post.category ? `<span class="feed-category"><i></i>${esc(post.category)}</span>` : '<span></span>'}
        <button class="feed-star ${post.saved ? 'active' : ''}" type="button" data-action="feed-save" data-id="${esc(post.id)}" aria-label="${post.saved ? 'Remove bookmark' : 'Bookmark post'}" aria-pressed="${Boolean(post.saved)}">${cardIcons.bookmark}</button>
      </div>
      <div class="feed-cover-bottom">
        <div class="feed-cover-meta">
          <h3 class="feed-cover-title">${esc(post.title)}</h3>
          <p class="feed-cover-location">${cardIcons.pin}<span>${esc(post.location)}</span></p>
        </div>
        ${post.tag ? `<span class="feed-tag">${esc(post.tag)}</span>` : ''}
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
            <span class="feed-verified-badge" aria-label="Verified">${cardIcons.check}</span>
          </div>
          <small>${esc(normalizeHandle(post.handle))} • ${esc(post.time)}</small>
        </div>
      ${authorProfileId ? '</button>' : '</div>'}
      ${post.kind === 'crew'
        ? `<button class="feed-follow ${following ? 'following' : ''}" type="button" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>`
        : `<button class="feed-more" type="button" data-action="feed-more" data-id="${esc(post.id)}" aria-label="More options">${cardIcons.more}</button>`}
    </div>
    ${post.kind === 'crew' ? `<button class="crew-heading" type="button" data-page="${post.circleId ? 'circle' : 'post'}" data-id="${esc(post.circleId || post.id)}"><span class="crew-icon">♟</span><span class="crew-heading-copy"><strong>${esc(post.title)}</strong><small>${esc(post.location)}</small></span><span class="chevron">›</span></button>` : ''}
    ${mediaBlock}
    <div class="feed-body-section">
      ${tags.length ? `<div class="feed-tags">${tags.map((tag, idx) => `<span class="${idx === tags.length - 1 ? 'accent' : ''}">${esc(tag)}</span>`).join('')}</div>` : ''}
      ${post.body ? `<p class="feed-copy">${esc(post.body)}</p>` : ''}
      <div class="feed-actions">
        <div class="feed-counters">
          <button class="feed-metric-btn ${post.liked ? 'liked' : ''}" type="button" data-action="feed-like" data-id="${esc(post.id)}" aria-label="Like post">${cardIcons.heart}<span>${post.likes}</span></button>
          <button class="feed-metric-btn" type="button" data-action="feed-comments" data-id="${esc(post.id)}" aria-label="View comments">${cardIcons.comment}<span>${post.comments}</span></button>
          <button class="feed-metric-btn" type="button" data-action="feed-share" data-id="${esc(post.id)}" aria-label="Share post">${cardIcons.share}</button>
        </div>
        <button class="entry-button read-button" type="button" data-action="feed-read" data-id="${esc(post.id)}">${cardIcons.view}<span>View</span></button>
      </div>
    </div>
  </article>`;
}

function discoverPeopleSection() {
  const people = crewPeople.filter(person => person.featuredDiscover);
  const pinSvg = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M6 13s4.5-3.8 4.5-7.4a4.5 4.5 0 1 0-9 0C1.5 9.2 6 13 6 13z"/><circle cx="6" cy="5.6" r="1.6"/></svg>';
  const checkSvg = '<svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1.5 5.2 4.5 8.2 10.5 2"/></svg>';
  return `<section class="discover-people-section" aria-labelledby="discover-people-heading">
    <div class="discover-people-header">
      <h2 id="discover-people-heading">People to discover</h2>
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
    ? `${profileCompletionCard()}${feedPost(posts[0])}${discoverPeopleSection()}${posts.slice(1).map(feedPost).join('')}`
    : `${profileCompletionCard()}<div class="empty">No ${esc(homeFilter.toLowerCase())} spots yet.<br><button class="inline-action" data-action="${homeFilter === 'Anchor' ? 'create-spot' : 'create-post'}" data-audience="${esc(homeFilter)}">Add the first one</button></div>${discoverPeopleSection()}`;
  return `<div class="home-feed">${feedContent}</div>`;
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
  if (!artist) return '<div class="empty">This profile is no longer available.</div>';
  const followed = state.following.includes(artist.id);
  const handle = `@${artist.name.toLowerCase().replace(/[^a-z0-9]+/g, '.')}`;
  return renderOtherProfilePage({
    id: artist.id,
    followAction: 'follow',
    messageAction: 'message-artist',
    shareRoute: 'artist',
    name: artist.name.replace(/\b\w/g, char => char.toUpperCase()),
    handle,
    role: artist.role.split('·')[0].trim().toUpperCase(),
    city: artist.city || 'Delhi',
    avatar: artist.id === 'a1' ? 'assets/avatar-rohan.jpg' : artist.id === 'a2' ? 'assets/profile.png' : 'assets/avatar-aarav.jpg',
    bioHtml: `<strong>${esc(artist.role)}</strong> • ${esc(artist.shows)} • ${esc(artist.city || 'Delhi')}`,
    stats: { spots: '26', followers: artist.followers, following: '340', mutuals: '15', curated: '14' },
    mutualNames: '<strong>Ansh Kapadia</strong>, <strong>Rahul</strong> &amp; 13 crew',
    following: followed
  });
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

const ownProfileIcons = {
  avatarSilhouette: '<svg class="up-avatar-silhouette" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="18" r="8"/><path d="M10 40a14 14 0 0 1 28 0Z"/></svg>',
  check: '<svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1.8 5.2 4.6 8 10.2 2.2"/></svg>',
  shareNodes: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="12" cy="3.2" r="1.8"/><circle cx="4" cy="8" r="1.8"/><circle cx="12" cy="12.8" r="1.8"/><path d="m5.6 7.1 4.8-2.9M5.6 8.9l4.8 2.9"/></svg>',
  settings: '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="2.5"/><path d="M14.7 11.1a1.2 1.2 0 0 0 .24 1.32l.04.04a1.45 1.45 0 1 1-2.05 2.05l-.04-.04a1.2 1.2 0 0 0-1.32-.24 1.2 1.2 0 0 0-.73 1.1v.12a1.45 1.45 0 0 1-2.9 0v-.06a1.2 1.2 0 0 0-.79-1.1 1.2 1.2 0 0 0-1.32.24l-.04.04a1.45 1.45 0 1 1-2.05-2.05l.04-.04a1.2 1.2 0 0 0 .24-1.32 1.2 1.2 0 0 0-1.1-.73h-.12a1.45 1.45 0 0 1 0-2.9h.06a1.2 1.2 0 0 0 1.1-.79 1.2 1.2 0 0 0-.24-1.32l-.04-.04a1.45 1.45 0 1 1 2.05-2.05l.04.04a1.2 1.2 0 0 0 1.32.24h.06a1.2 1.2 0 0 0 .73-1.1v-.12a1.45 1.45 0 0 1 2.9 0v.06a1.2 1.2 0 0 0 .73 1.1 1.2 1.2 0 0 0 1.32-.24l.04-.04a1.45 1.45 0 1 1 2.05 2.05l-.04.04a1.2 1.2 0 0 0-.24 1.32v.06a1.2 1.2 0 0 0 1.1.73h.12a1.45 1.45 0 0 1 0 2.9h-.06a1.2 1.2 0 0 0-1.1.73Z"/></svg>',
  editBox: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M8.5 3.5H4a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4 15.5h9a1.5 1.5 0 0 0 1.5-1.5V9.5"/><path d="M13.6 2.9a1.5 1.5 0 0 1 2.1 2.1L9.5 11.2 6.8 11.9l.7-2.7Z"/></svg>',
  bookmarkFill: '<svg viewBox="0 0 14 16" aria-hidden="true"><path d="M2.8 2A1.2 1.2 0 0 1 4 .8h6A1.2 1.2 0 0 1 11.2 2v13.2L7 12.2l-4.2 3Z"/></svg>',
  comment: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.5 9.8a1.5 1.5 0 0 1-1.5 1.5H5.2L2.5 13.8V3.8a1.5 1.5 0 0 1 1.5-1.5h8a1.5 1.5 0 0 1 1.5 1.5Z"/></svg>',
  eye: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8s2.4-4.2 6.5-4.2S14.5 8 14.5 8s-2.4 4.2-6.5 4.2S1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/></svg>',
  stats: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 11.5V7.5M7 11.5V3.5M11.5 11.5V5.5"/></svg>'
};

const ownProfileSpots = [
  {
    id: 'up-vault',
    category: 'Venues',
    badge: 'VERIFIED SPOT',
    time: '2d ago',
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
    badge: 'VERIFIED SPOT',
    time: '5d ago',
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
    badge: 'VERIFIED SPOT',
    time: '1w ago',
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

function ownSpotCard(item, isSavedMode = false) {
  return `<article class="up-spot-card" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
    <div class="up-spot-media">
      <img src="${esc(item.image)}" alt="${esc(item.title)}">
      <div class="up-spot-gradient" aria-hidden="true"></div>
      <span class="up-verified-pill"><span class="up-verified-dot">${ownProfileIcons.check}</span><span>${esc(item.badge || 'VERIFIED SPOT')}</span></span>
      <span class="up-time-pill">${esc(item.time || '2d ago')}</span>
    </div>
    <div class="up-spot-body">
      <div class="up-spot-head">
        <div class="up-spot-title-wrap">
          <h2>${esc(item.title)}</h2>
          <p class="up-spot-loc">${cardIcons.pin}<span>${esc(item.location)}</span></p>
        </div>
        <button class="up-more-btn" type="button" data-action="feed-more" data-id="${esc(item.targetId)}" aria-label="More options">${cardIcons.more}</button>
      </div>
      <p class="up-spot-excerpt">${esc(item.excerpt)}</p>
      <div class="up-spot-foot">
        <div class="up-spot-metrics">
          <span class="up-metric-saves">${ownProfileIcons.bookmarkFill}<span>${esc(item.saves)}</span></span>
          <span class="up-metric-item">${ownProfileIcons.comment}<span>${esc(item.comments)}</span></span>
          <span class="up-metric-item">${ownProfileIcons.eye}<span>${esc(item.views)}</span></span>
        </div>
        <div class="up-spot-ctas">
          <button class="up-stats-btn" type="button" data-action="spot-stats" data-stats="${esc(`${item.views} views · ${item.saves} saves · ${item.comments} comments`)}">${ownProfileIcons.stats}<span>Stats</span></button>
          <button class="up-manage-btn" type="button" data-page="${esc(item.targetPage)}" data-id="${esc(item.targetId)}">${isSavedMode ? 'Open' : 'Manage'}</button>
        </div>
      </div>
    </div>
  </article>`;
}

function profilePage() {
  const stats = state.profile.stats || seed.profile.stats;
  const userCreatedPosts = state.feedPosts
    .filter(post => post.handle === '@you')
    .map(post => ({
      id: post.id,
      category: post.kind === 'spot' ? 'Venues' : 'Secret Sessions',
      badge: 'VERIFIED SPOT',
      time: post.time || 'Just now',
      image: post.image || 'assets/vault-sublevel2.jpg',
      title: post.title || 'Community Spot',
      location: post.location || state.profile.city || 'Brooklyn, NY',
      excerpt: post.body || '',
      saves: String(post.likes || 0),
      comments: String(post.comments || 0),
      views: '124',
      targetPage: 'post',
      targetId: post.id
    }));
  const allOwnCards = [...userCreatedPosts, ...ownProfileSpots];
  const savedCardsFromFeed = state.feedPosts
    .filter(post => post.saved)
    .map(post => ({
      id: `saved-${post.id}`,
      category: 'Venues',
      badge: 'SAVED SPOT',
      time: post.time || 'Saved',
      image: post.image || (post.images && post.images[0]) || 'assets/post-gallery-night.jpg',
      title: post.title || 'Saved Spot',
      location: post.location || 'Community Spot',
      excerpt: post.body || '',
      saves: String(post.likes || 0),
      comments: String(post.comments || 0),
      views: '1.2k',
      targetPage: 'post',
      targetId: post.id
    }));
  const savedCards = savedCardsFromFeed.length ? savedCardsFromFeed : [ownProfileSpots[1], ownProfileSpots[2]];
  const subCategories = ['All Posts', 'Venues', 'Secret Sessions', 'Audio Logs'];
  const activeList = profileTab === 'saved'
    ? savedCards
    : (profileSubCategory === 'All Posts'
      ? allOwnCards
      : allOwnCards.filter(item => item.category === profileSubCategory));
  const myPostsCount = 28 + userCreatedPosts.length;
  const savedCount = 14 + savedCardsFromFeed.length;
  const hasAvatarImg = Boolean(state.profile.avatar);
  const handle = normalizeHandle(state.profile.handle || `@${String(state.profile.name || 'ansh').toLowerCase().split(/\s+/)[0]}.intent`);

  return `<div class="own-profile-screen">
    <header class="up-topbar">
      <button class="up-notif-btn" type="button" data-page="notifications" aria-label="Notifications">
        ${bellIconSvg}
        ${state.notifications.length && state.settings.notifications ? '<span class="up-notif-dot" aria-hidden="true"></span>' : ''}
      </button>
    </header>
    <div class="up-scroll-body">
      <section class="up-header-section">
        <div class="up-identity-row">
          <div class="up-avatar-wrap">
            <div class="up-avatar-circle">${hasAvatarImg ? `<img src="${esc(state.profile.avatar)}" alt="${esc(state.profile.name)}">` : ownProfileIcons.avatarSilhouette}</div>
            ${state.profile.showVerifiedBadge !== false ? `<span class="up-avatar-verified" aria-label="Verified">${ownProfileIcons.check}</span>` : ''}
          </div>
          <div class="up-identity-copy">
            ${state.profile.showDisciplineBadge !== false ? `<span class="up-role-pill"><i></i><span>${esc(String(state.profile.role || 'DESIGNER').toUpperCase())}</span></span>` : ''}
            <h1>${esc(state.profile.name)}</h1>
            <p class="up-handle">${esc(handle)}</p>
          </div>
        </div>
        <p class="up-bio">${esc(state.profile.bio)}</p>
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
        <div class="up-segmented" role="tablist" aria-label="Profile sections">
          <button class="up-seg-btn ${profileTab !== 'saved' ? 'active' : ''}" type="button" data-profile-tab="posts" role="tab" aria-selected="${profileTab !== 'saved'}">
            <span>My Posts</span><em class="${profileTab !== 'saved' ? 'badge-orange' : ''}">${myPostsCount}</em>
          </button>
          <button class="up-seg-btn ${profileTab === 'saved' ? 'active' : ''}" type="button" data-profile-tab="saved" role="tab" aria-selected="${profileTab === 'saved'}">
            <span>Saved</span><em class="${profileTab === 'saved' ? 'badge-orange' : ''}">${savedCount}</em>
          </button>
        </div>
      </section>

      ${profileTab !== 'saved' ? `<nav class="up-subcats" aria-label="Post categories">
        ${subCategories.map(cat => `<button class="up-subcat-pill ${profileSubCategory === cat ? 'active' : ''}" type="button" data-profile-subcat="${esc(cat)}">${esc(cat)}</button>`).join('')}
      </nav>` : ''}

      <div class="up-cards-stack">
        ${activeList.length
          ? activeList.map(item => ownSpotCard(item, profileTab === 'saved')).join('')
          : '<div class="empty">No spots in this category yet.</div>'}
      </div>
    </div>
  </div>`;
}

const editProfileIcons = {
  chevronLeft: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8 10 12.5"/></svg>',
  camera: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5.2A1.4 1.4 0 0 1 3.4 3.8h1.5l1-1.3h4.2l1 1.3h1.5A1.4 1.4 0 0 1 14 5.2v6.6a1.4 1.4 0 0 1-1.4 1.4H3.4A1.4 1.4 0 0 1 2 11.8Z"/><circle cx="8" cy="8.4" r="2.3"/></svg>',
  lock: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="7" rx="1.8"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  chevronDown: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 6.5 8 10l3.5-3.5" fill="none"/></svg>',
  link: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.8 9.2a2.8 2.8 0 0 0 4 0l1.9-1.9a2.8 2.8 0 1 0-4-4l-1 1"/><path d="M9.2 6.8a2.8 2.8 0 0 0-4 0L3.3 8.7a2.8 2.8 0 1 0 4 4l1-1"/></svg>',
  closeSmall: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 3l6 6M9 3 3 9"/></svg>',
  plusSmall: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2v8M2 6h8"/></svg>',
  qrSmall: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2" width="4.5" height="4.5" rx=".8"/><rect x="9.5" y="2" width="4.5" height="4.5" rx=".8"/><rect x="2" y="9.5" width="4.5" height="4.5" rx=".8"/><path d="M9.5 9.5h2v2h-2Zm2.5 2.5h2v2h-2Zm0-2.5h2v1.5h-2Zm-2.5 2.5h1.5v2h-1.5Z" fill="currentColor" stroke="none"/></svg>',
  check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4 6.5 11.7 13 4.8"/></svg>'
};

let editProfileDraftAffiliations = null;
let editProfileDraftVerified = null;
let editProfileDraftShowBadge = null;
let editProfileDraftAvatar = null;
let editProfileDraftFields = null;

let disciplineSearch = '';
let disciplineDraftRole = 'Designer';
let disciplineDraftShowBadge = true;
const disciplineCustomEntries = [];

const disciplineIcons = {
  close: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"/></svg>',
  search: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="7.2" cy="7.2" r="4.8"/><path d="m11 11 3 3"/></svg>',
  compass: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="4.2" r="1.5"/><path d="M9 5.7 5.3 14.5M9 5.7l3.7 8.8M6.6 11.4h4.8"/></svg>',
  cube: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3 6V3.8A.8.8 0 0 1 3.8 3H6M12 3h2.2a.8.8 0 0 1 .8.8V6M15 12v2.2a.8.8 0 0 1-.8.8H12M6 15H3.8a.8.8 0 0 1-.8-.8V12"/><path d="M9 5.3 12.5 7.2v3.6L9 12.7l-3.5-1.9V7.2Z"/><path d="M9 9.1 12.5 7.2M9 9.1 5.5 7.2M9 9.1v3.6"/></svg>',
  sun: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="3"/><path d="M9 2.5v2M9 13.5v2M2.5 9h2M13.5 9h2M4.4 4.4l1.4 1.4M12.2 12.2l1.4 1.4M13.6 4.4l-1.4 1.4M5.8 12.2l-1.4 1.4"/></svg>',
  tools: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M12.8 4.2a2.5 2.5 0 0 0-3.3 3.3l-5 5a1.2 1.2 0 1 0 1.7 1.7l5-5a2.5 2.5 0 0 0 3.3-3.3l-1.4 1.4-1.7-1.7 1.4-1.4Z"/><path d="M4.2 4.2 7 7M11 11l2.8 2.8"/></svg>',
  bars: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="4" y="8.5" width="2.4" height="5.5" rx=".7" fill="currentColor" stroke="none"/><rect x="7.8" y="4.5" width="2.4" height="9.5" rx=".7" fill="currentColor" stroke="none"/><rect x="11.6" y="7" width="2.4" height="7" rx=".7" fill="currentColor" stroke="none"/></svg>',
  wave: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M3.5 8v2M6.2 5.5v7M9 3.5v11M11.8 5.5v7M14.5 8v2"/></svg>',
  spark: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M9 3 10.6 7.4 15 9l-4.4 1.6L9 15l-1.6-4.4L3 9l4.4-1.6Z"/></svg>',
  checkCircle: '<svg viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="8.8"/><path d="M7.4 11.2 9.9 13.7 14.8 8.5"/></svg>',
  radioCircle: '<svg viewBox="0 0 22 22" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="8.8"/></svg>',
  plusCircle: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M9 6v6M6 9h6"/></svg>'
};

const primaryDisciplineRegistry = [
  { id: 'designer', title: 'Designer', subtitle: 'Creative & Architecture • 1.2k verified', icon: 'compass', tone: 'orange' },
  { id: 'scenographer', title: 'Spatial & Stage Scenographer', subtitle: 'Scenic Builds & Physical Immersion • 480 verified', icon: 'cube', tone: 'sky' },
  { id: 'lighting', title: 'Lighting & Visual Designer (LD)', subtitle: 'Lighting Rig, DMX & Visual Engines • 890 verified', icon: 'sun', tone: 'amber' },
  { id: 'rigger', title: 'Master Rigger / Rigging Specialist', subtitle: 'Rigging & Overhead Safety • Certified', icon: 'tools', tone: 'orange' },
  { id: 'foh', title: 'Front-of-House (FOH) Engineer', subtitle: 'Live Audio & System Calibration • 720 verified', icon: 'bars', tone: 'indigo' },
  { id: 'acoustic', title: 'Acoustic Engineer', subtitle: 'RT60 Tuning & Noise Isolation • Verified Member', icon: 'wave', tone: 'teal' }
];

function renderDisciplineCardsMarkup() {
  const allItems = [...primaryDisciplineRegistry, ...disciplineCustomEntries];
  const term = disciplineSearch.trim().toLowerCase();
  const filtered = term
    ? allItems.filter(item => item.title.toLowerCase().includes(term) || item.subtitle.toLowerCase().includes(term))
    : allItems;
  if (!filtered.length) {
    return `<div class="pd-empty">No matching discipline found. Use the link below to add "${esc(disciplineSearch.trim())}" as a custom title.</div>`;
  }
  return filtered.map(item => {
    const selected = item.title.toLowerCase() === String(disciplineDraftRole || '').toLowerCase();
    return `<button class="pd-card ${selected ? 'selected' : ''}" type="button" data-action="select-discipline" data-title="${esc(item.title)}" role="radio" aria-checked="${selected}">
      <span class="pd-card-left">
        <span class="pd-icon-box tone-${esc(item.tone)}" aria-hidden="true">${disciplineIcons[item.icon] || disciplineIcons.spark}</span>
        <span class="pd-card-copy">
          <strong>${esc(item.title)}</strong>
          <small>${esc(item.subtitle)}</small>
        </span>
      </span>
      <span class="pd-radio ${selected ? 'checked' : ''}" aria-hidden="true">${selected ? disciplineIcons.checkCircle : disciplineIcons.radioCircle}</span>
    </button>`;
  }).join('');
}

function primaryDisciplinePage() {
  return `<div class="primary-discipline-screen">
    <header class="pd-topbar">
      <button class="pd-close-btn" type="button" data-action="close-primary-discipline" aria-label="Close Primary Discipline">${disciplineIcons.close}</button>
      <h1>Primary Discipline</h1>
      <button class="pd-save-btn" type="button" data-action="save-primary-discipline">Save</button>
    </header>

    <div class="pd-content">
      <p class="pd-subtitle">Choose the role that best defines your primary expertise and verified authority on Truss.</p>

      <div class="pd-search-wrap">
        <span class="pd-search-icon" aria-hidden="true">${disciplineIcons.search}</span>
        <input id="pd-search" class="pd-search-input" type="search" value="${esc(disciplineSearch)}" placeholder="Search title or discipline..." autocomplete="off">
      </div>

      <div class="pd-toggle-card">
        <div class="pd-toggle-copy">
          <strong>Show discipline badge in intro</strong>
          <small>Displayed directly beside your name in public feeds, verified credits, and node search.</small>
        </div>
        <button class="pd-switch ${disciplineDraftShowBadge ? 'on' : ''}" type="button" role="switch" aria-checked="${disciplineDraftShowBadge}" data-action="toggle-discipline-badge" aria-label="Show discipline badge in intro">
          <span></span>
        </button>
      </div>

      <div class="pd-section-header">
        <span>SUGGESTED DISCIPLINES</span>
        <em>TRUSS REGISTRY</em>
      </div>

      <div class="pd-cards-list" id="pd-cards-list" role="radiogroup" aria-label="Suggested disciplines">
        ${renderDisciplineCardsMarkup()}
      </div>

      <div class="pd-custom-wrap">
        <button class="pd-custom-btn" type="button" data-action="request-custom-discipline">
          <span class="pd-custom-icon" aria-hidden="true">${disciplineIcons.plusCircle}</span>
          <span>Don't see your discipline? Request or enter custom title</span>
        </button>
      </div>
    </div>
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

function editProfilePage() {
  const f = editProfileDraftFields || {};
  const nameVal = f.name !== undefined ? f.name : (state.profile.name || 'Ansh Kapadia');
  const handleBare = (f.handle !== undefined ? f.handle : normalizeHandle(state.profile.handle || '@ansh.intent')).replace(/^@+/, '').toLowerCase();
  const roles = homeFields.filter(item => item !== 'All Spots');
  const currentRole = f.role !== undefined ? f.role : (state.profile.role || 'Designer');
  const roleOptions = roles.some(r => r.toLowerCase() === currentRole.toLowerCase()) ? roles : [currentRole, ...roles];
  const bioVal = String(f.bio !== undefined ? f.bio : (state.profile.bio || ''));
  const cityVal = f.city !== undefined ? f.city : (state.profile.city || 'Greenpoint, Brooklyn • NY');
  const websiteVal = f.website !== undefined ? f.website : (state.profile.website || 'https://intentstudio.design');
  const affiliations = editProfileDraftAffiliations !== null
    ? editProfileDraftAffiliations
    : (Array.isArray(state.profile.affiliations) ? state.profile.affiliations : ['Intent Studio']);
  const verifiedOn = editProfileDraftVerified !== null
    ? editProfileDraftVerified
    : (state.profile.showVerifiedBadge !== false);
  const avatarPreview = editProfileDraftAvatar !== null ? editProfileDraftAvatar : (state.profile.avatar || '');

  return `<div class="edit-profile-screen">
    <header class="ep-topbar">
      <button class="ep-cancel-btn" type="button" data-action="cancel-edit-profile">${editProfileIcons.chevronLeft}<span>Cancel</span></button>
      <h1>Edit Profile</h1>
      <button class="ep-done-btn" type="submit" form="profile-form">Done</button>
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
            <span class="ep-role-dot" aria-hidden="true"></span>
            <span class="ep-role-value">${esc(currentRole.toUpperCase())}</span>
            <span class="ep-select-chevron" aria-hidden="true">${editProfileIcons.chevronDown}</span>
          </button>
          <small class="ep-field-hint">Displayed prominently beside your name in feeds and discovery logs.</small>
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
            <strong>Public Verified Badge</strong>
            <small>Show verified checkmark on discovery feed and posts.</small>
          </div>
          <button class="ep-switch ${verifiedOn ? 'on' : ''}" type="button" role="switch" aria-checked="${verifiedOn}" data-action="toggle-edit-verified" aria-label="Toggle Public Verified Badge">
            <span></span>
          </button>
        </div>

        <div class="ep-passport-row ep-passport-divider">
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

    <div class="ep-bottom-bar">
      <button class="ep-discard-btn" type="button" data-action="cancel-edit-profile">Discard</button>
      <button class="ep-save-btn" type="submit" form="profile-form"><span>Save Changes</span>${editProfileIcons.check}</button>
    </div>
  </div>`;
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
          ${(() => {
            const authorSlug = resolveCrewProfileId(post.author, post.handle);
            const avatarSrc = post.avatar || (post.id === 'fp1' || post.id === 'fp-sid' ? (state.profile.avatar || 'assets/profile.png') : '');
            const inner = `<span class="feed-avatar ${avatarSrc ? 'has-image' : ''}" aria-hidden="true">${avatarSrc ? `<img src="${esc(avatarSrc)}" alt="">` : esc(initials(post.author))}</span>
            <div class="feed-author-copy"><div class="feed-author-name-row"><strong>${esc(post.author)}</strong><span class="feed-verified-badge" aria-label="Verified">${cardIcons.check}</span></div><small>${esc(normalizeHandle(post.handle))} • ${esc(post.time)}</small></div>`;
            return authorSlug
              ? `<button class="feed-author-left feed-author-trigger" type="button" data-page="crew-person" data-id="${esc(authorSlug)}" aria-label="View ${esc(post.author)}'s profile">${inner}</button>`
              : `<div class="feed-author-left">${inner}</div>`;
          })()}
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
    circleContent = `<section class="circle-panel"><div class="circle-section-heading"><div><h2>People in this crew</h2><p>Meet the community organizing this gathering.</p></div><span>${members.length} shown</span></div>${members.map(member => `<div class="circle-member" data-open="crew-person" data-id="${esc(resolveCrewProfileId(member.name) || 'rahul')}" tabindex="0" role="button"><span class="list-avatar">${esc(member.initials)}</span><div><strong>${esc(member.name)}</strong><small>${esc(member.role)} · sample profile</small></div>${member.role === 'Organizer' ? '<span class="organizer-tag">Organizer</span>' : ''}</div>`).join('')}<div class="notice">Member profiles are examples for this local prototype.</div></section>`;
  } else {
    circleContent = `<section class="circle-panel"><div class="circle-section-heading"><div><h2>About this crew</h2><p>What they are creating together</p></div></div><p class="circle-about-copy">${esc(post.body)}</p><div class="circle-info-grid"><div><span>Location</span><strong>${esc(post.location)}</strong></div><div><span>Looking for</span><strong>${roles.map(role => esc(role.title)).join(' · ')}</strong></div></div><div class="organizer-card" data-open="crew-person" data-id="rahul" tabindex="0" role="button"><span class="list-avatar">R</span><div><small>ORGANIZER</small><strong>Rahul</strong><span>Community host · sample profile</span></div><button class="text-action" data-action="message-circle" data-id="${esc(circleId)}">Message</button></div><div class="notice">This crew is a local community preview. Dates, roles, and organizer details are sample content.</div></section>`;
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

const otherProfileIcons = {
  back: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16 10H4m5.5-5.5L4 10l5.5 5.5"/></svg>',
  share: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9.5M6.5 6.5 10 3l3.5 3.5"/><path d="M4.5 11.5v4a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-4"/></svg>',
  check: '<svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1.5 5.2 4.5 8.2 10.5 2"/></svg>',
  userPlus: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="6.5" r="3"/><path d="M2.5 16.5a5.5 5.5 0 0 1 11 0"/><path d="M15.5 6.5v5M13 9h5"/></svg>',
  checkCircle: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="m5.2 8.2 1.9 1.9 3.7-3.9"/></svg>',
  chevronDown: '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.8 6 6.2 10.5 1.8"/></svg>',
  chevronRight: '<svg viewBox="0 0 10 14" aria-hidden="true"><path d="M2.5 2.5 7.5 7l-5 4.5"/></svg>',
  message: '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M15.5 11.5a1.5 1.5 0 0 1-1.5 1.5H5.5L2.5 15.5V4A1.5 1.5 0 0 1 4 2.5h10A1.5 1.5 0 0 1 15.5 4Z"/><path d="M6 6.8h6M6 9.5h4"/></svg>',
  bookmark: '<svg viewBox="0 0 14 16" aria-hidden="true"><path d="M3 2.2A1.2 1.2 0 0 1 4.2 1h5.6A1.2 1.2 0 0 1 11 2.2V14.5l-4-2.8-4 2.8Z"/></svg>',
  heart: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 13.7 2.5 8.6a3.5 3.5 0 0 1 5-4.9L8 4.3l.5-.6a3.5 3.5 0 0 1 5 4.9Z"/></svg>',
  pin: '<svg viewBox="0 0 14 16" aria-hidden="true"><path d="M7 14.5s5-4.1 5-8a5 5 0 1 0-10 0c0 3.9 5 8 5 8Z"/><circle cx="7" cy="6.5" r="1.8"/></svg>',
  doc: '<svg viewBox="0 0 14 16" aria-hidden="true"><path d="M3 1.5h5.5L12 5v9.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1Z"/><path d="M8.5 1.5V5H12M4.5 8.5h5M4.5 11.5h3.5"/></svg>',
  crew: '<svg viewBox="0 0 16 12" aria-hidden="true"><circle cx="5.5" cy="4" r="2.2"/><path d="M1.5 11a4 4 0 0 1 8 0"/><circle cx="11.2" cy="4.5" r="1.8"/><path d="M10.8 11a3.4 3.4 0 0 1 3.7-3"/></svg>',
  seal: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 9.8 3l2.3-.2.8 2.2 2 1.2-.6 2.2.6 2.2-2 1.2-.8 2.2-2.3-.2L8 14.5 6.2 13l-2.3.2-.8-2.2-2-1.2.6-2.2-.6-2.2 2-1.2.8-2.2 2.3.2Z"/><path d="m5.5 8.2 1.7 1.7 3.3-3.5"/></svg>',
  download: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2v7M4.2 6.5 7 9.3l2.8-2.8M2.5 11.5h9"/></svg>',
  diamond: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.5 12.5 7 7 12.5 1.5 7Z"/></svg>'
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
  const isLiked = likedCatalogItems.has(item.id) || (item.likedDefault && !likedCatalogItems.has(`off:${item.id}`));
  const likeCount = item.likes + (likedCatalogItems.has(item.id) && !item.likedDefault ? 1 : 0) - (likedCatalogItems.has(`off:${item.id}`) ? 1 : 0);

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
        <span>${esc(item.footerLeft)}</span>
        <strong>${otherProfileIcons.download}${esc(item.downloads)}</strong>
      </div>
    </article>`;
  }

  if (followedMode && item.variant === 'circle-spot') {
    const badgeHtml = item.badgeTone === 'dark-dot'
      ? `<span class="op-img-badge dark-dot"><i></i>${esc(item.badge)}</span>`
      : item.badgeTone === 'white'
        ? `<span class="op-img-badge white-glass">${esc(item.badge)}</span>`
        : `<span class="op-img-badge dark">${esc(item.badge)}</span>`;
    return `<article class="op-card op-card-circle" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
      <div class="op-card-media ${esc(item.aspect || 'tall')}">
        <img src="${esc(item.image)}" alt="${esc(item.title)}">
        ${badgeHtml}
        ${item.badgeTone !== 'white' ? `<button class="op-card-bookmark dark ${isSaved ? 'saved' : ''}" type="button" data-action="toggle-catalog-save" data-id="${esc(item.id)}" aria-label="Save item">${otherProfileIcons.bookmark}</button>` : ''}
      </div>
      <div class="op-card-body">
        ${item.mutualBadge ? `<div class="op-mutual-badge">${otherProfileIcons.crew}<span>${esc(item.mutualBadge)}</span></div>` : ''}
        ${item.crewStamp ? `<div class="op-crew-stamp">${otherProfileIcons.diamond}<span>${esc(item.crewStamp)}</span></div>` : ''}
        <h3>${esc(item.title)}</h3>
        ${item.subtitle ? `<p class="op-card-sub">${esc(item.subtitle)}</p>` : ''}
        <div class="op-card-foot">
          <span class="op-card-left-metric ${item.leftAccent ? 'accent' : ''}">${esc(item.leftMetric)}</span>
          <button class="op-card-like ${isLiked ? 'liked' : ''}" type="button" data-action="toggle-catalog-like" data-id="${esc(item.id)}" aria-label="Like ${esc(item.title)}">${otherProfileIcons.heart}<span>${likeCount}</span></button>
        </div>
      </div>
    </article>`;
  }

  const badgeHtml = item.badgeTone === 'light-dot'
    ? `<span class="op-img-badge light-dot"><i></i>${esc(item.badge)}</span>`
    : item.badgeTone === 'dark'
      ? `<span class="op-img-badge solid-dark">${esc(item.badge)}</span>`
      : item.badgeTone === 'orange'
        ? `<span class="op-img-badge solid-orange">${esc(item.badge)}</span>`
        : `<span class="op-img-badge light">${esc(item.badge)}</span>`;
  return `<article class="op-card op-card-discover" data-open="${esc(item.targetPage)}" data-id="${esc(item.targetId)}" tabindex="0">
    <div class="op-card-media ${esc(item.aspect || 'tall')}">
      <img src="${esc(item.image)}" alt="${esc(item.title)}">
      ${badgeHtml}
      <button class="op-card-bookmark light ${isSaved ? 'saved' : ''}" type="button" data-action="toggle-catalog-save" data-id="${esc(item.id)}" aria-label="Save item">${otherProfileIcons.bookmark}</button>
      ${item.timePill ? `<span class="op-time-pill">${esc(item.timePill)}</span>` : ''}
    </div>
    ${item.filmstrip ? `<div class="op-filmstrip">${item.filmstrip.map((src, i) => `<img src="${esc(src)}" alt="Frame ${i + 1}">`).join('')}</div>` : ''}
    <div class="op-card-body">
      <h3>${esc(item.title)}</h3>
      ${item.location ? `<p class="op-card-loc ${item.locationOrange ? 'orange-pin' : ''}">${otherProfileIcons.pin}<span>${esc(item.location)}</span></p>` : ''}
      ${item.docLine ? `<p class="op-card-doc">${otherProfileIcons.doc}<span>${esc(item.docLine)}</span></p>` : ''}
      ${item.specLine ? `<p class="op-card-spec-line ${item.specBold ? 'bold' : ''}">${esc(item.specLine)}</p>` : ''}
      ${item.note ? `<p class="op-card-note">${esc(item.note)}</p>` : ''}
      <div class="op-card-foot">
        <button class="op-card-like ${isLiked ? 'liked' : ''}" type="button" data-action="toggle-catalog-like" data-id="${esc(item.id)}" aria-label="Like ${esc(item.title)}">${otherProfileIcons.heart}<span>${likeCount}</span></button>
        <span class="op-card-right-metric ${item.metricAccent ? 'accent' : ''} ${item.metricBold ? 'bold' : ''}">${esc(item.metric)}</span>
      </div>
    </div>
  </article>`;
}

function renderOtherProfilePage(profile) {
  const followed = Boolean(profile.following);
  const stats = profile.stats || { spots: '42', followers: '3.4k', following: '582', mutuals: '21', curated: '18' };
  const filterOptions = followed
    ? [`All (${stats.spots})`, 'Industrial Vaults', 'Stage & Truss', 'Acoustics', 'Load Specs']
    : [`All (${stats.spots})`, 'Industrial Vaults', 'Stage & Truss', 'Lighting Rigs', 'Acoustics'];
  const sourceItems = crewProfileTab === 'curated'
    ? curatedCatalogItems
    : (followed ? followedCatalogItems : unfollowedCatalogItems);
  const filteredItems = crewProfileFilter === 'All'
    ? sourceItems
    : sourceItems.filter(item => item.filter === crewProfileFilter);
  const displayItems = filteredItems.length ? filteredItems : sourceItems;
  const col1 = displayItems.filter((item, idx) => (filteredItems.length === sourceItems.length ? item.col === 0 : idx % 2 === 0));
  const col2 = displayItems.filter((item, idx) => (filteredItems.length === sourceItems.length ? item.col === 1 : idx % 2 === 1));

  return `<div class="other-profile-screen ${followed ? 'is-followed' : 'is-unfollowed'}">
    <header class="op-topbar">
      <div class="op-topbar-left">
        <button class="op-icon-btn" type="button" data-action="back" aria-label="Go back">${otherProfileIcons.back}</button>
        <h1>${esc(profile.name)}</h1>
      </div>
      <button class="op-icon-btn" type="button" data-action="share-other-profile" data-name="${esc(profile.name)}" data-handle="${esc(normalizeHandle(profile.handle))}" data-route="${esc(profile.shareRoute || 'crew-person')}" data-id="${esc(profile.id)}" aria-label="Share profile">${otherProfileIcons.share}</button>
    </header>

    <section class="op-identity">
      <div class="op-user-row">
        <div class="op-avatar-wrap">
          <div class="op-avatar-circle">${profile.avatar ? `<img src="${esc(profile.avatar)}" alt="${esc(profile.name)}">` : `<span>${esc(initials(profile.name))}</span>`}</div>
          <span class="op-verified-badge" aria-label="Verified">${otherProfileIcons.check}</span>
        </div>
        <div class="op-user-meta">
          <span class="op-role-pill"><i></i><span>${esc(String(profile.role || 'DESIGNER').toUpperCase())}</span></span>
          <h2>${esc(profile.name)}</h2>
          <p class="op-handle">${esc(normalizeHandle(profile.handle))}</p>
        </div>
      </div>

      <p class="op-bio">${profile.bioHtml || esc(profile.bio)}</p>

      <div class="op-metrics-card ${followed ? 'four-col' : 'three-col'}">
        <div class="op-metric"><strong>${esc(stats.spots)}</strong><span>Spots</span></div>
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
        <button class="op-follow-pill ${followed ? 'in-circle' : ''}" type="button" data-action="${esc(profile.followAction || 'follow-crew-person')}" data-id="${esc(profile.id)}" aria-pressed="${followed}">
          ${followed
            ? `<span class="op-circle-icon">${otherProfileIcons.checkCircle}</span><span>In Circle</span><span class="op-chevron-down">${otherProfileIcons.chevronDown}</span>`
            : `<span class="op-follow-icon">${otherProfileIcons.userPlus}</span><span>Follow</span>`}
        </button>
        <button class="op-message-pill" type="button" data-action="${esc(profile.messageAction || 'message-crew-person')}" data-id="${esc(profile.id)}">
          ${otherProfileIcons.message}<span>Message</span>
        </button>
      </div>
    </section>

    <section class="op-nav-section">
      <div class="op-segmented" role="tablist" aria-label="Profile catalog views">
        <button class="op-seg-btn ${crewProfileTab === 'catalog' ? 'active' : ''}" type="button" data-crew-profile-tab="catalog" role="tab" aria-selected="${crewProfileTab === 'catalog'}">
          <span>Catalog</span><em class="${crewProfileTab === 'catalog' ? 'badge-active' : ''}">${esc(stats.spots)}</em>
        </button>
        <button class="op-seg-btn ${crewProfileTab === 'curated' ? 'active' : ''}" type="button" data-crew-profile-tab="curated" role="tab" aria-selected="${crewProfileTab === 'curated'}">
          <span>Curated</span><em class="${crewProfileTab === 'curated' ? 'badge-active' : ''}">${esc(stats.curated)}</em>
        </button>
      </div>
      <div class="op-filter-strip" role="group" aria-label="Filter profile items">
        ${filterOptions.map((label, idx) => {
          const key = idx === 0 ? 'All' : label;
          return `<button class="op-filter-pill ${crewProfileFilter === key ? 'active' : ''}" type="button" data-crew-profile-filter="${esc(key)}">${esc(label)}</button>`;
        }).join('')}
      </div>
    </section>

    <section class="op-masonry-section" aria-label="Venue and spec sheet catalog">
      <div class="op-masonry-grid">
        <div class="op-masonry-col">${col1.map(item => renderMasonryCard(item, followed && crewProfileTab === 'catalog')).join('')}</div>
        <div class="op-masonry-col">${col2.map(item => renderMasonryCard(item, followed && crewProfileTab === 'catalog')).join('')}</div>
      </div>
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
  return renderOtherProfilePage({
    id: slug,
    followAction: 'follow-crew-person',
    messageAction: 'message-crew-person',
    shareRoute: 'crew-person',
    name: person.name,
    handle,
    role,
    city,
    avatar: person.image || '',
    bioHtml: person.bioHtml || `${esc(person.bio || sample.bio)} • ${esc(city)}`,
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

const settingsIcons = {
  backArrow: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M13 8H3.5M7.5 4 3.5 8l4 4"/></svg>',
  helpCircle: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M7.9 7.8a2.2 2.2 0 0 1 4.2.7c0 1.4-2.1 1.7-2.1 3"/><circle cx="10" cy="14.4" r=".8" fill="currentColor" stroke="none"/></svg>',
  shieldCheckFill: '<svg viewBox="0 0 18 20" fill="none" aria-hidden="true"><path d="M9 1.5 2.2 4.3v5.2c0 4.4 2.9 7.9 6.8 9 3.9-1.1 6.8-4.6 6.8-9V4.3L9 1.5Z" fill="currentColor"/><path d="M6.2 10.1 8.1 12l3.8-4" stroke="#FBF9F5" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  idBadge: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.2" y="3.5" width="13.6" height="11" rx="2"/><circle cx="6.5" cy="8.4" r="1.5"/><path d="M4.3 12.2c.4-1.2 1.3-1.7 2.2-1.7s1.8.5 2.2 1.7M10.5 7.5h3.2M10.5 10.5h2.5"/></svg>',
  checkCircle: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.4"/><path d="M5.4 8.2 7.2 10l3.5-3.7"/></svg>',
  qrHeading: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2.5" y="2.5" width="5" height="5" rx="1"/><rect x="10.5" y="2.5" width="5" height="5" rx="1"/><rect x="2.5" y="10.5" width="5" height="5" rx="1"/><path d="M10.5 10.5h2v2h-2Zm3 0h2v2h-2Zm-3 3h2v2h-2Zm3 0h2v2h-2Z" fill="currentColor" stroke="none"/></svg>',
  lockSmall: '<svg viewBox="0 0 14 14" fill="none" aria-hidden="true"><rect x="3" y="6.2" width="8" height="5.8" rx="1.4"/><path d="M4.8 6.2V4.6a2.2 2.2 0 0 1 4.4 0v1.6"/></svg>',
  hub: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="2.2" fill="currentColor" stroke="none"/><circle cx="10" cy="3.4" r="1.6" fill="currentColor" stroke="none"/><circle cx="15.8" cy="7.2" r="1.6" fill="currentColor" stroke="none"/><circle cx="14.2" cy="15.4" r="1.6" fill="currentColor" stroke="none"/><circle cx="5.8" cy="15.4" r="1.6" fill="currentColor" stroke="none"/><circle cx="4.2" cy="7.2" r="1.6" fill="currentColor" stroke="none"/><path d="M10 5v3M14.3 8l-2.6 1.2M13.2 14l-2-2.5M6.8 14l2-2.5M5.7 8l2.6 1.2"/></svg>',
  bellActive: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M14.8 8.5a4.8 4.8 0 0 0-9.6 0c0 4.6-2 5.3-2 6.5h13.6c0-1.2-2-1.9-2-6.5Z"/><path d="M8.5 16.8a1.6 1.6 0 0 0 3 0M3.2 5.8A7.5 7.5 0 0 1 5 3.6M16.8 5.8A7.5 7.5 0 0 0 15 3.6"/></svg>',
  warningTriangle: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M8.1 3.3 2.1 13.8a1 1 0 0 0 .9 1.5h12a1 1 0 0 0 .9-1.5L9.9 3.3a1 1 0 0 0-1.8 0Z"/><path d="M9 7.2v3.3"/><circle cx="9" cy="12.7" r=".7" fill="currentColor" stroke="none"/></svg>',
  banknote: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2" y="4.5" width="14" height="9" rx="1.6"/><circle cx="9" cy="9" r="2"/><path d="M4.6 9h.01M13.4 9h.01"/></svg>',
  shieldLockFill: '<svg viewBox="0 0 18 20" fill="none" aria-hidden="true"><path d="M9 1.5 2.2 4.3v5.2c0 4.4 2.9 7.9 6.8 9 3.9-1.1 6.8-4.6 6.8-9V4.3L9 1.5Z" fill="currentColor"/><rect x="6.5" y="9.4" width="5" height="4.2" rx="1" fill="#FBF9F5"/><path d="M7.5 9.4V8.1a1.5 1.5 0 0 1 3 0v1.3" stroke="#FBF9F5" stroke-width="1.3"/></svg>',
  lockOutline: '<svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="4" y="8" width="10" height="7.2" rx="1.8"/><path d="M6.2 8V6.1a2.8 2.8 0 0 1 5.6 0V8"/><circle cx="9" cy="11.5" r=".9" fill="currentColor" stroke="none"/></svg>',
  download: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5v7.5M5 7.2 8 10.2l3-3M2.5 12.8h11"/></svg>',
  shieldFooter: '<svg viewBox="0 0 14 16" fill="none" aria-hidden="true"><path d="M7 1.3 2 3.4v4.1c0 3.3 2.1 6 5 6.9 2.9-.9 5-3.6 5-6.9V3.4L7 1.3Z"/></svg>'
};

function settingsPage() {
  const s = state.settings;
  const tocoVisibility = s.tocoVisibility || 'Circle Only';
  const tocoStatusText = tocoVisibility === 'Public'
    ? 'Current: Public & Open Discovery'
    : tocoVisibility === 'Crew Only'
      ? 'Current: Active Crew & Production Leads'
      : 'Current: Circle & Verified Vendors';
  const callSheetAccess = s.callSheetAccess || 'Any Verified Lead';
  const twoFactorOn = s.twoFactorActive !== false;
  const userAvatar = state.profile.avatar || 'assets/avatar-rohan.jpg';
  const userName = state.profile.name || 'Ansh Kapadia';
  const userRole = state.profile.role || 'Designer';

  const switchBtn = (id, label) => {
    const on = Boolean(s[id]);
    return `<button class="st-switch ${on ? 'on' : ''}" type="button" role="switch" aria-checked="${on}" data-action="toggle-setting" data-id="${esc(id)}" aria-label="${esc(label)}"><span></span></button>`;
  };

  return `<div class="settings-screen">
    <header class="st-topbar">
      <button class="st-back-btn" type="button" data-action="back">${settingsIcons.backArrow}<span>Back to Profile</span></button>
      <button class="st-help-btn" type="button" data-action="settings-help" aria-label="Support and Help Desk">${settingsIcons.helpCircle}</button>
    </header>

    <div class="st-heading">
      <h1>Settings</h1>
      <p>Control your verified production record, venue dock visibility, and telemetry.</p>
    </div>

    <div class="st-sections">
      <section class="st-section">
        <div class="st-sec-head">
          <span class="st-sec-icon orange" aria-hidden="true">${settingsIcons.shieldCheckFill}</span>
          <h2>Verified Identity</h2>
        </div>

        <div class="st-card">
          <div class="st-identity-top">
            <div class="st-identity-left">
              <div class="st-avatar-wrap">
                <img src="${esc(userAvatar)}" alt="${esc(userName)}">
                <span class="st-avatar-check" aria-label="Verified">${ownProfileIcons.check}</span>
              </div>
              <div class="st-identity-meta">
                <strong>${esc(userName)}</strong>
                <span>${esc(userRole)}</span>
                <small>TRUSS-IN-8842</small>
              </div>
            </div>
            <span class="st-phone-pill">+91 98201 XXXXX</span>
          </div>

          <div class="st-digilocker-box">
            <div class="st-digilocker-left">
              <span class="st-digilocker-icon" aria-hidden="true">${settingsIcons.idBadge}</span>
              <div class="st-digilocker-copy">
                <strong>Govt ID &amp; Aadhaar Vault</strong>
                <small>Encrypted on India DigiLocker Bridge</small>
              </div>
            </div>
            <span class="st-approved-badge">${settingsIcons.checkCircle}<span>Approved</span></span>
          </div>
        </div>
      </section>

      <section class="st-section">
        <div class="st-sec-head">
          <span class="st-sec-icon" aria-hidden="true">${settingsIcons.qrHeading}</span>
          <h2>Toco Card &amp; Public ID</h2>
        </div>

        <div class="st-card">
          <div class="st-toco-block">
            <strong class="st-field-label">QR Code &amp; Toco Link Visibility</strong>
            <p class="st-field-desc">Determines who can scan your badge or review live logs during load-in</p>
            <div class="st-seg-row three-col" role="radiogroup" aria-label="QR Code and Toco Link Visibility">
              ${['Public', 'Circle Only', 'Crew Only'].map(opt => `<button class="st-seg-btn ${tocoVisibility === opt ? 'active' : ''}" type="button" role="radio" aria-checked="${tocoVisibility === opt}" data-action="set-toco-visibility" data-value="${esc(opt)}">${esc(opt)}</button>`).join('')}
            </div>
            <div class="st-status-note">${settingsIcons.lockSmall}<span>${esc(tocoStatusText)}</span></div>
          </div>

          <div class="st-toggle-row">
            <div class="st-toggle-copy">
              <strong>Direct Venue Dock Scanner Check-in</strong>
              <small>Enable high-speed gate tablet scans at loading bays without manual log approval</small>
            </div>
            ${switchBtn('dockCheckin', 'Direct Venue Dock Scanner Check-in')}
          </div>

          <div class="st-toggle-row">
            <div class="st-toggle-copy">
              <strong>Display Rigging &amp; Load Cell XP</strong>
              <small>Show audited metric tonnage totals and stage hours on your digital card</small>
            </div>
            ${switchBtn('loadCellXp', 'Display Rigging and Load Cell XP')}
          </div>
        </div>
      </section>

      <section class="st-section">
        <div class="st-sec-head">
          <span class="st-sec-icon" aria-hidden="true">${settingsIcons.hub}</span>
          <h2>Connection Tiers &amp; Access</h2>
        </div>

        <div class="st-card">
          <div class="st-toggle-row first">
            <div class="st-toggle-copy">
              <strong>Strict Tour Verification for Circle</strong>
              <small>Require mutual tour credit or Production Head sign-off before joining your primary network</small>
            </div>
            ${switchBtn('strictTourVerification', 'Strict Tour Verification for Circle')}
          </div>

          <div class="st-callsheet-block">
            <span class="st-callsheet-label">Who can add you to active Call Sheets</span>
            <div class="st-seg-row two-col" role="radiogroup" aria-label="Who can add you to active Call Sheets">
              ${['Circle Only', 'Any Verified Lead'].map(opt => `<button class="st-seg-btn large ${callSheetAccess === opt ? 'active' : ''}" type="button" role="radio" aria-checked="${callSheetAccess === opt}" data-action="set-call-sheet-access" data-value="${esc(opt)}">${esc(opt)}</button>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="st-section">
        <div class="st-sec-head">
          <span class="st-sec-icon" aria-hidden="true">${settingsIcons.bellActive}</span>
          <h2>Dispatch &amp; Alerts</h2>
        </div>

        <div class="st-card compact">
          <div class="st-dispatch-row">
            <div class="st-dispatch-left">
              <span class="st-dispatch-icon orange" aria-hidden="true">${settingsIcons.warningTriangle}</span>
              <div class="st-dispatch-copy">
                <strong>Decibel Spike &amp; Safety Trip Warning</strong>
                <small>Instant haptic feedback above 105 dB</small>
              </div>
            </div>
            ${switchBtn('decibelWarning', 'Decibel Spike and Safety Trip Warning')}
          </div>

          <div class="st-dispatch-row">
            <div class="st-dispatch-left">
              <span class="st-dispatch-icon dark" aria-hidden="true">${settingsIcons.banknote}</span>
              <div class="st-dispatch-copy">
                <strong>Vendor Escrow &amp; Payout Release</strong>
                <small>SMS &amp; push ping for verified settlement</small>
              </div>
            </div>
            ${switchBtn('vendorEscrowPing', 'Vendor Escrow and Payout Release')}
          </div>
        </div>
      </section>

      <section class="st-section">
        <div class="st-sec-head">
          <span class="st-sec-icon" aria-hidden="true">${settingsIcons.shieldLockFill}</span>
          <h2>Security &amp; Records Archive</h2>
        </div>

        <div class="st-card">
          <div class="st-security-row">
            <div class="st-security-left">
              <span class="st-security-icon" aria-hidden="true">${settingsIcons.lockOutline}</span>
              <div class="st-security-copy">
                <strong>Two-Factor Authentication</strong>
                <small>SMS + Authenticator (${twoFactorOn ? 'Active' : 'Paused'})</small>
              </div>
            </div>
            <button class="st-active-btn ${twoFactorOn ? '' : 'paused'}" type="button" data-action="toggle-2fa">${twoFactorOn ? 'Active' : 'Enable'}</button>
          </div>

          <button class="st-export-btn" type="button" data-action="export-rigging-log">
            ${settingsIcons.download}
            <span>Export Work Record &amp; Rigging Log (PDF/Audit CSV)</span>
          </button>

          <div class="st-danger-actions">
            <button class="st-logout-btn" type="button" data-action="logout-terminals">Log Out of All Active On-Site Terminals</button>
            <button class="st-archive-btn" type="button" data-action="archive-rigging-profile">${s.publicProfile ? 'Deactivate or Archive Rigging Profile' : 'Reactivate Rigging Profile'}</button>
          </div>
        </div>
      </section>

      <footer class="st-footer">
        <div class="st-footer-line">${settingsIcons.shieldFooter}<span>Truss India Ops v1.4.2 (Enterprise Build)</span></div>
        <small>Server Node: Mumbai Central (BOM-01)</small>
      </footer>
    </div>
  </div>`;
}

const views = {
  home, fields: fieldsPage, search: discovery, events: eventListing, event: eventDetail, map: mapPage,
  venues: venuesPage, venue: venueDetail, artists: artistsPage, artist: artistDetail,
  messages: messagesPage, conversation: conversationPage, profile: profilePage, post: postPage,
  crews: crewsPage, circle: circlePage, 'crew-person': crewPersonPage, 'ticket-preview': ticketPreviewPage, login: loginPage,
  'edit-profile': editProfilePage, 'primary-discipline': primaryDisciplinePage, create: createHubPage, 'create-event': createEventPage,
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
    } else if (action === 'dismiss-profile-card') {
      state.profileCardDismissed = true;
      if (!save()) return;
      render();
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
    } else if (action === 'share-other-profile') {
      shareCopied = false;
      shareModalProfile = {
        name: actionButton.dataset.name || 'Truss Creator',
        handle: normalizeHandle(actionButton.dataset.handle || `@${String(actionButton.dataset.name || 'creator').toLowerCase().replace(/[^a-z0-9]+/g, '.')}`),
        subtitle: `Share ${actionButton.dataset.name || 'this creator'}'s profile and verified rigging spots with your crew!`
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
    } else if (action === 'open-primary-discipline') {
      syncEditProfileDraftFields();
      disciplineSearch = '';
      disciplineDraftRole = (editProfileDraftFields && editProfileDraftFields.role) || state.profile.role || 'Designer';
      disciplineDraftShowBadge = editProfileDraftShowBadge !== null
        ? editProfileDraftShowBadge
        : (state.profile.showDisciplineBadge !== false);
      go('primary-discipline');
    } else if (action === 'close-primary-discipline') {
      back();
    } else if (action === 'save-primary-discipline') {
      editProfileDraftFields = {
        ...(editProfileDraftFields || {}),
        role: disciplineDraftRole || 'Designer'
      };
      editProfileDraftShowBadge = disciplineDraftShowBadge;
      back();
      toast(`Primary discipline set to ${disciplineDraftRole}`);
    } else if (action === 'select-discipline') {
      disciplineDraftRole = actionButton.dataset.title || 'Designer';
      const list = document.getElementById('pd-cards-list');
      if (list) list.innerHTML = renderDisciplineCardsMarkup();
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
        subtitle: `Share ${draftName}'s profile and verified rigging spots with your crew!`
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
    } else if (action === 'settings-help') {
      toast('Truss Ops Support Desk • 24/7 Venue & DigiLocker Helpline');
    } else if (action === 'set-toco-visibility') {
      const val = actionButton.dataset.value || 'Circle Only';
      state.settings.tocoVisibility = val;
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
      toast('Signed out of all active on-site terminals.');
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
    } else if (action === 'auth-preview') toast('Sign-in is a visual preview only. Continue as guest to use the prototype.');
    else if (action === 'share') {
      if (!state.settings.publicProfile) toast('Profile preview sharing is turned off in Settings.');
      else {
        const ownHandle = normalizeHandle(state.profile.handle || `@${String(state.profile.name || 'ansh').toLowerCase().split(/\s+/)[0]}.intent`);
        shareCopied = false;
        shareModalProfile = {
          name: state.profile.name || 'Ansh Kapadia',
          handle: ownHandle,
          subtitle: `Share ${state.profile.name || 'Ansh Kapadia'}'s profile and verified rigging spots with your crew!`
        };
        render();
      }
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
  } else if (event.target.id === 'message-search') {
    const term = event.target.value.toLowerCase();
    const rows = [...app.querySelectorAll('.conversation-row')];
    rows.forEach(row => {
      row.hidden = !row.innerText.toLowerCase().includes(term);
    });
    document.getElementById('message-empty').hidden = rows.some(row => !row.hidden);
  } else if (event.target.id === 'ep-bio') {
    const counter = document.getElementById('ep-bio-count');
    if (counter) counter.textContent = `${event.target.value.length}/150`;
  } else if (event.target.id === 'pd-search') {
    disciplineSearch = event.target.value;
    const list = document.getElementById('pd-cards-list');
    if (list) list.innerHTML = renderDisciplineCardsMarkup();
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
