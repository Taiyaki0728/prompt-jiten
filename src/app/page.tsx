import { SearchAndFilter } from "@/components/SearchAndFilter";
import { prompts } from "@/lib/prompts";
import { BookOpen, Copy, Zap } from "lucide-react";

export default function Home() {
  const promptCount = prompts.length;

  return (
    <>
      {/* Hero */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            コピペで使える
            <span className="text-violet-600">AIプロンプト集</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">
            ChatGPT・Claude・Gemini対応。仕事・副業・学習に使えるプロンプトを
            用途別・ツール別に整理しました。
          </p>

          {/* Stats */}
          <div className="mx-auto mt-8 flex max-w-md justify-center gap-8">
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <BookOpen className="h-4 w-4 text-violet-500" />
              <span>
                <strong className="text-neutral-900">{promptCount}</strong> プロンプト
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Copy className="h-4 w-4 text-violet-500" />
              <span>
                <strong className="text-neutral-900">全て</strong> 無料コピペOK
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Zap className="h-4 w-4 text-violet-500" />
              <span>
                <strong className="text-neutral-900">5ツール</strong> 対応
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SearchAndFilter />
      </section>
    </>
  );
}
