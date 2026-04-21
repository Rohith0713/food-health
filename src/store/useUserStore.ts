import { create } from 'zustand';

export interface ActivityLog {
  id: string;
  time: string;
  title: string;
  meta: string;
  calories: number;
  protein?: number;
  carbs?: number;
  fats?: number;
}

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserStore {
  user: User | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  activities: ActivityLog[];
  isLogModalOpen: boolean;
  liveBurned: number;
  
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
  fetchActivities: () => Promise<void>;
  
  setLogModalOpen: (isOpen: boolean) => void;
  addActivity: (activity: Omit<ActivityLog, 'id'>) => Promise<void>;
  incrementBurned: () => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isAuthLoading: true,
  activities: [],
  isLogModalOpen: false,
  liveBurned: 0,
  
  checkAuth: async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        set({ user: data.user, isAuthenticated: true, isAuthLoading: false });
        get().fetchActivities();
      } else {
        set({ user: null, isAuthenticated: false, isAuthLoading: false });
      }
    } catch {
      set({ user: null, isAuthenticated: false, isAuthLoading: false });
    }
  },

  logout: async () => {
    await fetch('/api/auth/me', { method: 'POST' });
    set({ user: null, isAuthenticated: false, activities: [] });
  },

  fetchActivities: async () => {
    try {
      const res = await fetch('/api/meals');
      if (res.ok) {
        const meals = await res.json();
        // Convert DB meals to Activity format for UI
        const activities = meals.map((m: any) => ({
          id: m.id,
          time: m.time,
          title: m.title,
          meta: `${m.calories} kcal • Meal`,
          calories: m.calories,
          protein: m.protein,
          carbs: m.carbs,
          fats: m.fats
        }));
        set({ activities });
      }
    } catch (err) {
      console.error(err);
    }
  },

  setLogModalOpen: (isOpen) => set({ isLogModalOpen: isOpen }),
  
  addActivity: async (activity) => {
    try {
      const res = await fetch('/api/meals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(activity)
      });
      if (res.ok) {
        const newMeal = await res.json();
        set((state) => ({ 
          activities: [{
            id: newMeal.id,
            time: newMeal.time,
            title: newMeal.title,
            meta: `${newMeal.calories} kcal • Meal`,
            calories: newMeal.calories,
            protein: newMeal.protein,
            carbs: newMeal.carbs,
            fats: newMeal.fats
          }, ...state.activities],
          isLogModalOpen: false
        }));
      }
    } catch (err) {
      console.error('Failed to add activity', err);
    }
  },
  
  incrementBurned: () => set((state) => ({ liveBurned: state.liveBurned + 1 }))
}));
