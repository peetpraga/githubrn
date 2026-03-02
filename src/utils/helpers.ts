import dayjs from 'dayjs';

export const getGreeting = () => {
  const hour = dayjs().hour();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

export const formatDate = (date: string) => dayjs(date).format('MMM DD');
export const getProgress = (current: number, goal: number) => Math.min(100, Math.round((current / goal) * 100));
export const formatNumber = (num: number) => num.toLocaleString();
export const getTodayDate = () => dayjs().format('YYYY-MM-DD');
export const getDayName = () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayjs().day()];
};
