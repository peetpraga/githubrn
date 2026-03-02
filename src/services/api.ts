import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

let API_URL = 'http://192.168.1.100:5000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('userToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const setApiUrl = (url: string) => {
  API_URL = url;
  api.defaults.baseURL = url;
};

export const login = (email: string, password: string) =>
  api.post('/api/auth/login', { email, password });

export const getSteps = (date: string) => api.get(`/api/steps/${date}`);
export const syncSteps = () => api.post('/api/steps/sync', {});
export const getMyPlan = () => api.get('/api/workouts/my-plan');
export const startWorkout = (id: string) => api.post(`/api/workouts/start/${id}`, {});
export const completeWorkout = (id: string) => api.post(`/api/workouts/complete/${id}`, {});
export const getUserProfile = () => api.get('/api/user/profile');
export const updateStepGoal = (step_goal: number) => api.patch('/api/user/step-goal', { step_goal });
export const getAnalyticsSummary = () => api.get('/api/analytics/summary');
export const getWeeklyAnalytics = () => api.get('/api/analytics/weekly');
export const analyzeSteps = (steps: number) => api.post('/api/ai/analyze-steps', { steps });
export const getCommunityFeed = () => api.get('/api/community/feed');
export const postToCommunity = (content: string) => api.post('/api/community/post', { content });
export const likePost = (id: string) => api.post(`/api/community/${id}/like`, {});
export const getMessages = () => api.get('/api/chat/messages');
export const sendMessage = (content: string) => api.post('/api/chat/send', { content });
export const getMyCoach = () => api.get('/api/coaching/my-coach');
export const getAvailableCoaches = () => api.get('/api/coaching/available');
export const getCoachAds = () => api.get('/api/coach/ads/public');
export const clickCoachAd = (id: string) => api.post(`/api/coach/ads/${id}/click`, {});

export default api;
