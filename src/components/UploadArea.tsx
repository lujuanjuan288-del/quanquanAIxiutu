"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, ImageIcon, Info, Zap, AlertTriangle, Sparkles } from "lucide-react";
import { cn, formatFileSize } from "@/lib/utils";
import type { AiTool, ToolParam } from "@/lib/ai-tools";
import { getDefaultInstruction } from "@/lib/ai-models";

interface Props {
  selectedTool: AiTool | null;
  onUpload: (files: File[], dataUrls: string[], instruction: string) => void;
}

interface ParamValues {
  [nodeKey: string]: string | number | boolean;
}

export function UploadArea({ selectedTool, onUpload }: Props) {
  const [dragOver, setDragOver] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [fileNames, setFileNames] = useState<string[]>([]);
  const [fileSizes, setFileSizes] = useState<number[]>([]);
  const [params, setParams] = useState<ParamValues>({});
  const [instruction, setInstruction] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize params when tool changes
  useEffect(() => {
    setPreviews([]);
    setFileNames([]);
    setFileSizes([]);
    if (selectedTool) {
      setInstruction(getDefaultInstruction(selectedTool.appCode));
    } else {
      setInstruction("");
    }
    if (selectedTool?.nodeList) {
      const defaults: ParamValues = {};
      selectedTool.nodeList.forEach((p) => {
        if (p.fieldType === "multiple" && p.multipleValues) {
          const def = p.multipleValues.find((v) => v.defaultValue);
          if (def) defaults[p.nodeKey] = def.value;
        } else if (p.fieldType === "text") {
          defaults[p.nodeKey] = "";
        } else if (p.fieldType === "slider") {
          defaults[p.nodeKey] = 50;
        }
      });
      setParams(defaults);
    } else {
      setParams({});
    }
  }, [selectedTool?.appId]);

  const imageSlots = selectedTool?.nodeList?.filter((n) => n.fieldType === "image") || [];

  const handleFiles = (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (validFiles.length === 0) return;

    const names: string[] = [];
    const sizes: number[] = [];
    const urls: string[] = [];

    let loaded = 0;
    validFiles.forEach((file, i) => {
      names.push(file.name);
      sizes.push(file.size);
      const reader = new FileReader();
      reader.onload = (e) => {
        urls[i] = e.target?.result as string;
        loaded++;
        if (loaded === validFiles.length) {
          setFileNames([...names]);
          setFileSizes([...sizes]);
          setPreviews([...urls]);
          onUpload(validFiles, [...urls], instruction);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) handleFiles(e.dataTransfer.files);
  };

  const handleClear = () => {
    setPreviews([]);
    setFileNames([]);
    setFileSizes([]);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleClick = () => {
    if (!selectedTool) return;
    fileInputRef.current?.click();
  };

  const totalPowerCost = (() => {
    if (!selectedTool) return 0;
    let cost = selectedTool.powerCost;
    selectedTool.nodeList?.forEach((p) => {
      if (p.fieldType === "multiple" && p.multipleValues && params[p.nodeKey]) {
        const opt = p.multipleValues.find((v) => v.value === params[p.nodeKey]);
        if (opt) cost += opt.addPowers;
      }
    });
    return cost;
  })();

  const renderParam = (param: ToolParam) => {
    if (param.fieldType === "multiple" && param.multipleValues) {
      return (
        <div key={param.nodeKey} className="space-y-1">
          <label className="text-xs font-medium text-gray-600">
            {param.nodeName}
            {param.required === 1 && <span className="text-red-400 ml-0.5">*</span>}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {param.multipleValues.map((opt) => (
              <button
                key={opt.value}
                onClick={() =>
                  setParams((p) => ({ ...p, [param.nodeKey]: opt.value }))
                }
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition border",
                  params[param.nodeKey] === opt.value
                    ? "bg-amber-500 text-white border-amber-500"
                    : "bg-white text-gray-600 border-gray-200 hover:border-amber-300"
                )}
              >
                {opt.displayName}
                {opt.addPowers > 0 && (
                  <span className="ml-1 text-[10px] opacity-70">+{opt.addPowers}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      );
    }

    if (param.fieldType === "text") {
      return (
        <div key={param.nodeKey} className="space-y-1">
          <label className="text-xs font-medium text-gray-600">
            {param.nodeName}
            {param.required === 1 && <span className="text-red-400 ml-0.5">*</span>}
          </label>
          <textarea
            value={(params[param.nodeKey] as string) || ""}
            onChange={(e) =>
              setParams((p) => ({ ...p, [param.nodeKey]: e.target.value }))
            }
            placeholder="请输入提示词..."
            rows={2}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-700 outline-none resize-none focus:border-amber-400"
          />
        </div>
      );
    }

    if (param.fieldType === "slider") {
      return (
        <div key={param.nodeKey} className="space-y-1">
          <label className="text-xs font-medium text-gray-600">{param.nodeName}</label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={(params[param.nodeKey] as number) || 50}
              onChange={(e) =>
                setParams((p) => ({ ...p, [param.nodeKey]: Number(e.target.value) }))
              }
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-gray-200 accent-amber-500"
            />
            <span className="w-8 text-right text-xs font-mono text-gray-500">
              {params[param.nodeKey] as number}%
            </span>
          </div>
        </div>
      );
    }

    return null;
  };

  const imageParams = selectedTool?.nodeList?.filter((n) => n.fieldType === "image") || [];
  const otherParams = selectedTool?.nodeList?.filter((n) => n.fieldType !== "image") || [];

  return (
    <div className="flex h-full flex-col rounded-lg bg-white shadow-md">
      {/* Header */}
      <div className="flex-shrink-0 border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">上传图片</h2>
          {previews.length > 0 && (
            <button
              onClick={handleClear}
              className="rounded-lg p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
              title="清除图片"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {!selectedTool ? (
          <div className="flex flex-col items-center justify-center px-6 py-20 text-gray-400">
            <Info size={36} className="mb-3 opacity-50" />
            <p className="text-sm">请在左侧选择一个AI应用开始处理</p>
          </div>
        ) : previews.length === 0 ? (
          /* Upload zone */
          <div
            onClick={handleClick}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={cn(
              "m-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 transition",
              dragOver
                ? "border-amber-400 bg-amber-50"
                : "border-gray-300 bg-gray-50 hover:border-amber-300 hover:bg-amber-50/30"
            )}
          >
            <Upload size={36} className={cn("mb-3", dragOver ? "text-amber-500" : "text-gray-400")} />
            <p className="text-sm font-medium text-gray-600">
              拖拽图片到此处，或<span className="text-amber-600">点击上传</span>
            </p>
            <p className="mt-1 text-xs text-gray-400">
              支持 JPG、PNG、WebP、HEIC（自动转换），最大 50MB
            </p>
            {imageParams.length > 1 && (
              <p className="mt-2 text-xs text-amber-600 font-medium">
                此工具需要上传 {imageParams.length} 张图片
              </p>
            )}
          </div>
        ) : (
          /* Previews */
          <div className="p-4 space-y-3">
            <div className={cn(
              "grid gap-2",
              previews.length > 1 ? "grid-cols-2" : "grid-cols-1"
            )}>
              {previews.map((url, i) => (
                <div key={i} className="overflow-hidden rounded-lg border bg-gray-100">
                  <img src={url} alt={`预览 ${i + 1}`} className="mx-auto max-h-40 object-contain" />
                  <div className="px-2 py-1 text-[10px] text-gray-500 truncate">
                    {imageParams[i]?.nodeName || `图片 ${i + 1}`}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <ImageIcon size={14} />
              <span>{fileNames.length} 张图片</span>
              <span className="text-gray-400">
                {formatFileSize(fileSizes.reduce((a, b) => a + b, 0))}
              </span>
            </div>
          </div>
        )}

        {/* Tool info & power cost */}
        {selectedTool && (
          <div className="border-t px-4 py-3 space-y-3">
            {/* Natural language instruction */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                <Sparkles size={14} className="text-amber-500" />
                修图指令
                <span className="text-[10px] text-gray-400 font-normal ml-1">
                  (用一句话描述你要的修图效果)
                </span>
              </label>
              <textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="例如：把被子弄平整、加一点阳光、把窗外景色变成海景..."
                rows={2}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none resize-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 placeholder:text-gray-400"
              />
              <p className="text-[10px] text-gray-400">
                💡 用简单的话告诉AI你想要什么效果，AI会自动翻译成最优指令
              </p>
            </div>

            {/* Power cost */}
            <div className="flex items-center justify-between rounded-lg bg-amber-50 px-3 py-2">
              <div className="flex items-center gap-1.5 text-xs text-amber-700">
                <Zap size={14} />
                <span>预计消耗算力</span>
              </div>
              <span className="text-sm font-semibold text-amber-700">{totalPowerCost}</span>
            </div>

            {/* App instruction */}
            {selectedTool.appInstruction && (
              <div className="flex items-start gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
                <p className="leading-relaxed">{selectedTool.appInstruction}</p>
              </div>
            )}

            {/* Parameters */}
            {otherParams.length > 0 && (
              <div className="space-y-3 pt-1">
                <h3 className="text-sm font-semibold text-gray-700">处理参数</h3>
                {otherParams.map(renderParam)}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files);
        }}
      />
    </div>
  );
}
