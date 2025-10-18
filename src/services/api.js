import axios from 'axios';

const rawBase = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const trimmedBase = rawBase.replace(/\/$/, '');
const API_BASE = trimmedBase.endsWith('/api') ? trimmedBase : `${trimmedBase}/api`;

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

const unwrap = (response) => {
  const body = response?.data;
  if (body && typeof body === 'object' && 'data' in body) {
    return body.data;
  }
  return body;
};

export const createProfile = async (payload) => {
  const res = await api.post('/profiles', payload);
  return unwrap(res);
};

export const getProfiles = async () => {
  const res = await api.get('/profiles');
  return unwrap(res);
};

export const updateProfile = async (id, payload) => {
  const res = await api.patch(`/profiles/${id}`, payload);
  return unwrap(res);
};

export const createEvent = async (payload) => {
  const res = await api.post('/events', payload);
  return unwrap(res);
};

export const getEvents = async (profileId) => {
  const res = await api.get(`/events${profileId ? `?profile=${profileId}` : ''}`);
  return unwrap(res);
};

export const getEvent = async (id) => {
  const res = await api.get(`/events/${id}`);
  return unwrap(res);
};

export const updateEvent = async (id, payload) => {
  const res = await api.patch(`/events/${id}`, payload);
  return unwrap(res);
};

export const getEventLogs = async (id, profileId) => {
  const res = await api.get(`/events/${id}/logs${profileId ? `?profile=${profileId}` : ''}`);
  return unwrap(res);
};

export default api;