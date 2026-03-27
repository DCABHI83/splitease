/**
 * js/storage.js — localStorage helpers
 * All raw localStorage access is centralised here.
 */

const Storage = {
  USERS_KEY:   'splitease_users',
  SESSION_KEY: 'splitease_session',

  dataKey(userId) { return `splitease_data_${userId}`; },

  getUsers()       { try { return JSON.parse(localStorage.getItem(this.USERS_KEY)) || []; } catch { return []; } },
  saveUsers(users) { localStorage.setItem(this.USERS_KEY, JSON.stringify(users)); },

  getCurrentUser()       { try { return JSON.parse(localStorage.getItem(this.SESSION_KEY)); } catch { return null; } },
  setCurrentUser(user)   { localStorage.setItem(this.SESSION_KEY, JSON.stringify(user)); },
  clearSession()         { localStorage.removeItem(this.SESSION_KEY); },

  getUserData(userId)         { try { return JSON.parse(localStorage.getItem(this.dataKey(userId))); } catch { return null; } },
  saveUserData(userId, data)  { localStorage.setItem(this.dataKey(userId), JSON.stringify(data)); },
  removeUserData(userId)      { localStorage.removeItem(this.dataKey(userId)); },
};
