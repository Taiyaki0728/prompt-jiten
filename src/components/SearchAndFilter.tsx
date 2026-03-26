"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { prompts } from "@/lib/prompts";
import { CATEGORY_META, TOOL_META } from "@/lib/types";
import type { Category, AITool } from "@/lib/types";
import { PromptCard } from "./PromptCard";

export function SearchAndFilter() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedTool, setSelectedTool] = useState<AITool | "all">("all");

  const filtered = useMemo(() => {
    return prompts.filter((p) => {
      const matchesQuery =
        query === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;

      const matchesTool =
        selectedTool === "all" || p.tools.includes(selectedTool as AITool);

      return matchesQuery && matchesCategory && matchesTool;
    });
  }, [query, selectedCategory, selectedTool]);

  const categories = Object.entries(CATEGORY_META) as [Category, (typeof CATEGORY_META)[Category]][];
  const tools = Object.entries(TOOL_META).filter(([key]) => key !== "all") as [string, (typeof TOOL_META)[string]][];

  return (
    <div>
      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          aria-label="プロンプトを検索"
          placeholder="プロンプトを検索（例：ブログ、コードレビュー、LINEスタンプ）"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-11 pr-4 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/20"
        />
      </div>

      {/* Filters */}
      <div className="mt-4 space-y-3">
        {/* Category filter */}
        <fieldset>
          <legend className="sr-only">カテゴリで絞り込み</legend>
          <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === "all"
                ? "bg-violet-600 text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            全カテゴリ
          </button>
          {categories.map(([key, meta]) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              aria-pressed={selectedCategory === key}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedCategory === key
                  ? "bg-violet-600 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {meta.label}
            </button>
          ))}
          </div>
        </fieldset>

        {/* Tool filter */}
        <fieldset>
          <legend className="sr-only">AIツールで絞り込み</legend>
          <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTool("all")}
            aria-pressed={selectedTool === "all"}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              selectedTool === "all"
                ? "bg-neutral-900 text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            全ツール
          </button>
          {tools.map(([key, meta]) => (
            <button
              key={key}
              onClick={() => setSelectedTool(key as AITool)}
              aria-pressed={selectedTool === key}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                selectedTool === key
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {meta.label}
            </button>
          ))}
          </div>
        </fieldset>
      </div>

      {/* Results count */}
      <p className="mt-5 text-xs text-neutral-500" role="status" aria-live="polite">
        {filtered.length}件のプロンプト
      </p>

      {/* Grid */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <PromptCard key={p.id} prompt={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 text-center">
          <p className="text-sm text-neutral-500">
            条件に一致するプロンプトが見つかりませんでした。
          </p>
          <button
            onClick={() => {
              setQuery("");
              setSelectedCategory("all");
              setSelectedTool("all");
            }}
            className="mt-2 text-sm text-violet-600 underline underline-offset-2 hover:text-violet-700"
          >
            フィルターをリセット
          </button>
        </div>
      )}
    </div>
  );
}
