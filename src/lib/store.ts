import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: string;
  credits: number;
  plan: string;
  image: string | null;
}

export interface Project {
  id: string;
  name: string;
  description: string | null;
  prompt: string;
  status: string;
  framework: string;
  files: GeneratedFile[];
  createdAt: string;
}

export interface GeneratedFile {
  id: string;
  path: string;
  content: string;
  language: string;
}

export interface UsageLog {
  id: string;
  action: string;
  creditsUsed: number;
  model: string | null;
  createdAt: string;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
  
  // UI State
  currentPage: 'landing' | 'dashboard' | 'editor' | 'pricing' | 'settings' | 'admin' | 'billing';
  setCurrentPage: (page: AppState['currentPage']) => void;
  
  // Projects
  projects: Project[];
  currentProject: Project | null;
  setProjects: (projects: Project[]) => void;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Editor
  selectedFile: GeneratedFile | null;
  setSelectedFile: (file: GeneratedFile | null) => void;
  
  // Generation
  isGenerating: boolean;
  generationProgress: number;
  generationLogs: string[];
  setIsGenerating: (isGenerating: boolean) => void;
  setGenerationProgress: (progress: number) => void;
  addGenerationLog: (log: string) => void;
  clearGenerationLogs: () => void;
  
  // Theme
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false, currentProject: null, projects: [] }),
      
      // UI State
      currentPage: 'landing',
      setCurrentPage: (currentPage) => set({ currentPage }),
      
      // Projects
      projects: [],
      currentProject: null,
      setProjects: (projects) => set({ projects }),
      setCurrentProject: (currentProject) => set({ currentProject }),
      addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
      updateProject: (id, updates) => set((state) => ({
        projects: state.projects.map((p) => p.id === id ? { ...p, ...updates } : p),
        currentProject: state.currentProject?.id === id ? { ...state.currentProject, ...updates } : state.currentProject
      })),
      deleteProject: (id) => set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject
      })),
      
      // Editor
      selectedFile: null,
      setSelectedFile: (selectedFile) => set({ selectedFile }),
      
      // Generation
      isGenerating: false,
      generationProgress: 0,
      generationLogs: [],
      setIsGenerating: (isGenerating) => set({ isGenerating }),
      setGenerationProgress: (generationProgress) => set({ generationProgress }),
      addGenerationLog: (log) => set((state) => ({ generationLogs: [...state.generationLogs, log] })),
      clearGenerationLogs: () => set({ generationLogs: [] }),
      
      // Theme
      theme: 'dark',
      toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    }),
    {
      name: 'ai-builder-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated, theme: state.theme }),
    }
  )
);
