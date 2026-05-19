import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Problem, UserRole } from '../types';
import { SAMPLE_PROBLEMS } from '../data/sample';

interface AppState {
  // Auth
  role: UserRole;
  login: (username: string, password: string) => boolean;
  logout: () => void;

  // Search & Filter
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedGroup: string | null;
  setSelectedGroup: (g: string | null) => void;

  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;

  // Problems
  problems: Problem[];

  addProblem: (problem: Omit<Problem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProblem: (id: string, problem: Partial<Omit<Problem, 'id' | 'createdAt' | 'updatedAt'>>) => void;
  deleteProblem: (id: string) => void;
  uploadFile: (file: File) => Promise<string>;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth State
      role: 'guest',
      login: (username, password) => {
        // Hardcoded basic auth as requested
        if (username === 'admin' && password === 'admin') {
          set({ role: 'admin' });
          return true;
        }
        if (username === 'root' && password === 'root') {
          set({ role: 'root' });
          return true;
        }
        return false;
      },
      logout: () => set({ role: 'guest' }),

      // Search State
      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),
      selectedGroup: null,
      setSelectedGroup: (g) => set({ selectedGroup: g }),

      // Theme State
      isDarkMode: false,
      toggleDarkMode: () => set((state) => {
        const nextMode = !state.isDarkMode;
        if (nextMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: nextMode };
      }),

      // Problem State
      problems: SAMPLE_PROBLEMS,
      addProblem: (data) => {
        const newProblem: Problem = {
          ...data,
          id: `prob-\${Date.now().toString(36)}`,
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        set((state) => ({ problems: [...state.problems, newProblem] }));
      },
      updateProblem: (id, data) => {
        set((state) => ({
          problems: state.problems.map((p) => 
            p.id === id ? { ...p, ...data, updatedAt: Date.now() } : p
          )
        }));
      },
      deleteProblem: (id) => {
        set((state) => ({
          problems: state.problems.filter((p) => p.id !== id)
        }));
      },
      
      // Fake File Upload (Using Object URLs or Base64 for static demo)
      uploadFile: async (file: File) => {
        // In a real backend, we'd POST the file. 
        // Here we read it to base64 so it persists in localStorage
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      }
    }),
    {
      name: 'archive-oj-storage',
      // only persist problems and role
      partialize: (state) => ({ problems: state.problems, role: state.role, isDarkMode: state.isDarkMode }),
    }
  )
);
