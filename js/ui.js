/**
 * js/ui.js — UI primitives: page switching, section switching,
 *             toast notifications, modal open/close, sidebar toggle.
 * Depends on: helpers.js
 */

// ── Page navigation ──
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(`page-${name}`);
  if (page) page.classList.add('active');
  window.scrollTo(0, 0);
}

// ── Section navigation (within the app shell) ──
function showSection(name, navEl) {
  document.querySelectorAll('.main .section').forEach(s => s.classList.remove('active'));
  const sec = ge('sec-' + name);
  if (sec) sec.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (navEl) navEl.classList.add('active');
  renderAll();
  if (name === 'analytics') setTimeout(renderAnalyticsCharts, 80);
  if (name === 'dashboard')  setTimeout(renderDashboardCharts, 80);
  closeSidebar();
}

// ── Sidebar (mobile) ──
function toggleSidebar() {
  const sb  = ge('sidebar');
  const ovl = ge('sidebar-overlay');
  if (!sb) return;
  const open = sb.classList.toggle('mobile-open');
  if (ovl) ovl.style.display = open ? 'block' : 'none';
}

function closeSidebar() {
  const sb  = ge('sidebar');
  const ovl = ge('sidebar-overlay');
  if (sb) sb.classList.remove('mobile-open');
  if (ovl) ovl.style.display = 'none';
}

// ── Toast ──
let toastTimer;
function showToast(msg = 'Done!', icon = '✅') {
  const t = ge('toast');
  if (!t) return;
  ge('toast-msg').textContent  = msg;
  ge('toast-icon').textContent = icon;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ── Modals ──
function openModal(id) {
  refreshModalData();
  const m = ge(id);
  if (m) m.classList.add('open');
}

function closeModal(id) {
  const m = ge(id);
  if (m) m.classList.remove('open');
}

// Close modal when clicking the overlay background
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal(e.target.id);
  }
});

// ── Auth UI helpers ──
function switchAuthTab(tab) {
  ge('auth-login').style.display    = tab === 'login'    ? 'block' : 'none';
  ge('auth-register').style.display = tab === 'register' ? 'block' : 'none';
  ge('tab-login').className    = 'auth-tab' + (tab === 'login'    ? ' active' : '');
  ge('tab-register').className = 'auth-tab' + (tab === 'register' ? ' active' : '');
  clearAuthErrors();
}

function clearAuthErrors() {
  ['login-email','login-password','reg-name','reg-email','reg-password','reg-confirm'].forEach(id => {
    const err   = ge(id + '-err');
    const input = ge(id);
    if (err)   { err.style.display = 'none'; err.textContent = ''; }
    if (input) input.classList.remove('input-error');
  });
}

function showAuthError(fieldId, msg) {
  const errEl   = ge(fieldId + '-err');
  const inputEl = ge(fieldId);
  if (errEl)   { errEl.textContent = msg; errEl.style.display = 'block'; }
  if (inputEl) inputEl.classList.add('input-error');
}
