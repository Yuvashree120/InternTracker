import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// Attach JWT token to every request automatically
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user?.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getProfile = () => API.get('/auth/profile');
export const updateProfile = (data) => API.put('/auth/profile', data);

// Internships
export const getInternships = (params) => API.get('/internships', { params });
export const getInternshipById = (id) => API.get(`/internships/${id}`);
export const bookmarkInternship = (id) => API.post(`/internships/bookmark/${id}`);
export const getBookmarks = () => API.get('/internships/bookmarks');
export const getRecommendations = () => API.get('/internships/recommendations');

// Applications
export const addApplication = (data) => API.post('/applications', data);
export const getMyApplications = () => API.get('/applications');
export const updateAppStatus = (id, status) => API.put(`/applications/${id}/status`, { status });
export const deleteApplication = (id) => API.delete(`/applications/${id}`);
export const getAnalytics = () => API.get('/applications/analytics');

// Resumes
export const uploadResume = (formData) =>
  API.post('/resumes/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getResumes = () => API.get('/resumes');
export const deleteResume = (id) => API.delete(`/resumes/${id}`);

// Notifications
export const getNotifications = () => API.get('/notifications');
export const getNotificationById = (id) => API.get(`/notifications/${id}`);
export const markRead = (id) => API.put(`/notifications/${id}/read`);
export const markAllRead = () => API.put('/notifications/read-all');
