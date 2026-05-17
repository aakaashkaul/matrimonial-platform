import { create } from 'zustand';

interface UserProfile {
  fullName: string;
  gender: string;
  dateOfBirth: string;
  religion: string;
  highestEducation: string;
}

interface AuthState {
  token: string | null;
  user: { id: string; email: string; profile: UserProfile } | null;
  setAuth: (token: string, user: any) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('token'),
  user: null,
  setAuth: (token, user) => {
    localStorage.setItem('token', token);
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ token: null, user: null });
  }
}));
