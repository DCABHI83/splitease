/**
 * js/state.js — Global application state + AppData manager
 * Depends on: storage.js, auth.js
 */

const AppData = {
  createEmpty() {
    return {
      friends: [],
      expenses: [],
      groups: [],
      reminders: [],
      budget: {
        total: 0,
        categories: { food: 0, travel: 0, rent: 0, entertainment: 0, utilities: 0, other: 0 },
      },
      splitType: 'equal',
      nextId: 1,
      addMemberTargetGroup: null,
      profile: { currency: 'INR' },
    };
  },

  load() {
    const user = Auth.currentUser();
    if (!user) return this.createEmpty();
    return Storage.getUserData(user.id) || this.createEmpty();
  },

  save() {
    const user = Auth.currentUser();
    if (user) Storage.saveUserData(user.id, state);
  },
};

// ── Global mutable state ──
let state        = AppData.createEmpty();
let charts       = {};
let expenseFilter = 'all';
let expenseSearch = '';
let settleTarget  = null;
