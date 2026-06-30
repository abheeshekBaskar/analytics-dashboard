import axios from 'axios';

const API_BASE = 'http://localhost:3000';

export async function login(email, password) {
  const res = await axios.post(`${API_BASE}/auth/login`, { email, password });
  return res.data.access_token;
}

export async function getRevenue(token, startDate, endDate) {
  const params = {};
  if (startDate) params.startDate = startDate;
  if (endDate) params.endDate = endDate;
  const res = await axios.get(`${API_BASE}/analytics/revenue`, {
    headers: { Authorization: `Bearer ${token}` },
    params,
  });
  return res.data;
}

export async function getCustomers(token) {
  const res = await axios.get(`${API_BASE}/analytics/customers`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}
