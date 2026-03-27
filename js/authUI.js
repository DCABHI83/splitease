// ============================================================
// MODULE: AuthUI — form handling & validation
// ============================================================

function switchAuthTab(tab) {
  ge('auth-login').style.display    = tab === 'login'    ? 'block' : 'none';
  ge('auth-register').style.display = tab === 'register' ? 'block' : 'none';
  ge('tab-login').className    = 'auth-tab' + (tab === 'login'    ? ' active' : '');
  ge('tab-register').className = 'auth-tab' + (tab === 'register' ? ' active' : '');
  clearAuthErrors();
}

function clearAuthErrors() {
  ['login-email', 'login-password', 'login-general',
   'reg-name', 'reg-email', 'reg-pass', 'reg-confirm', 'reg-general'
  ].forEach(id => {
    const errEl = ge(id + '-err');
    if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
    const inputEl = ge(id);
    if (inputEl && inputEl.classList) inputEl.classList.remove('input-error');
  });
}

function showAuthError(fieldId, msg) {
  const errEl = ge(fieldId + '-err');
  if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
  const inputEl = ge(fieldId);
  if (inputEl && inputEl.classList) inputEl.classList.add('input-error');
}

function doLogin() {
  clearAuthErrors();
  const email    = ge('login-email').value.trim();
  const password = ge('login-password').value;
  let valid = true;
  if (!email)    { showAuthError('login-email',    'Email is required');    valid = false; }
  if (!password) { showAuthError('login-password', 'Password is required'); valid = false; }
  if (!valid) return;

  const result = Auth.login(email, password);
  if (!result.success) {
    showAuthError('login-' + (result.field === 'email' ? 'email' : 'password'), result.msg);
    return;
  }
  launchApp(result.user);
}

function doRegister() {
  clearAuthErrors();
  const name     = ge('reg-name').value.trim();
  const email    = ge('reg-email').value.trim();
  const password = ge('reg-password').value;
  const confirm  = ge('reg-confirm').value;
  const phone    = ge('reg-phone').value.trim();
  let valid = true;

  if (!name)  { showAuthError('reg-name', 'Name is required'); valid = false; }
  if (!email) { showAuthError('reg-email', 'Email is required'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthError('reg-email', 'Enter a valid email'); valid = false; }
  if (!password) { showAuthError('reg-password', 'Password is required'); valid = false; }
  else if (password.length < 6) { showAuthError('reg-password', 'Minimum 6 characters'); valid = false; }
  if (password && confirm !== password) { showAuthError('reg-confirm', 'Passwords do not match'); valid = false; }
  if (!valid) return;

  const result = Auth.register(name, email, password, phone);
  if (!result.success) { showAuthError('reg-' + result.field, result.msg); return; }
  showToast('🎉 Account created! Welcome to SplitEase');
  launchApp(result.user);
}

// ── App boot ───────────────────────────────────────────────
function launchApp(user) {
  showPage('app');
  showSection('dashboard');
  state = AppData.load();
  showPage('app');
  updateSidebarUser(user);
  updateSettingsUser(user);
  renderAll();
  setTimeout(renderDashboardCharts, 120);

  const hour  = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const el    = ge('dash-greeting');
  if (el) el.textContent = `${greet}, ${user.name.split(' ')[0]} 👋`;

  const dateEl = ge('dash-date');
  if (dateEl) dateEl.textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function logout() {
  Object.keys(charts).forEach(k => { try { charts[k].destroy(); } catch (e) {} });
  charts  = {};
  state   = AppData.createEmpty();
  Auth.logout();
  showPage('landing');
}

function updateSidebarUser(user) {
  const el = ge('sidebar-avatar'); if (el) el.textContent = getInitials(user.name);
  const sn = ge('sidebar-name');   if (sn) sn.textContent = user.name;
  const se = ge('sidebar-email');  if (se) se.textContent = user.email;
}

function updateSettingsUser(user) {
  const avatar = ge('settings-avatar');       if (avatar) avatar.textContent = getInitials(user.name);
  const snd    = ge('settings-name-display'); if (snd) snd.textContent = user.name;
  const sed    = ge('settings-email-display');if (sed) sed.textContent = user.email;
  const pn     = ge('profile-name');          if (pn)  pn.value  = user.name;
  const pe     = ge('profile-email');         if (pe)  pe.value  = user.email;
  const pp     = ge('profile-phone');         if (pp)  pp.value  = user.phone || '';
}
