'use strict';

/* ============================================================
   TRUSS AUTH SYSTEM — mock authentication + motion
   feature/app-motion-interactions
   ============================================================ */

// ── Auth state ──────────────────────────────────────────────
const authKey = 'truss-auth-v1';
let authState = (() => {
  try { return JSON.parse(localStorage.getItem(authKey) || 'null') || { signedIn: false, user: null }; }
  catch { return { signedIn: false, user: null }; }
})();

function saveAuth() {
  try { localStorage.setItem(authKey, JSON.stringify(authState)); } catch {}
}

// ── Auth screen router ──────────────────────────────────────
let authScreen = 'welcome'; // welcome | login | signup | forgot | success
let authTransitionDir = 'forward'; // forward | back

// ── Splash ──────────────────────────────────────────────────
function initSplash() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  const duration = authState.signedIn ? 900 : 1200;
  setTimeout(() => {
    splash.classList.add('splash-out');
    setTimeout(() => {
      splash.remove();
      if (!authState.signedIn) renderAuth('welcome');
      else { renderApp(); }
    }, 380);
  }, duration);
}

// ── Auth rendering ──────────────────────────────────────────
function renderAuth(screen, dir = 'forward') {
  authScreen = screen;
  authTransitionDir = dir;
  const appEl = document.getElementById('app');
  appEl.innerHTML = '';

  const screens = {
    welcome: authWelcomeScreen,
    login: authLoginScreen,
    signup: authSignupScreen,
    forgot: authForgotScreen,
    success: authSuccessScreen
  };
  const html = (screens[screen] || authWelcomeScreen)();
  appEl.innerHTML = html;
  document.body.dataset.authScreen = screen;
  delete document.body.dataset.screen;

  // Animate in
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    const view = appEl.firstElementChild;
    if (view) {
      const cls = dir === 'back' ? 'slide-right-enter' : (screen === 'welcome' ? 'page-enter' : 'slide-left-enter');
      view.classList.add(cls);
      requestAnimationFrame(() => requestAnimationFrame(() => view.classList.remove(cls)));
    }
  }

  renderDevPanel();
  bindAuthEvents();
}

function renderApp() {
  document.body.removeAttribute('data-auth-screen');
  renderDevPanel();
  render();
}

// ── Mock auth helpers ───────────────────────────────────────
const mockUsers = [{ email: 'demo@truss.app', password: 'truss123', name: 'Demo User', role: 'Designer', city: 'Delhi' }];

function validateEmail(val) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()); }
function validatePassword(val) { return val.length >= 6; }
function validateName(val) { return val.trim().length >= 2; }

function mockLogin(email, password) {
  return new Promise(resolve => {
    setTimeout(() => {
      const found = mockUsers.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!found) return resolve({ ok: false, error: 'No account found with that email.' });
      if (found.password !== password) return resolve({ ok: false, error: 'Incorrect password. Try again.' });
      resolve({ ok: true, user: found });
    }, 1100);
  });
}

function mockSignup(email, name, password) {
  return new Promise(resolve => {
    setTimeout(() => {
      if (mockUsers.some(u => u.email.toLowerCase() === email.trim().toLowerCase())) {
        return resolve({ ok: false, error: 'An account with this email already exists.' });
      }
      const user = { email: email.trim(), password, name: name.trim(), role: 'Designer', city: '' };
      mockUsers.push(user);
      resolve({ ok: true, user });
    }, 1200);
  });
}

function mockForgot(email) {
  return new Promise(resolve => setTimeout(() => resolve({ ok: true }), 900));
}

// ── Auth screen HTML generators ─────────────────────────────
function authWelcomeScreen() {
  return `<div class="auth-screen welcome-screen">
    <div class="welcome-hero">
      <img class="welcome-hero-bg" src="assets/home-feature.png" alt="">
      <div class="welcome-hero-overlay"></div>
      <img class="welcome-hero-logo" src="assets/truss-logo.png" alt="Truss">
      <div class="welcome-hero-copy">
        <h1>Find your people and places.</h1>
        <p>Connect with creators, discover events, and explore the city with your crew.</p>
      </div>
    </div>
    <div class="welcome-actions">
      <button class="primary-button welcome-actions" data-auth-action="go-signup" style="min-height:52px;border-radius:14px;font-size:15px;font-weight:700;">Create account</button>
      <button class="secondary-button" data-auth-action="go-login" style="min-height:52px;border-radius:14px;font-size:15px;font-weight:600;border:1.5px solid #ebe6df;background:transparent;color:#171615;">Sign in</button>
      <button data-auth-action="guest" style="padding:4px 0;border:0;background:transparent;color:#77716c;font-size:13px;text-decoration:underline;text-underline-offset:3px;cursor:pointer;">Continue as guest</button>
      <p class="welcome-legal">By continuing you agree to Truss's Terms of Service and Privacy Policy. This prototype collects no personal data.</p>
    </div>
  </div>`;
}

