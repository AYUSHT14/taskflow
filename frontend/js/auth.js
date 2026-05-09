// =============================================
//  Shared API + Auth Utilities
// =============================================

// Uses window.BACKEND_URL from config.js (set to Railway URL in production)
const API = window.BACKEND_URL || '';

async function apiRequest(url, method = 'GET', body = null) {
  const token = localStorage.getItem('token');
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(API + url, opts);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

function getUser() {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
}

function isAdmin() { return getUser()?.role === 'admin'; }

function requireAuth() {
  if (!localStorage.getItem('token')) { window.location.href = '/index.html'; return false; }
  return true;
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/index.html';
}

function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container') || createToastContainer();
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span> ${msg}`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

function createToastContainer() {
  const c = document.createElement('div');
  c.id = 'toast-container'; c.className = 'toast-container';
  document.body.appendChild(c); return c;
}

function formatDate(d) {
  if (!d) return '—';
  const date = new Date(d);
  return date.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });
}

function isOverdue(d) { return d && new Date(d) < new Date() && new Date(d).toDateString() !== new Date().toDateString(); }

function initSidebar() {
  const user = getUser();
  if (!user) return;
  const el = document.getElementById('sidebar-name');
  const er = document.getElementById('sidebar-role');
  const ea = document.getElementById('sidebar-avatar');
  if (el) el.textContent = user.name;
  if (er) er.textContent = user.role;
  if (ea) ea.textContent = user.name[0].toUpperCase();

  // highlight active nav
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-item').forEach(n => {
    if (n.dataset.page && path.includes(n.dataset.page)) n.classList.add('active');
  });

  // mobile toggle
  const toggle = document.getElementById('menu-toggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
}

function setLoading(btn, loading) {
  btn.disabled = loading;
  const t = btn.querySelector('.btn-text');
  const l = btn.querySelector('.btn-loader');
  if (t) t.classList.toggle('hidden', loading);
  if (l) l.classList.toggle('hidden', !loading);
}

function avatarInitials(name) { return name ? name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2) : '?'; }
