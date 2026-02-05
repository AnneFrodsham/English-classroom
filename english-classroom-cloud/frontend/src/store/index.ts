import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { 
  User, 
  ClassroomTask, 
  LLMConfig, 
  ReadingMaterial, 
  WritingTask,
  WritingSubmission,
  StudentInfo 
} from '../types';

// 用户状态
interface UserState {
  user: User | null;
  setUser: (user: User | null) => void;
  isAuthenticated: () => boolean;
}

// 任务状态
interface TaskState {
  tasks: ClassroomTask[];
  currentTask: ClassroomTask | null;
  addTask: (task: ClassroomTask) => void;
  updateTask: (task: ClassroomTask) => void;
  deleteTask: (taskId: string) => void;
  setCurrentTask: (task: ClassroomTask | null) => void;
  publishTask: (taskId: string) => void;
}

// 阅读材料状态
interface ReadingState {
  materials: ReadingMaterial[];
  currentMaterial: ReadingMaterial | null;
  addMaterial: (material: ReadingMaterial) => void;
  setCurrentMaterial: (material: ReadingMaterial | null) => void;
}

// 写作任务状态
interface WritingState {
  tasks: WritingTask[];
  currentTask: WritingTask | null;
  submissions: WritingSubmission[];
  addTask: (task: WritingTask) => void;
  addSubmission: (submission: WritingSubmission) => void;
  setCurrentTask: (task: WritingTask | null) => void;
}

// LLM 配置状态
interface LLMState {
  config: LLMConfig | null;
  setConfig: (config: LLMConfig) => void;
  isConfigured: () => boolean;
}

// 教室会话状态
interface ClassroomState {
  roomId: string | null;
  isConnected: boolean;
  students: StudentInfo[];
  currentTask: ClassroomTask | null;
  submissions: Map<string, any>;
  setRoomId: (roomId: string | null) => void;
  setConnected: (connected: boolean) => void;
  setStudents: (students: StudentInfo[]) => void;
  addStudent: (student: StudentInfo) => void;
  removeStudent: (studentId: string) => void;
  setCurrentTask: (task: ClassroomTask | null) => void;
  addSubmission: (studentId: string, submission: any) => void;
  reset: () => void;
}

// 创建用户 Store
export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      isAuthenticated: () => get().user !== null,
    }),
    {
      name: 'user-storage',
    }
  )
);

// 创建任务 Store
export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      currentTask: null,
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      updateTask: (task) => set((state) => ({
        tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
      })),
      deleteTask: (taskId) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== taskId),
      })),
      setCurrentTask: (task) => set({ currentTask: task }),
      publishTask: (taskId) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, status: 'published' as const, publishedAt: new Date().toISOString() } : t
        ),
      })),
    }),
    {
      name: 'task-storage',
    }
  )
);

// 创建阅读 Store
export const useReadingStore = create<ReadingState>()(
  persist(
    (set) => ({
      materials: [],
      currentMaterial: null,
      addMaterial: (material) => set((state) => ({ materials: [...state.materials, material] })),
      setCurrentMaterial: (material) => set({ currentMaterial: material }),
    }),
    {
      name: 'reading-storage',
    }
  )
);

// 创建写作 Store
export const useWritingStore = create<WritingState>()(
  persist(
    (set) => ({
      tasks: [],
      currentTask: null,
      submissions: [],
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      addSubmission: (submission) => set((state) => ({ submissions: [...state.submissions, submission] })),
      setCurrentTask: (task) => set({ currentTask: task }),
    }),
    {
      name: 'writing-storage',
    }
  )
);

// 创建 LLM Store
export const useLLMStore = create<LLMState>()(
  persist(
    (set, get) => ({
      config: null,
      setConfig: (config) => set({ config }),
      isConfigured: () => get().config !== null && get().config!.apiKey.length > 0,
    }),
    {
      name: 'llm-storage',
    }
  )
);

// 创建教室 Store
export const useClassroomStore = create<ClassroomState>()((set, get) => ({
  roomId: null,
  isConnected: false,
  students: [],
  currentTask: null,
  submissions: new Map(),
  setRoomId: (roomId) => set({ roomId }),
  setConnected: (isConnected) => set({ isConnected }),
  setStudents: (students) => set({ students }),
  addStudent: (student) => set((state) => ({ students: [...state.students, student] })),
  removeStudent: (studentId) => set((state) => ({
    students: state.students.filter((s) => s.id !== studentId),
  })),
  setCurrentTask: (task) => set({ currentTask: task }),
  addSubmission: (studentId, submission) => set((state) => {
    const newSubmissions = new Map(state.submissions);
    newSubmissions.set(studentId, submission);
    return { submissions: newSubmissions };
  }),
  reset: () => set({
    roomId: null,
    isConnected: false,
    students: [],
    currentTask: null,
    submissions: new Map(),
  }),
}));