function authLoginScreen() {
  return `<div class="auth-form-screen">
    <div class="auth-form-header">
      <button class="auth-back-btn" data-auth-action="back" aria-label="Back">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Back
      </button>
    </div>
    <div class="auth-form-body">
      <img class="auth-form-logo" src="assets/truss-logo.png" alt="Truss">
      <h1 class="auth-form-title">Welcome back.</h1>
      <p class="auth-form-subtitle">Sign in to access your spots, crew, and events.</p>
      <form id="auth-login-form" novalidate>
        <div class="auth-field">
          <label for="auth-email">Email</label>
          <input id="auth-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" inputmode="email">
          <span class="auth-field-error" id="auth-email-error"></span>
        </div>
        <div class="auth-field auth-pw-wrap">
          <label for="auth-password">Password</label>
          <input id="auth-password" name="password" type="password" autocomplete="current-password" placeholder="Your password">
          <button type="button" class="auth-pw-toggle" data-auth-action="toggle-pw" data-target="auth-password" aria-label="Show password">
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <span class="auth-field-error" id="auth-password-error"></span>
        </div>
        <div class="auth-forgot"><button type="button" data-auth-action="go-forgot">Forgot password?</button></div>
        <button class="auth-submit" type="submit" id="auth-login-btn">
          <span class="btn-label">Sign in</span>
          <span class="btn-spinner"></span>
        </button>
      </form>
      <div class="auth-link-row">Don't have an account? <button data-auth-action="go-signup">Create one</button></div>
      <div class="auth-notice">Demo credentials — email: <strong>demo@truss.app</strong> · password: <strong>truss123</strong>. No real data is collected.</div>
    </div>
  </div>`;
}

function authSignupScreen() {
  return `<div class="auth-form-screen">
    <div class="auth-form-header">
      <button class="auth-back-btn" data-auth-action="back" aria-label="Back">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Back
      </button>
    </div>
    <div class="auth-form-body">
      <img class="auth-form-logo" src="assets/truss-logo.png" alt="Truss">
      <h1 class="auth-form-title">Create your account.</h1>
      <p class="auth-form-subtitle">Join the Truss community. It only takes a moment.</p>
      <form id="auth-signup-form" novalidate>
        <div class="auth-field">
          <label for="signup-name">Full name</label>
          <input id="signup-name" name="name" type="text" autocomplete="name" placeholder="Your name">
          <span class="auth-field-error" id="signup-name-error"></span>
        </div>
        <div class="auth-field">
          <label for="signup-email">Email</label>
          <input id="signup-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" inputmode="email">
          <span class="auth-field-error" id="signup-email-error"></span>
        </div>
        <div class="auth-field auth-pw-wrap">
          <label for="signup-password">Password <span style="font-weight:400;color:#9e9790">(min 6 characters)</span></label>
          <input id="signup-password" name="password" type="password" autocomplete="new-password" placeholder="Choose a password">
          <button type="button" class="auth-pw-toggle" data-auth-action="toggle-pw" data-target="signup-password" aria-label="Show password">
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
          <span class="auth-field-error" id="signup-password-error"></span>
        </div>
        <button class="auth-submit" type="submit" id="auth-signup-btn">
          <span class="btn-label">Create account</span>
          <span class="btn-spinner"></span>
        </button>
      </form>
      <div class="auth-link-row">Already have an account? <button data-auth-action="go-login">Sign in</button></div>
      <div class="auth-notice">This is a prototype. No real account is created. Email and password are stored only in this browser.</div>
    </div>
  </div>`;
}

function authForgotScreen() {
  return `<div class="auth-form-screen">
    <div class="auth-form-header">
      <button class="auth-back-btn" data-auth-action="back" aria-label="Back">
        <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
        Back
      </button>
    </div>
    <div class="auth-form-body">
      <img class="auth-form-logo" src="assets/truss-logo.png" alt="Truss">
      <h1 class="auth-form-title">Reset password.</h1>
      <p class="auth-form-subtitle">Enter your email and we'll send reset instructions.</p>
      <form id="auth-forgot-form" novalidate>
        <div class="auth-field">
          <label for="forgot-email">Email</label>
          <input id="forgot-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" inputmode="email">
          <span class="auth-field-error" id="forgot-email-error"></span>
        </div>
        <button class="auth-submit" type="submit" id="auth-forgot-btn">
          <span class="btn-label">Send reset link</span>
          <span class="btn-spinner"></span>
        </button>
      </form>
      <div class="auth-link-row">Remembered it? <button data-auth-action="go-login">Back to sign in</button></div>
      <div class="auth-notice">Demo prototype. No email is sent. This simulates the forgot-password flow only.</div>
    </div>
  </div>`;
}

