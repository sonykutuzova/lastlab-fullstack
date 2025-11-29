const API_BASE = 'http://localhost:8080/api';

function authHeader() {
  const token = localStorage.getItem('jwt');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function register(username, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchPoints() {
  const res = await fetch(`${API_BASE}/points`, {
    headers: { 'Content-Type': 'application/json', ...authHeader() }
  });
  if (!res.ok) throw new Error('Failed to load points');
  return res.json();
}


export async function submitPoint(x, y, r) {
  const body = { x: Number(x), y: Number(y), r: Number(r) };
  const res = await fetch(`${API_BASE}/points`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || 'Submit failed');
  }
  return res.json();
}