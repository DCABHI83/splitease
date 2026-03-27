/**
 * js/helpers.js — Pure utility functions + constants
 * No side effects, no DOM reads/writes.
 */

// ── Avatar palette ──
const avatarBgs    = ['rgba(110,231,183,0.2)','rgba(129,140,248,0.2)','rgba(251,146,60,0.2)','rgba(248,113,113,0.2)','rgba(56,189,248,0.2)','rgba(167,139,250,0.2)'];
const avatarColors = ['#6ee7b7','#818cf8','#fb923c','#f87171','#38bdf8','#a78bfa'];

// ── Category map ──
const catMap = {
  food:          { icon: '🍔', color: 'rgba(251,146,60,0.15)',  text: '#fb923c', label: 'Food' },
  travel:        { icon: '✈️', color: 'rgba(56,189,248,0.15)',  text: '#38bdf8', label: 'Travel' },
  rent:          { icon: '🏠', color: 'rgba(129,140,248,0.15)', text: '#818cf8', label: 'Rent' },
  entertainment: { icon: '🎬', color: 'rgba(167,139,250,0.15)', text: '#a78bfa', label: 'Entertainment' },
  utilities:     { icon: '💡', color: 'rgba(251,191,36,0.15)',  text: '#fbbf24', label: 'Utilities' },
  other:         { icon: '📦', color: 'rgba(107,114,128,0.15)', text: '#9ca3af', label: 'Other' },
};

const CHART_COLORS = ['#6ee7b7','#818cf8','#fb923c','#f87171','#38bdf8','#a78bfa','#fbbf24'];

// ── Helper functions ──
const Helpers = {
  getInitials: n => n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
  getFriend:   id => state.friends.find(f => f.id == id),
  formatINR:   n  => '₹' + Number(n).toLocaleString('en-IN'),
  today:       ()  => new Date().toISOString().split('T')[0],
  dateStr:     d   => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
  ge:          id  => document.getElementById(id),

  nextId() {
    const id = state.nextId || 1;
    state.nextId = id + 1;
    return id;
  },

  avatarEl(f, size = 38) {
    const bg  = avatarBgs[f.color % avatarBgs.length];
    const clr = avatarColors[f.color % avatarColors.length];
    return `<div class="avatar" style="background:${bg};color:${clr};width:${size}px;height:${size}px;font-size:${size < 40 ? 13 : 16}px">${f.initials}</div>`;
  },

  monthlySpent() {
    return state.expenses.filter(e => e.paidBy === 'me').reduce((s, e) => s + e.amount, 0);
  },

  catSpent() {
    const cs = {};
    state.expenses.filter(e => e.paidBy === 'me').forEach(e => { cs[e.category] = (cs[e.category] || 0) + e.amount; });
    return cs;
  },
};

// Convenience shorthands used across modules
const ge         = id  => document.getElementById(id);
const getFriend  = id  => state.friends.find(f => f.id == id);
const formatINR  = n   => '₹' + Number(n).toLocaleString('en-IN');
const today      = ()  => new Date().toISOString().split('T')[0];
const dateStr    = d   => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const getInitials= n   => n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
const monthlySpent = () => state.expenses.filter(e => e.paidBy === 'me').reduce((s, e) => s + e.amount, 0);
const catSpent   = ()  => {
  const cs = {};
  state.expenses.filter(e => e.paidBy === 'me').forEach(e => { cs[e.category] = (cs[e.category] || 0) + e.amount; });
  return cs;
};
const avatarEl   = (f, size = 38) => {
  const bg  = avatarBgs[f.color % avatarBgs.length];
  const clr = avatarColors[f.color % avatarColors.length];
  return `<div class="avatar" style="background:${bg};color:${clr};width:${size}px;height:${size}px;font-size:${size < 40 ? 13 : 16}px">${f.initials}</div>`;
};
const nextId = () => { const id = state.nextId || 1; state.nextId = id + 1; return id; };