function authSuccessScreen() {
  return `<div class="auth-success-screen">
    <div class="auth-success-icon">✓</div>
    <h1>You're in!</h1>
    <p>Welcome to Truss. Your community is waiting.</p>
    <button class="auth-submit" data-auth-action="enter-app" style="max-width:280px;">
      <span class="btn-label">Go to Truss</span>
    </button>
  </div>`;
}

// ── Inline validation helpers ────────────────────────────────
function showFieldError(inputEl, errorEl, msg) {
  inputEl.classList.add('error');
  errorEl.textContent = msg;
  errorEl.classList.add('show');
}
function clearFieldError(inputEl, errorEl) {
  inputEl.classList.remove('error');
  errorEl.classList.remove('show');
}

// ── Auth event binding ───────────────────────────────────────
function bindAuthEvents() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  // Live validation on blur
  appEl.addEventListener('blur', e => {
    const inp = e.target;
    if (inp.type === 'email') {
      const err = document.getElementById(inp.id + '-error') || inp.parentElement.querySelector('.auth-field-error');
      if (err && inp.value && !validateEmail(inp.value)) showFieldError(inp, err, 'Enter a valid email address.');
      else if (err) clearFieldError(inp, err);
    }
    if (inp.id === 'signup-password' && inp.value && !validatePassword(inp.value)) {
      const err = document.getElementById('signup-password-error');
      if (err) showFieldError(inp, err, 'Password must be at least 6 characters.');
    }
  }, true);

  // Clear errors on input
  appEl.addEventListener('input', e => {
    const inp = e.target;
    if (inp.classList.contains('error')) {
      const err = inp.parentElement.querySelector('.auth-field-error');
      if (err) clearFieldError(inp, err);
    }
  });

  // Click delegation
  appEl.addEventListener('click', async e => {
    const btn = e.target.closest('[data-auth-action]');
    if (!btn) return;
    const action = btn.dataset.authAction;

    if (action === 'go-signup') { renderAuth('signup', 'forward'); return; }
    if (action === 'go-login')  { renderAuth('login',  authScreen === 'signup' ? 'back' : 'forward'); return; }
    if (action === 'go-forgot') { renderAuth('forgot', 'forward'); return; }
    if (action === 'back') {
      const prev = { signup: 'welcome', login: 'welcome', forgot: 'login', success: 'login' };
      renderAuth(prev[authScreen] || 'welcome', 'back'); return;
    }
    if (action === 'guest') {
      authState = { signedIn: false, user: null };
      saveAuth();
      renderApp(); return;
    }
    if (action === 'enter-app') { renderApp(); return; }
    if (action === 'toggle-pw') {
      const target = document.getElementById(btn.dataset.target);
      if (target) target.type = target.type === 'password' ? 'text' : 'password';
      return;
    }
  });

  // Form submissions
  appEl.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;

    if (form.id === 'auth-login-form') {
      const emailEl = document.getElementById('auth-email');
      const pwEl    = document.getElementById('auth-password');
      const emailErr = document.getElementById('auth-email-error');
      const pwErr    = document.getElementById('auth-password-error');
      let valid = true;
      if (!validateEmail(emailEl.value)) { showFieldError(emailEl, emailErr, 'Enter a valid email address.'); valid = false; }
      if (!pwEl.value) { showFieldError(pwEl, pwErr, 'Enter your password.'); valid = false; }
      if (!valid) return;

      const btn = document.getElementById('auth-login-btn');
      btn.classList.add('loading'); btn.disabled = true;
      const result = await mockLogin(emailEl.value, pwEl.value);
      btn.classList.remove('loading'); btn.disabled = false;

      if (!result.ok) { showFieldError(pwEl, pwErr, result.error); return; }
      authState = { signedIn: true, user: result.user };
      saveAuth();
      // Update seed profile name from auth user
      state.profile.name = result.user.name || state.profile.name;
      save();
      renderAuth('success', 'forward');
      return;
    }

    if (form.id === 'auth-signup-form') {
      const nameEl  = document.getElementById('signup-name');
      const emailEl = document.getElementById('signup-email');
      const pwEl    = document.getElementById('signup-password');
      const nameErr  = document.getElementById('signup-name-error');
      const emailErr = document.getElementById('signup-email-error');
      const pwErr    = document.getElementById('signup-password-error');
      let valid = true;
      if (!validateName(nameEl.value))    { showFieldError(nameEl, nameErr, 'Enter your full name.'); valid = false; }
      if (!validateEmail(emailEl.value))  { showFieldError(emailEl, emailErr, 'Enter a valid email address.'); valid = false; }
      if (!validatePassword(pwEl.value))  { showFieldError(pwEl, pwErr, 'Password must be at least 6 characters.'); valid = false; }
      if (!valid) return;

      const btn = document.getElementById('auth-signup-btn');
      btn.classList.add('loading'); btn.disabled = true;
      const result = await mockSignup(emailEl.value, nameEl.value, pwEl.value);
      btn.classList.remove('loading'); btn.disabled = false;

      if (!result.ok) { showFieldError(emailEl, emailErr, result.error); return; }
      authState = { signedIn: true, user: result.user };
      saveAuth();
      state.profile.name = result.user.name || state.profile.name;
      save();
      renderAuth('success', 'forward');
      return;
    }

    if (form.id === 'auth-forgot-form') {
      const emailEl  = document.getElementById('forgot-email');
      const emailErr = document.getElementById('forgot-email-error');
      if (!validateEmail(emailEl.value)) { showFieldError(emailEl, emailErr, 'Enter a valid email address.'); return; }
      const btn = document.getElementById('auth-forgot-btn');
      btn.classList.add('loading'); btn.disabled = true;
      await mockForgot(emailEl.value);
      btn.classList.remove('loading'); btn.disabled = false;
      toast('Reset link sent! (demo — no email delivered)');
      renderAuth('login', 'back');
    }
  });
}

