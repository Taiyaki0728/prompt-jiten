import Link from "next/link";
import { CATEGORY_META, TOOL_META, DIFFICULTY_META } from "@/lib/types";
import type { Prompt } from "@/lib/types";

export function PromptCard({ prompt }: { prompt: Prompt }) {
  const cat = CATEGORY_META[prompt.category];
  const diff = DIFFICULTY_META[prompt.difficulty];

  return (
    <Link
      href={`/prompt/${prompt.id}`}
      className="group flex flex-col rounded-xl border border-neutral-200 bg-white p-5 transition-all hover:border-violet-300 hover:shadow-md"
    >
      {/* Top row: category + difficulty */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-violet-600">{cat.label}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${diff.color}`}
        >
          {diff.label}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-2 text-[15px] font-bold leading-snug text-neutral-900 group-hover:text-violet-700">
        {prompt.title}
      </h3>

      {/* Description */}
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-500">
        {prompt.description}
      </p>

      {/* Tool badges */}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {prompt.tools.map((tool) => {
          const meta = TOOL_META[tool];
          return (
            <span
              key={tool}
              className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${meta.color}`}
            >
              {meta.label}
            </span>
          );
        })}
      </div>
    </Link>
  );
}
