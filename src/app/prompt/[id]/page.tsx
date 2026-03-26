import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Lightbulb, Info, ExternalLink } from "lucide-react";
import { prompts } from "@/lib/prompts";
import { CATEGORY_META, TOOL_META, DIFFICULTY_META } from "@/lib/types";
import { CopyButton } from "@/components/CopyButton";
import { PromptCard } from "@/components/PromptCard";

const BASE_URL = "https://prompt-jiten.com";

export function generateStaticParams() {
  return prompts.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const prompt = prompts.find((p) => p.id === id);
  if (!prompt) return { title: "Not Found" };

  const cat = CATEGORY_META[prompt.category];
  const title = `${prompt.title}`;
  const description = prompt.description;
  const url = `${BASE_URL}/prompt/${prompt.id}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${prompt.title}｜プロンプト辞典`,
      description,
      url,
      siteName: "プロンプト辞典",
      locale: "ja_JP",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${prompt.title}｜プロンプト辞典`,
      description,
    },
    keywords: [...prompt.tags, cat.label, "AIプロンプト", "コピペ"],
  };
}

function generateJsonLd(prompt: (typeof prompts)[number]) {
  const cat = CATEGORY_META[prompt.category];

  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: prompt.title,
    description: prompt.description,
    step: [
      {
        "@type": "HowToStep",
        name: "プロンプトをコピー",
        text: "下記のプロンプトテンプレートをコピーします。",
      },
      {
        "@type": "HowToStep",
        name: "変数を置き換え",
        text: "{ }で囲まれた部分を実際の内容に置き換えます。",
      },
      {
        "@type": "HowToStep",
        name: "AIツールに入力",
        text: `${prompt.tools.map((t) => TOOL_META[t].label).join("・")}などのAIツールにプロンプトを入力して実行します。`,
      },
    ],
    tool: prompt.tools.map((t) => ({
      "@type": "HowToTool",
      name: TOOL_META[t].label,
    })),
    category: cat.label,
  };
}

export default async function PromptDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const prompt = prompts.find((p) => p.id === id);
  if (!prompt) notFound();

  const cat = CATEGORY_META[prompt.category];
  const diff = DIFFICULTY_META[prompt.difficulty];
  const jsonLd = generateJsonLd(prompt);

  // Related prompts: same category, exclude self, max 3
  const related = prompts
    .filter((p) => p.category === prompt.category && p.id !== prompt.id)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-4 py-10">
        {/* Breadcrumb */}
        <nav aria-label="パンくずリスト">
          <ol className="flex items-center gap-1 text-sm text-neutral-500">
            <li>
              <Link href="/" className="hover:text-neutral-900">
                トップ
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/category/${prompt.category}`}
                className="hover:text-neutral-900"
              >
                {cat.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <span className="text-neutral-900">{prompt.title}</span>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/category/${prompt.category}`}
              className="rounded-md bg-violet-100 px-2 py-0.5 text-xs font-medium text-violet-700 hover:bg-violet-200"
            >
              {cat.label}
            </Link>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${diff.color}`}
            >
              {diff.label}
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-neutral-900">
            {prompt.title}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-neutral-500">
            {prompt.description}
          </p>
        </header>

        {/* Tool badges */}
        <div className="mt-4 flex flex-wrap gap-2" role="list" aria-label="対応AIツール">
          {prompt.tools.map((tool) => {
            const meta = TOOL_META[tool];
            return (
              <span
                key={tool}
                role="listitem"
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${meta.color}`}
              >
                {meta.label}
              </span>
            );
          })}
        </div>

        {/* Prompt block */}
        <section className="mt-8 rounded-xl border border-neutral-200 bg-white" aria-label="プロンプト本文">
          <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-3">
            <span className="text-xs font-semibold text-neutral-500">
              プロンプト
            </span>
            <CopyButton text={prompt.prompt} />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap p-5 font-mono text-sm leading-relaxed text-neutral-800">
            {prompt.prompt}
          </pre>
        </section>

        {/* Tips */}
        {prompt.tips && (
          <aside className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4" aria-label="使い方のヒント">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-amber-800">Tips</p>
              <p className="mt-1 text-sm leading-relaxed text-amber-700">
                {prompt.tips}
              </p>
            </div>
          </aside>
        )}

        {/* Example */}
        {prompt.example && (
          <aside className="mt-4 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4" aria-label="使用例">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-blue-800">使用例</p>
              <p className="mt-1 text-sm leading-relaxed text-blue-700">
                {prompt.example}
              </p>
            </div>
          </aside>
        )}

        {/* Tags */}
        <div className="mt-8 border-t border-neutral-100 pt-6">
          <p className="text-xs font-semibold text-neutral-400">タグ</p>
          <div className="mt-2 flex flex-wrap gap-2" role="list" aria-label="タグ一覧">
            {prompt.tags.map((tag) => (
              <span
                key={tag}
                role="listitem"
                className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs text-neutral-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Related prompts */}
        {related.length > 0 && (
          <section className="mt-10 border-t border-neutral-100 pt-8" aria-label="関連プロンプト">
            <h2 className="text-lg font-bold text-neutral-900">
              同じカテゴリのプロンプト
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((p) => (
                <PromptCard key={p.id} prompt={p} />
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <div className="mt-10 rounded-xl border border-violet-200 bg-violet-50 p-6 text-center">
          <p className="text-sm font-bold text-neutral-900">
            AIを副業に活かしたい方へ
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            プロンプトの使い方から収益化まで、具体的な手順を解説しています
          </p>
          <a
            href="https://ai-fukugyo-hack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700"
          >
            AI副業ハックを見る
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </article>
    </>
  );
}
