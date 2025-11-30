const API_BASE = 'http://localhost:8080/api';

function authHeader() {
  const token = localStorage.getItem('jwt');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
}


async function handleResponse(res) {
  // глобальная обработка ответов если 401 — создаём ошибку с полем status
  if (res.status === 401) {
    const text = await res.text().catch(() => '')
    const err = new Error(text || 'Unauthorized')
    err.status = 401
    throw err
  }
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || 'Network error')
  }
  // Если нет содержимого
  if (res.status === 204) return null
  return res.json()
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return handleResponse(res)
}

export async function register(username, password) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  return handleResponse(res)
}

export async function fetchPoints() {
  const res = await fetch(`${API_BASE}/points`, {
    headers: { 'Content-Type': 'application/json', ...authHeader() }
  })
  return handleResponse(res)
}



export async function submitPoint(x, y, r) {
  const body = { x: Number(x), y: Number(y), r: Number(r) }
  const res = await fetch(`${API_BASE}/points`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(body)
  })
  return handleResponse(res)
}