// ── Dev preview panel ────────────────────────────────────────
const DEV_SCREENS = [
  { id: 'splash-preview',  label: 'Splash screen',       tag: 'auth' },
  { id: 'welcome',         label: 'Welcome screen',       tag: 'auth' },
  { id: 'login',           label: 'Login screen',         tag: 'auth' },
  { id: 'signup',          label: 'Signup screen',        tag: 'auth' },
  { id: 'forgot',          label: 'Forgot password',      tag: 'auth' },
  { id: 'success',         label: 'Auth success',         tag: 'auth' },
  { id: 'home',            label: 'Home feed',            tag: 'app'  },
  { id: 'profile',         label: 'Profile',              tag: 'app'  },
  { id: 'crews',           label: 'People & Crew',        tag: 'app'  },
];

function renderDevPanel() {
  const panel = document.getElementById('dev-panel');
  if (!panel) return;
  const currentAuthScreen = document.body.dataset.authScreen || '';
  const currentAppPage = page || '';
  panel.innerHTML = `
    <div class="dev-drawer" id="dev-drawer">
      <div class="dev-drawer-title">🛠 Dev Preview</div>
      ${DEV_SCREENS.map(s => {
        const isActive = s.id === currentAuthScreen || s.id === currentAppPage;
        return `<button class="dev-screen-btn${isActive ? ' active' : ''}" data-dev-screen="${s.id}">${s.label}<span class="dev-tag">${s.tag}</span></button>`;
      }).join('')}
      <button class="dev-reset-btn" id="dev-reset-auth">Reset auth session</button>
    </div>
    <button class="dev-toggle" id="dev-toggle" aria-label="Dev tools" title="Dev tools">🛠</button>`;

  document.getElementById('dev-toggle').addEventListener('click', () => {
    document.getElementById('dev-drawer').classList.toggle('open');
  });
  document.getElementById('dev-reset-auth').addEventListener('click', () => {
    authState = { signedIn: false, user: null };
    saveAuth();
    document.getElementById('dev-drawer').classList.remove('open');
    renderAuth('welcome');
    toast('Auth session reset');
  });
  panel.querySelectorAll('[data-dev-screen]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.devScreen;
      document.getElementById('dev-drawer').classList.remove('open');
      if (target === 'splash-preview') {
        // Re-render splash temporarily
        const splash = document.createElement('div');
        splash.id = 'splash';
        splash.innerHTML = '<img class="splash-logo" src="assets/truss-logo.png" alt="Truss"><span class="splash-tagline">Find your people and places.</span>';
        document.body.appendChild(splash);
        setTimeout(() => { splash.classList.add('splash-out'); setTimeout(() => splash.remove(), 380); }, 1800);
      } else if (['welcome','login','signup','forgot','success'].includes(target)) {
        renderAuth(target);
      } else {
        page = target;
        renderApp();
      }
    });
  });
}

