"use client";

import { useState, useCallback, useRef } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ToolSidebar } from "@/components/ToolSidebar";
import { UploadArea } from "@/components/UploadArea";
import { TaskQueue } from "@/components/TaskQueue";
import { taskStore, type Task } from "@/lib/task-store";
import { processImageOnClient } from "@/lib/image-processing";
import type { AiTool } from "@/lib/ai-tools";
import { Info, Zap, History, Sparkles } from "lucide-react";

export default function Home() {
  const [selectedTool, setSelectedTool] = useState<AiTool | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<{
    files: File[];
    dataUrls: string[];
    instruction: string;
  } | null>(null);
  const [processing, setProcessing] = useState(false);
  const taskQueueRef = useRef<HTMLDivElement>(null);

  // Load balance (demo)
  const loadBalance = useCallback(async () => {
    setBalance(1280);
  }, []);

  // Handle file upload (multi-image)
  const handleUpload = useCallback(
    (files: File[], dataUrls: string[], instruction: string) => {
      setUploadedFiles({ files, dataUrls, instruction });
    },
    []
  );

  // Start processing
  const handleStartProcess = useCallback(async () => {
    if (!selectedTool || !uploadedFiles || processing) return;

    setProcessing(true);

    // Create task
    const task = taskStore.add({
      toolId: selectedTool.appCode,
      toolName: selectedTool.appName,
      toolIcon: "",
      originalName: `${uploadedFiles.files.map((f) => f.name).join(", ")} | 指令: ${uploadedFiles.instruction}`,
      originalUrl: uploadedFiles.dataUrls[0],
      powerCost: selectedTool.powerCost,
    });

    // Start processing
    taskStore.update(task.id, { status: "processing", progress: 5 });
    taskQueueRef.current?.scrollIntoView({ behavior: "smooth" });

    try {
      taskStore.update(task.id, { progress: 10 });

      // 优先调用 AI API（Replicate）
      const apiRes = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: selectedTool.appCode,
          imageDataUrl: uploadedFiles.dataUrls[0],
          instruction: uploadedFiles.instruction,
        }),
      });

      taskStore.update(task.id, { progress: 85 });

      let resultUrl: string;

      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.success) {
          resultUrl = data.data.resultUrl;
        } else {
          // API 返回了错误（如无 API key），回退到客户端处理
          console.warn("AI API 未就绪，使用客户端处理:", data.message);
          resultUrl = await processImageOnClient(
            selectedTool.appCode,
            uploadedFiles.dataUrls[0],
            (pct) => taskStore.update(task.id, { progress: 10 + Math.round(pct * 0.85) })
          );
        }
      } else {
        // API 请求失败（如无 API key），回退到客户端处理
        const errData = await apiRes.json().catch(() => ({}));
        console.warn("AI API 请求失败，使用客户端处理:", errData.message || apiRes.status);
        resultUrl = await processImageOnClient(
          selectedTool.appCode,
          uploadedFiles.dataUrls[0],
          (pct) => taskStore.update(task.id, { progress: 10 + Math.round(pct * 0.85) })
        );
      }

      taskStore.update(task.id, {
        status: "completed",
        progress: 100,
        resultUrl,
        completedAt: new Date(),
      });

      // Deduct balance
      if (balance !== null) {
        setBalance((b) => Math.max(0, (b || 0) - selectedTool.powerCost));
      }
    } catch (err) {
      taskStore.update(task.id, {
        status: "failed",
        error: err instanceof Error ? err.message : "未知错误",
        retryCountdown: 5,
      });
    } finally {
      setProcessing(false);
    }
  }, [selectedTool, uploadedFiles, processing, balance]);

  // Retry a failed/completed task
  const handleRetry = useCallback(async (task: Task) => {
    taskStore.update(task.id, {
      status: "processing",
      progress: 0,
      error: undefined,
      retryCountdown: 0,
    });

    try {
      taskStore.update(task.id, { progress: 10 });

      // 提取原始指令（如果存在）
      const instruction = task.originalName.includes(" | 指令: ")
        ? task.originalName.split(" | 指令: ")[1]
        : "enhance the photo naturally";

      // 调用 AI API
      const apiRes = await fetch("/api/process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId: task.toolId,
          imageDataUrl: task.originalUrl,
          instruction,
        }),
      });

      taskStore.update(task.id, { progress: 85 });

      let resultUrl: string;

      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.success) {
          resultUrl = data.data.resultUrl;
        } else {
          resultUrl = await processImageOnClient(
            task.toolId,
            task.originalUrl,
            (pct) => taskStore.update(task.id, { progress: 10 + Math.round(pct * 0.85) })
          );
        }
      } else {
        resultUrl = await processImageOnClient(
          task.toolId,
          task.originalUrl,
          (pct) => taskStore.update(task.id, { progress: 10 + Math.round(pct * 0.85) })
        );
      }

      taskStore.update(task.id, {
        status: "completed",
        progress: 100,
        resultUrl,
        completedAt: new Date(),
      });
    } catch (err) {
      taskStore.update(task.id, {
        status: "failed",
        error: err instanceof Error ? err.message : "重试失败",
        retryCountdown: 10,
      });
    }
  }, []);

  return (
    <>
      <Header />

      <main className="flex-1 pt-16">
        <div className="mx-auto max-w-7xl px-4 py-4">
          {/* Top bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-400 flex items-center gap-2 min-w-0">
              <Info size={18} className="flex-shrink-0" />
              {selectedTool ? (
                <span className="truncate">
                  当前工具：<span className="text-amber-400 font-medium">{selectedTool.appName}</span>
                  <span className="ml-2 text-amber-600 text-xs">
                    <Zap size={12} className="inline mr-0.5" />
                    {selectedTool.powerCost} 算力
                  </span>
                </span>
              ) : (
                <span>请在左侧选择一个AI应用开始处理</span>
              )}
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              {/* History button */}
              <button className="rounded-lg border border-amber-400/40 bg-ink/70 px-3 py-1.5 text-amber-400 hover:border-amber-400 hover:text-amber-300 transition flex items-center gap-1.5 text-sm">
                <History size={14} />
                修图记录
              </button>

              {/* Balance */}
              <div className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5">
                <button onClick={loadBalance} className="text-sm text-accent">
                  {balance !== null ? (
                    <span>积分余额：<span className="font-semibold">{balance.toLocaleString()}</span></span>
                  ) : (
                    "加载积分余额..."
                  )}
                </button>
              </div>

              {/* Start button */}
              {selectedTool && uploadedFiles && (
                <button
                  onClick={handleStartProcess}
                  disabled={processing}
                  className={`rounded-lg px-5 py-2 text-sm font-semibold text-ink shadow-sm transition flex items-center gap-2 ${
                    processing
                      ? "cursor-not-allowed bg-gray-400"
                      : "bg-accent hover:bg-accent-soft"
                  }`}
                >
                  {processing ? (
                    <>
                      <span className="inline-block w-3 h-3 border-2 border-ink border-t-transparent rounded-full animate-spin" />
                      处理中...
                    </>
                  ) : (
                    "开始处理"
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Three-column layout */}
          <div
            className="grid grid-cols-1 gap-4 lg:grid-cols-9 overflow-hidden"
            style={{ height: "calc(100vh - 200px)", minHeight: "600px" }}
          >
            {/* Left: Tool sidebar (2/9) */}
            <div className="lg:col-span-2 overflow-hidden">
              <ToolSidebar selectedTool={selectedTool} onSelect={setSelectedTool} />
            </div>

            {/* Center: Upload area (4/9) */}
            <div className="lg:col-span-4 overflow-hidden">
              <UploadArea
                key={selectedTool?.appId ?? "none"}
                selectedTool={selectedTool}
                onUpload={handleUpload}
              />
            </div>

            {/* Right: Task queue (3/9) */}
            <div ref={taskQueueRef} className="lg:col-span-3 overflow-hidden">
              <TaskQueue onRetry={handleRetry} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
