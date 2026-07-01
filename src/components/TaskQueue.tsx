"use client";

import { useState, useEffect } from "react";
import {
  Download, Trash2, RefreshCw, Clock, CheckCircle2,
  XCircle, Loader2, FileWarning, RotateCcw, Zap,
} from "lucide-react";
import { taskStore, type Task, type TaskStatus } from "@/lib/task-store";
import { cn, formatTime } from "@/lib/utils";

const statusConfig: Record<TaskStatus, { icon: React.ReactNode; label: string; color: string; bg: string }> = {
  pending: {
    icon: <Clock size={14} />, label: "等待中", color: "text-gray-500", bg: "bg-gray-50",
  },
  processing: {
    icon: <Loader2 size={14} className="animate-spin" />, label: "处理中", color: "text-blue-600", bg: "bg-blue-50",
  },
  completed: {
    icon: <CheckCircle2 size={14} />, label: "已完成", color: "text-green-600", bg: "bg-green-50",
  },
  failed: {
    icon: <XCircle size={14} />, label: "失败", color: "text-red-600", bg: "bg-red-50",
  },
};

interface Props {
  onRetry?: (task: Task) => void;
}

export function TaskQueue({ onRetry }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    setTasks(taskStore.getAll());
    return taskStore.subscribe(() => setTasks(taskStore.getAll()));
  }, []);

  const hasCompleted = tasks.some((t) => t.status === "completed");
  const hasFinished = tasks.some(
    (t) => t.status === "completed" || t.status === "failed"
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleBatchDownload = () => {
    const toDownload = tasks.filter(
      (t) => selectedIds.has(t.id) && t.status === "completed" && t.resultUrl
    );
    toDownload.forEach((t) => {
      const a = document.createElement("a");
      a.href = t.resultUrl!;
      a.download = `processed_${t.originalName}`;
      a.click();
    });
  };

  const handleBatchDelete = () => {
    taskStore.deleteMany(Array.from(selectedIds));
    setSelectedIds(new Set());
  };

  return (
    <div className="flex h-full flex-col rounded-lg bg-white shadow-md">
      {/* Header */}
      <div className="flex-shrink-0 border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">任务队列</h2>
          <div className="flex items-center gap-1.5">
            <button
              disabled={!hasCompleted}
              onClick={handleBatchDownload}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition flex items-center gap-1",
                hasCompleted
                  ? "bg-amber-500 text-white hover:bg-amber-600"
                  : "cursor-not-allowed bg-gray-100 text-gray-400"
              )}
              title="批量下载所有已完成任务"
            >
              <Download size={12} />
              批量下载
            </button>
            <button
              disabled={!hasFinished}
              onClick={handleBatchDelete}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition flex items-center gap-1",
                hasFinished
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "cursor-not-allowed bg-gray-100 text-gray-400"
              )}
              title="批量删除"
            >
              <Trash2 size={12} />
              批量删除
            </button>
            <button
              onClick={() => setTasks(taskStore.getAll())}
              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-amber-500"
              title="刷新"
            >
              <RefreshCw size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Storage warning */}
      <div className="flex-shrink-0 mx-4 mt-2 rounded-lg border border-red-300 bg-red-50 px-3 py-1.5 text-xs text-red-600">
        该列表存图24小时，超时请到修图记录处查找
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <FileWarning size={48} className="mb-3 opacity-30" />
            <p className="text-sm">暂无任务记录</p>
          </div>
        ) : (
          <div className="space-y-2">
            {tasks.map((task) => {
              const config = statusConfig[task.status];
              const isSelected = selectedIds.has(task.id);

              return (
                <div
                  key={task.id}
                  onClick={() => toggleSelect(task.id)}
                  className={cn(
                    "cursor-pointer rounded-lg border p-3 transition",
                    isSelected
                      ? "border-amber-400 bg-amber-50"
                      : `border-gray-200 hover:border-gray-300 ${config.bg}`
                  )}
                >
                  <div className="flex items-start gap-3">
                    {/* Thumbnail */}
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg border bg-gray-100">
                      {task.originalUrl ? (
                        <img src={task.originalUrl} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-gray-300">
                          <FileWarning size={20} />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-900 truncate">
                          {task.toolName}
                        </span>
                        <span className="text-[10px] text-amber-600 font-medium flex items-center gap-0.5">
                          <Zap size={10} />
                          {task.powerCost}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">{task.originalName}</p>

                      <div className="mt-1.5 flex items-center gap-3">
                        {/* Status */}
                        <span className={cn("flex items-center gap-1 text-xs font-medium", config.color)}>
                          {config.icon}
                          {config.label}
                        </span>

                        {/* Progress bar (processing) */}
                        {task.status === "processing" && (
                          <div className="flex items-center gap-1.5 flex-1">
                            <div className="h-1.5 flex-1 rounded-full bg-gray-200 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-blue-500 transition-all duration-500"
                                style={{ width: `${task.progress}%` }}
                              />
                            </div>
                            <span className="text-xs text-blue-600 font-medium w-8 text-right">
                              {task.progress}%
                            </span>
                          </div>
                        )}

                        {/* Time */}
                        {task.status !== "processing" && (
                          <span className="text-xs text-gray-400">
                            {formatTime(task.createdAt)}
                          </span>
                        )}
                      </div>

                      {/* Error message */}
                      {task.status === "failed" && task.error && (
                        <p className="mt-1 text-xs text-red-500 truncate">{task.error}</p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex-shrink-0 flex items-center gap-1">
                      {/* Retry button */}
                      {(task.status === "failed" || task.status === "completed") && onRetry && (
                        task.status === "failed" ? (
                          <button
                            onClick={(e) => { e.stopPropagation(); onRetry(task); }}
                            disabled={task.retryCountdown > 0}
                            className={cn(
                              "rounded-lg px-2 py-1 text-xs font-medium transition flex items-center gap-1",
                              task.retryCountdown > 0
                                ? "cursor-not-allowed bg-gray-100 text-gray-400"
                                : "bg-blue-500 text-white hover:bg-blue-600"
                            )}
                            title="重新处理"
                          >
                            <RotateCcw size={12} />
                            {task.retryCountdown > 0 ? `${task.retryCountdown}s` : "重试"}
                          </button>
                        ) : (
                          <button
                            onClick={(e) => { e.stopPropagation(); onRetry(task); }}
                            className="rounded-lg px-2 py-1 text-xs font-medium bg-blue-500 text-white hover:bg-blue-600 transition flex items-center gap-1"
                            title="重新处理"
                          >
                            <RotateCcw size={12} />
                            重试
                          </button>
                        )
                      )}

                      {/* Download */}
                      {task.status === "completed" && task.resultUrl && (
                        <a
                          href={task.resultUrl}
                          download={`processed_${task.originalName}`}
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-lg p-1.5 text-gray-400 transition hover:bg-green-50 hover:text-green-600"
                          title="下载"
                        >
                          <Download size={14} />
                        </a>
                      )}

                      {/* Delete */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          taskStore.delete(task.id);
                        }}
                        className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                        title="删除"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