// ── Logout action ────────────────────────────────────────────
// Hooked into the existing settings reset action block below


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
    { id: 'fp1', kind: 'event', audience: 'Designer', author: 'ANSH', handle: '@ANSH.INTENT', time: '18m ago', category: 'FIGCOM', title: 'DESIGNER JAMMING', location: 'Bengaluru, Karnataka · 0.8 mi away', tag: 'CONFERENCE', tags: ['#designer', '#figma', '#conference'], body: 'Had an opportunity to work with figma to organize figcom as an event speaker. Had great experience', likes: 142, comments: 28, liked: false, featured: true, eventId: 'e1' },
    { id: 'fp2', kind: 'crew', audience: 'Manager', author: 'Rahul', handle: '@Rahul.collective', time: '2h ago', title: 'Need crew', location: 'IIT Delhi · Innovation Park Spot', images: ['assets/home-photo-1.png', 'assets/home-photo-2.png', 'assets/home-photo-3.png', 'assets/home-photo-1.png'], body: 'We are organizing a hackathon for designer and for other creative field need designer, speaker,...', likes: 89, comments: 12, liked: false, saved: false, circleId: 'c1' }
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
  version: 3
};

const crewPeople = [
  { name: 'Sid', verified: true, image: 'assets/profile.png' },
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
  state = saved && (saved.version === 2 || saved.version === 3) ? saved : structuredClone(seed);
  state.profile = { ...seed.profile, ...(state.profile || {}) };
  const savedEvents = Array.isArray(state.events) ? state.events : [];
  state.events = seed.events.map(defaultEvent => ({
    ...defaultEvent,
    ...(savedEvents.find(item => item.id === defaultEvent.id) || {})
  })).concat(savedEvents.filter(item => !seed.events.some(defaultEvent => defaultEvent.id === item.id)));
  state.venues = structuredClone(seed.venues);
  state.artists = structuredClone(seed.artists);
  state.feedPosts = Array.isArray(state.feedPosts) ? state.feedPosts : structuredClone(seed.feedPosts);
  seed.feedPosts.forEach(post => {
    if (!state.feedPosts.some(item => item.id === post.id)) state.feedPosts.push(structuredClone(post));
  });
  state.feedPosts.forEach(post => {
    const defaults = seed.feedPosts.find(item => item.id === post.id);
    if (defaults) Object.keys(defaults).forEach(key => { if (post[key] === undefined) post[key] = defaults[key]; });
  });
  state.notifications = Array.isArray(state.notifications) ? state.notifications.map((item, index) => typeof item === 'string' ? { id: `migrated-${index}`, text: item, page: 'notifications' } : item) : [];
  state.recentSearches = Array.isArray(state.recentSearches) ? state.recentSearches : structuredClone(seed.recentSearches);
  state.commentsByPost = { ...seed.commentsByPost, ...(state.commentsByPost || {}) };
  state.reservations = Array.isArray(state.reservations) ? state.reservations : [];
  state.circleMembers = Array.isArray(state.circleMembers) ? state.circleMembers : [];
  state.settings = { ...seed.settings, ...(state.settings || {}) };
  state.following = Array.isArray(state.following) ? state.following : [];
  state.version = 3;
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
  page = historyStack.pop() || 'home';
  render();
  window.scrollTo(0, 0);
}

