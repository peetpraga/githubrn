export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  steps: number;
  step_goal: number;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  sessions: WorkoutSession[];
}

export interface WorkoutSession {
  id: string;
  name: string;
  day: string;
  duration: number;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface Community {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: string;
}

export interface Coach {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  specialty: string;
  price: number;
}

export interface CoachAd {
  id: string;
  title: string;
  description: string;
  coach_name: string;
  coach_avatar?: string;
  specialty: string;
}

export interface MyPlan {
  workout?: Workout;
  nutrition?: { meals: Meal[] };
}

export interface Meal {
  id: string;
  name: string;
  foods: string;
  calories: number;
}

export interface LoginResponse {
  token: string;
  user: User;
}
