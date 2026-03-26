import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

import { prompts } from "@/lib/prompts";
import { CATEGORY_META } from "@/lib/types";
import type { Category } from "@/lib/types";
import { PromptCard } from "@/components/PromptCard";

const BASE_URL = "https://prompt-jiten.com";
const validCategories = Object.keys(CATEGORY_META) as Category[];

export function generateStaticParams() {
  return validCategories.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = CATEGORY_META[slug as Category];
  if (!meta) return { title: "Not Found" };

  const title = `${meta.label}のプロンプト一覧`;
  const description = `${meta.description}に使えるAIプロンプト集。ChatGPT・Claude・Gemini対応。`;
  const url = `${BASE_URL}/category/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title}｜プロンプト辞典`,
      description,
      url,
      siteName: "プロンプト辞典",
      locale: "ja_JP",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title}｜プロンプト辞典`,
      description,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = slug as Category;
  if (!validCategories.includes(category)) notFound();

  const meta = CATEGORY_META[category];
  const categoryPrompts = prompts.filter((p) => p.category === category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="パンくずリスト">
        <ol className="flex items-center gap-1 text-sm text-neutral-500">
          <li>
            <Link href="/" className="hover:text-neutral-900">
              トップ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/category" className="hover:text-neutral-900">
              カテゴリ
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <span className="text-neutral-900">{meta.label}</span>
          </li>
        </ol>
      </nav>

      <header className="mt-6">
        <h1 className="text-2xl font-extrabold text-neutral-900">
          {meta.label}
        </h1>
        <p className="mt-1 text-sm text-neutral-500">{meta.description}</p>
        <p className="mt-2 text-xs text-neutral-400">
          {categoryPrompts.length}件のプロンプト
        </p>
      </header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categoryPrompts.map((p) => (
          <PromptCard key={p.id} prompt={p} />
        ))}
      </div>

      {categoryPrompts.length === 0 && (
        <p className="mt-12 text-center text-sm text-neutral-500">
          このカテゴリにはまだプロンプトがありません。
        </p>
      )}
    </div>
  );
}