const header = () => `
  <header class="header">
    <a class="brand" href="#" data-page="home" aria-label="Truss home"><img src="assets/truss-logo.png" alt="Truss"></a>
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

function searchControls() {
  const filters = ['All', 'Events', 'Location', 'Venue', 'Artist'];
  return `<div class="search-controls">
    <form id="search-form" class="search-row">
      <label class="search-box"><span aria-hidden="true">⌕</span><input id="search" type="search" value="${esc(query)}" placeholder="Search spots, artists, venues" aria-label="Search spots, artists, venues"></label>
      <button class="filter-button" type="button" data-action="filters" aria-label="Filter results">☷<i></i></button>
      <button class="search-submit" type="submit" aria-label="Search">→</button>
    </form>
    <div class="chips" role="group" aria-label="Search categories">${filters.map(item => `<button class="chip ${searchCategory === item ? 'active' : ''}" data-search-category="${item}">${item}</button>`).join('')}</div>
  </div>`;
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

function discovery() {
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
    return `${searchControls()}
      <section class="recent-searches"><div class="subsection-heading"><h2>Recent Searches</h2><button data-action="clear-recent-searches">Clear all</button></div><div class="recent-chip-list">${recents || '<p class="muted-copy">Your recent searches will appear here.</p>'}</div></section>
      ${sectionHeading('Featured Artists', 'Creators shaping sound, visuals, and nights', 'View all', 'artists')}
      <div class="artist-list">${landingArtists.length ? landingArtists.slice(0, 3).map(artistRow).join('') : '<div class="empty">No creators match this location.</div>'}</div>
      <button class="crew-discovery-link" data-page="crews"><span class="crew-discovery-icon">♟</span><span><strong>Find your crew</strong><small>Explore community circles and open roles.</small></span><b>→</b></button>
      <button class="hidden-spot" data-action="hidden-spot"><span class="spot-icon">◎</span><span><strong>Found a hidden spot?</strong><small>Create a local spot preview.</small></span><b>+</b></button>
      ${showFilterSheet ? filterSheet() : ''}`;
  }

  return `${searchControls()}${resultHeading}
    <div class="result-tabs" role="group" aria-label="Search result types">
      <button class="${searchType === 'All' ? 'active' : ''}" data-search-type="All">All ${allPeopleCount + allSpotsCount}</button>
      <button class="${searchType === 'People & Crew' ? 'active' : ''}" data-search-type="People &amp; Crew">Artists &amp; Crew ${allPeopleCount}</button>
      <button class="${searchType === 'Spots & Venues' ? 'active' : ''}" data-search-type="Spots &amp; Venues">Spots &amp; Venues ${allSpotsCount}</button>
    </div>
    ${filteredArtists.length ? `${sectionHeading('People & Creators', 'Artists and community members', '', '')}<div class="artist-list">${sortedArtists.map(artistRow).join('')}</div>` : ''}
    ${filteredEvents.length ? `${sectionHeading('Events', 'Upcoming events that match', '', '')}<div class="event-list">${sortedEvents.map(event => eventCard(event)).join('')}</div>` : ''}
    ${filteredVenues.length ? `${sectionHeading('Spots & Venues', 'Places that match your search', '', '')}<div class="venue-list">${sortedVenues.map(venueCard).join('')}</div>` : ''}
    ${resultCount ? '' : '<div class="empty">No matches yet. Try a different name, category, or location.</div>'}
    ${showFilterSheet ? filterSheet() : ''}`;
}

function feedPost(post) {
  const following = state.following.includes(post.author.toLowerCase());
  const gallery = post.kind === 'crew' ? `<div class="feed-gallery">${post.images.slice(0, 4).map((src, index) => `
    <div class="feed-gallery-cell"><img src="${esc(src)}" alt="Crew event photo ${index + 1}" loading="lazy">${index === 3 ? '<span>+4 Photos</span>' : ''}</div>`).join('')}</div>` : `
    <div class="feed-cover">
      <img class="feed-cover-photo" src="${esc(post.image || 'assets/home-feature.png')}" alt="${esc(post.title || 'Community post image')}" loading="lazy">
      <span class="feed-category">${esc(post.category)}</span><button class="feed-star ${post.featured !== false ? 'active' : ''}" data-action="feed-feature" data-id="${esc(post.id)}" aria-label="Featured spot" aria-pressed="${post.featured !== false}">★</button>
      <div class="feed-cover-caption"><strong>${esc(post.title)}</strong><small>⌖ ${esc(post.location)}</small></div><span class="feed-tag">${esc(post.tag)}</span>
    </div>`;
  return `<article class="feed-post" data-open="post" data-id="${esc(post.id)}" tabindex="0" role="article" aria-label="Post by ${esc(post.author)}">
    <div class="feed-author">
      <span class="feed-avatar ${post.kind === 'event' ? 'has-image' : ''}" aria-hidden="true">${post.kind === 'event' ? `<img src="${esc(state.profile.avatar || 'assets/profile.png')}" alt="">` : esc(initials(post.author))}</span>
      <div class="feed-author-copy"><strong>${esc(post.author)} <i>✿</i></strong><small>${esc(post.handle)} · ${esc(post.time)}</small></div>
      ${post.kind === 'crew' ? `<button class="feed-follow ${following ? 'following' : ''}" data-action="feed-follow" data-id="${esc(post.id)}">${following ? 'Following' : 'Follow'}</button>` : '<button class="feed-more" data-action="feed-more" aria-label="More options">···</button>'}
    </div>
    ${post.kind === 'crew' ? `<button class="crew-heading" data-page="circle" data-id="${esc(post.circleId || 'c1')}"><span class="crew-icon">♟</span><span class="crew-heading-copy"><strong>${esc(post.title)}</strong><small>${esc(post.location)}</small></span><span class="chevron">›</span></button>` : ''}
    ${gallery}
    ${post.tags ? `<div class="feed-tags">${post.tags.map(tag => `<span>${esc(tag)}</span>`).join('')}</div>` : ''}
    <p class="feed-copy">${esc(post.body)}</p>
    <div class="feed-actions">
      <button data-action="feed-like" data-id="${esc(post.id)}" aria-label="Like post">${post.liked ? '♥' : '♡'} <span>${post.likes}</span></button>
      <button data-action="feed-comments" data-id="${esc(post.id)}" aria-label="View comments">▱ <span>${post.comments}</span></button>
      <button data-action="feed-share" data-id="${esc(post.id)}" aria-label="Share spot">♧</button>
      ${post.eventId ? `<button class="entry-button" data-action="feed-entry" data-id="${esc(post.id)}">◉ Entry</button>` : `<button class="save-spot ${post.saved ? 'saved' : ''}" data-action="feed-save" data-id="${esc(post.id)}" aria-pressed="${Boolean(post.saved)}">${post.saved ? '★ Saved' : `♧ Save ${post.kind === 'spot' || post.kind === 'crew' ? 'Spot' : 'Post'}`}</button>`}
    </div>
  </article>`;
}

function home() {
  const filters = ['All Spots', 'Manager', 'Anchor', 'Designer'];
  const posts = state.feedPosts.filter(post => homeFilter === 'All Spots' || post.audience === homeFilter);
  return `<div class="home-filter-row"><div class="home-filters">${filters.map(filter => `<button class="home-filter ${homeFilter === filter ? 'active' : ''}" data-home-filter="${filter}">${filter}</button>`).join('')}</div></div>
    <div class="home-feed">${posts.length ? posts.map(feedPost).join('') : `<div class="empty">No ${esc(homeFilter.toLowerCase())} spots yet.<br><button class="inline-action" data-action="${homeFilter === 'Anchor' ? 'create-spot' : 'create-post'}" data-audience="${esc(homeFilter)}">Add the first one</button></div>`}</div>
    <button class="home-cta" data-action="create-spot"><span><strong>Found an undiscovered nook?</strong><small>Add the details to create a local preview.</small></span><b>+ Drop Spot</b></button>`;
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
  return `${backButton('Create')}<div class="page-heading"><h1>Share a post</h1><p>Start a conversation with your community.</p></div>
    <form id="post-form"><div class="field"><label for="post-text">What’s happening?</label><textarea id="post-text" name="body" rows="5" required maxlength="500" placeholder="Share an update, ask for help, or invite people along."></textarea></div>
    <div class="field"><label for="post-audience">Audience</label><select id="post-audience" name="audience"><option ${createAudience === 'Designer' ? 'selected' : ''}>Designer</option><option ${createAudience === 'Manager' ? 'selected' : ''}>Manager</option><option ${createAudience === 'Anchor' ? 'selected' : ''}>Anchor</option></select></div>
    <div class="field"><label for="post-image">Photo (optional)</label><input id="post-image" name="image" type="file" accept="image/*"><small>Image limit: 1.5 MB.</small></div>
    <div class="notice">Local demo post. It will appear in this browser only.</div><button class="primary-button wide" type="submit">Publish preview</button></form>`;
}

function postPage() {
  const post = state.feedPosts.find(item => item.id === selectedId);
  if (!post) return '<div class="empty">This post is no longer available.</div>';
  const comments = state.commentsByPost[post.id] || [];
  return `${backButton('Post')}<div class="post-detail">${feedPost(post)}</div>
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
    <span class="circle-directory-image"><img src="${esc(post.image || 'assets/home-feature.png')}" alt=""><span>♟</span></span>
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
  const details = crewProfileSamples[personIndex % crewProfileSamples.length];
  const personId = `crew-${crewPersonId(person)}`;
  const following = state.following.includes(personId);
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
      <div class="profile-identity">${avatar}<div><span class="badge">${esc(details.role.toUpperCase())}${person.verified ? ' · VERIFIED' : ''}</span><h1>${esc(person.name)}</h1><p>${esc(details.city)}${person.online ? ' · Available now' : ''}</p></div></div>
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
  // Redirect to full auth flow instead of stub
  setTimeout(() => renderAuth('login'), 0);
  return `<div style="display:flex;align-items:center;justify-content:center;min-height:60vh;color:var(--muted)">Loading…</div>`;
}

