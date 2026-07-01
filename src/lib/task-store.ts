export type TaskStatus = "pending" | "processing" | "completed" | "failed";

export interface Task {
  id: string;
  toolId: string;
  toolName: string;
  toolIcon: string;
  originalName: string;
  status: TaskStatus;
  progress: number;
  originalUrl: string;
  resultUrl?: string;
  createdAt: Date;
  completedAt?: Date;
  error?: string;
  retryCountdown: number; // 秒，倒计时后可重试
  powerCost: number;
}

const tasks: Task[] = [];
const listeners: Set<() => void> = new Set();

function notify() {
  listeners.forEach((fn) => fn());
}

function generateId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

// Countdown timer for retry buttons
setInterval(() => {
  let changed = false;
  for (const t of tasks) {
    if (t.retryCountdown > 0) {
      t.retryCountdown--;
      changed = true;
    }
  }
  if (changed) notify();
}, 1000);

export const taskStore = {
  getAll(): Task[] {
    return [...tasks].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  },

  get(id: string): Task | undefined {
    return tasks.find((t) => t.id === id);
  },

  add(task: Omit<Task, "id" | "createdAt" | "status" | "progress" | "retryCountdown">): Task {
    const newTask: Task = {
      ...task,
      id: generateId(),
      status: "pending",
      progress: 0,
      retryCountdown: 0,
      createdAt: new Date(),
    };
    tasks.push(newTask);
    notify();
    return newTask;
  },

  update(
    id: string,
    patch: Partial<
      Pick<
        Task,
        "status" | "progress" | "resultUrl" | "error" | "completedAt" | "retryCountdown"
      >
    >
  ) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      Object.assign(task, patch);
      notify();
    }
    return task;
  },

  delete(id: string) {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx !== -1) {
      tasks.splice(idx, 1);
      notify();
    }
  },

  deleteMany(ids: string[]) {
    for (const id of ids) {
      const idx = tasks.findIndex((t) => t.id === id);
      if (idx !== -1) tasks.splice(idx, 1);
    }
    notify();
  },

  subscribe(fn: () => void): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};
