export type ColumnType = 'todo' | 'progress' | 'done';

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: string; // Ej: "Mindfulness", "Code", "Work"
}

export interface Board {
  todo: Task[];
  progress: Task[];
  done: Task[];
}