function notificationsPage() {
  return `${backButton('Notifications')}<div class="page-heading"><h1>Notifications</h1><p>Updates from this local demo.</p></div>
    ${state.notifications.length ? state.notifications.map(item => `<button class="notification-card" data-page="${esc(item.page || 'notifications')}" data-id="${esc(item.targetId || '')}"><span>✦</span><p>${esc(item.text)}</p><small>Sample update</small><b>›</b></button>`).join('') : '<div class="empty">You’re all caught up.</div>'}
    ${state.notifications.length ? '<button class="secondary-button wide" data-action="clear-notifications">Clear notifications</button>' : ''}`;
}

function settingsPage() {
  const toggle = (id, label, detail) => `<button class="settings-toggle" data-action="toggle-setting" data-id="${id}" aria-pressed="${state.settings[id]}"><span><strong>${label}</strong><small>${detail}</small></span><i class="${state.settings[id] ? 'on' : ''}"></i></button>`;
  return `${backButton('Profile')}<div class="page-heading"><h1>Settings</h1><p>Preferences for this browser preview.</p></div>
    <div class="settings-section"><h2>Account</h2><div class="settings-list">${authState.signedIn
      ? `<button data-action="sign-out">Sign out <span>›</span></button>`
      : `<button data-page="login">Sign in / create account <span>›</span></button>`}<button data-page="edit-profile">Edit profile <span>›</span></button><button data-action="share">Share profile preview <span>›</span></button></div></div>
    <div class="settings-section"><h2>Preferences</h2><div class="settings-list">${toggle('notifications', 'Notifications', 'Show sample updates in this browser')}${toggle('publicProfile', 'Public profile preview', 'Controls only this local demo')}${toggle('location', 'Use location', 'No device location is collected')}</div></div>
    <div class="settings-section"><h2>Data</h2><div class="settings-list"><button data-action="reset">Reset demo data <span>›</span></button></div></div>
    <div class="notice">No real account, cloud sync, payment, or location service is connected. Your demo data stays in browser storage.</div>`;
}

