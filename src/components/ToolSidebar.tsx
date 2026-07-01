"use client";

import { useState } from "react";
import { Search, Star, Flame } from "lucide-react";
import { aiTools, getToolsByCategory, searchTools, getCategoryIcon, getCategoryList, type AiTool } from "@/lib/ai-tools";
import { cn } from "@/lib/utils";

interface Props {
  selectedTool: AiTool | null;
  onSelect: (tool: AiTool) => void;
}

export function ToolSidebar({ selectedTool, onSelect }: Props) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const categories = ["all", "hot", ...getCategoryList()];

  const filtered =
    query.trim()
      ? searchTools(query)
      : category === "all"
        ? aiTools
        : getToolsByCategory(category);

  const catLabel = (key: string) => {
    const map: Record<string, string> = {
      all: "全部", hot: "热门",
      "室内精修": "室内精修", "外立面精修": "外立面",
      "通用": "通用", "室内氛围": "氛围",
      "民宿风（测试版beta）": "民宿风",
      "图生视频": "图生视频",
    };
    return map[key] || key;
  };

  return (
    <div className="flex h-full flex-col rounded-lg bg-white shadow-md">
      {/* Header */}
      <div className="flex-shrink-0 border-b px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-900">AI工具</h2>
      </div>

      {/* Search */}
      <div className="flex-shrink-0 px-3 py-2">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="搜索工具..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-200 py-1.5 pl-8 pr-3 text-xs text-gray-700 outline-none transition focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex-shrink-0 flex flex-wrap gap-1 px-3 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setCategory(cat); setQuery(""); }}
            className={cn(
              "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition whitespace-nowrap",
              category === cat
                ? "bg-amber-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {cat === "hot" && <Flame size={12} />}
            {catLabel(cat)}
          </button>
        ))}
      </div>

      {/* Tool list */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-400">
            没有找到匹配的AI工具
          </div>
        ) : (
          <div className="space-y-1.5">
            {filtered.map((tool) => (
              <button
                key={tool.appId}
                onClick={() => onSelect(tool)}
                className={cn(
                  "w-full rounded-lg border px-3 py-2.5 text-left transition",
                  selectedTool?.appId === tool.appId
                    ? "border-amber-400 bg-amber-50 shadow-sm"
                    : "border-gray-100 bg-white hover:border-amber-200 hover:bg-amber-50/50"
                )}
              >
                <div className="flex items-start gap-2">
                  <span className="text-base mt-0.5">{getCategoryIcon(tool.typeName)}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium text-gray-900 truncate">
                        {tool.appName}
                      </span>
                      {tool.isHot && (
                        <Flame size={12} className="text-orange-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-gray-500 line-clamp-2">
                      {tool.appDescription}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2 text-[10px]">
                      <span className="rounded bg-gray-100 px-1.5 py-0.5 text-gray-500">
                        {tool.typeName}
                      </span>
                      <span className="text-amber-600 font-medium">
                        {tool.powerCost} 算力
                      </span>
                      {tool.canBatchProcess && (
                        <span className="rounded bg-green-100 px-1.5 py-0.5 text-green-700">
                          支持批量
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
