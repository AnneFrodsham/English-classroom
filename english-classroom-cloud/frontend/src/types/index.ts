// 用户角色
export type UserRole = 'teacher' | 'student';

// 用户
export interface User {
  id: string;
  name: string;
  role: UserRole;
  roomId: string;
}

// 阅读材料
export interface ReadingMaterial {
  id: string;
  title: string;
  content: string;
  difficulty: 'easy' | 'medium' | 'hard';
  wordCount: number;
  vocabulary: VocabularyItem[];
  questions: Question[];
  mindMap?: MindMap;
  table?: ReadingTable;
}

// 词汇
export interface VocabularyItem {
  word: string;
  phonetic?: string;
  meaning: string;
  example?: string;
}

// 问题
export interface Question {
  id: string;
  type: 'comprehension' | 'vocabulary' | 'inference' | 'opinion';
  question: string;
  hint?: string;
}

// 思维导图
export interface MindMap {
  id: string;
  title: string;
  nodes: MindMapNode[];
  edges: MindMapEdge[];
}

export interface MindMapNode {
  id: string;
  label: string;
  x?: number;
  y?: number;
  type?: 'root' | 'branch' | 'leaf';
}

export interface MindMapEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

// 阅读表格
export interface ReadingTable {
  id: string;
  title: string;
  headers: string[];
  rows: TableRow[];
  studentAnswers?: string[][];
}

export interface TableRow {
  id: string;
  cells: string[];
}

// 写作任务
export interface WritingTask {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  wordLimit: { min: number; max: number };
  rubric: RubricItem[];
  sampleEssay?: string;
}

// 评分标准
export interface RubricItem {
  criterion: string;
  maxScore: number;
  description: string;
}

// 作文提交
export interface WritingSubmission {
  id: string;
  taskId: string;
  studentId: string;
  studentName: string;
  content: string;
  wordCount: number;
  submittedAt: string;
  feedback?: WritingFeedback;
}

// 写作反馈
export interface WritingFeedback {
  score: number;
  overallComment: string;
  suggestions: string[];
  grammarIssues: GrammarIssue[];
  vocabularySuggestions: string[];
  structureAnalysis: string;
}

// 语法问题
export interface GrammarIssue {
  type: 'grammar' | 'spelling' | 'punctuation' | 'word-choice';
  original: string;
  suggestion: string;
  explanation: string;
}

// 课堂任务
export interface ClassroomTask {
  id: string;
  title: string;
  description: string;
  readingMaterial?: ReadingMaterial;
  writingTask?: WritingTask;
  status: 'draft' | 'published' | 'completed';
  publishedAt?: string;
  deadline?: string;
}

// 学生提交
export interface StudentSubmission {
  studentId: string;
  studentName: string;
  readingAnswers?: Record<string, string>;
  mindMapAnswers?: MindMapNode[];
  tableAnswers?: string[][];
  writingContent?: string;
  submittedAt: string;
  status: 'in-progress' | 'submitted' | 'graded';
}

// LLM 配置
export interface LLMConfig {
  provider: 'openai' | 'deepseek' | 'gemma3' | 'qwen';
  model: string;
  apiKey: string;
  apiUrl?: string;
  temperature?: number;
  maxTokens?: number;
}

// 房间状态
export interface RoomState {
  id: string;
  teacher: { id: string; name: string } | null;
  students: StudentInfo[];
  currentTask: ClassroomTask | null;
  submissionCount: number;
}

export interface StudentInfo {
  id: string;
  name: string;
  joinedAt: number;
  status: 'online' | 'offline';
}

// 教室会话
export interface ClassroomSession {
  roomId: string;
  user: User;
  isConnected: boolean;
  students: StudentInfo[];
  currentTask: ClassroomTask | null;
}