const views = {
  home, search: discovery, events: eventListing, event: eventDetail, map: mapPage,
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
    } else if (action === 'feed-entry') {
      const post = state.feedPosts.find(item => item.id === id);
      const event = state.events.find(item => item.id === (post && post.eventId)) || state.events[0];
      go('ticket-preview', event.id);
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
    else if (action === 'clear-recent-searches') { state.recentSearches = []; if (!save()) return; render(); }
    else if (action === 'use-recent') {
      historyStack.push(page);
      page = 'search';
      query = actionButton.dataset.value || '';
      searchCategory = 'All';
      searchType = 'All';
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
    else if (action === 'sign-out') {
      authState = { signedIn: false, user: null };
      saveAuth();
      renderAuth('welcome');
      return;
    else if (action === 'share') {
      if (!state.settings.publicProfile) toast('Profile preview sharing is turned off in Settings.');
      else await shareLink('Truss profile', `Preview ${state.profile.name}'s profile`, shareUrl('profile'));
    } else if (action === 'clear-notifications') { state.notifications = []; if (!save()) return; render(); }
    else if (action === 'reset') {
      if (window.confirm('Reset all Truss demo data in this browser?')) {
        state = structuredClone(seed);
        if (!save()) return;
        page = 'home'; historyStack = []; query = ''; activeFilter = 'All'; searchCategory = 'All'; searchType = 'All'; searchCity = 'All locations'; searchSort = 'Relevance'; homeFilter = 'All Spots'; createAudience = 'Designer'; profileTab = 'activity'; savedTab = 'events'; circleTab = 'overview'; showFilterSheet = false; render();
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

app.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('[data-open]')) {
    event.preventDefault();
    go(event.target.dataset.open, event.target.dataset.id);
  }
});

app.addEventListener('input', event => {
  if (event.target.id === 'search') {
    const position = event.target.selectionStart;
    query = event.target.value;
    render();
    const input = document.getElementById('search');
    input.focus();
    if (position !== null) input.setSelectionRange(position, position);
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

// ── Boot sequence ─────────────────────────────────────────────
const sharedRoute = new URLSearchParams(window.location.hash.slice(1));
const routeFromHash = ['post', 'event', 'venue', 'artist', 'profile', 'circle', 'crews'].find(key => sharedRoute.has(key) || window.location.hash === `#${key}`);
if (routeFromHash && views[routeFromHash]) {
  page = routeFromHash;
  selectedId = sharedRoute.get(routeFromHash) || '';
}

// If arriving via a deep-link hash, skip auth
if (routeFromHash) {
  document.getElementById('splash').remove();
  renderApp();
} else {
  initSplash();
}
if (storageLoadError) setTimeout(() => toast(storageLoadError), 1600);
