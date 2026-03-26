import Link from "next/link";
import type { Metadata } from "next";
import {
  Pen,
  Code,
  BarChart3,
  ImageIcon,
  Briefcase,
  Megaphone,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { CATEGORY_META } from "@/lib/types";
import { prompts } from "@/lib/prompts";
import type { Category } from "@/lib/types";

export const metadata: Metadata = {
  title: "カテゴリ一覧",
  description:
    "プロンプトをカテゴリ別に探す。文章作成、コーディング、分析、画像生成、ビジネス、マーケティングなど。",
  alternates: {
    canonical: "https://prompt-jiten.com/category",
  },
  openGraph: {
    title: "カテゴリ一覧｜プロンプト辞典",
    description:
      "プロンプトをカテゴリ別に探す。文章作成、コーディング、分析、画像生成、ビジネス、マーケティングなど。",
    url: "https://prompt-jiten.com/category",
    siteName: "プロンプト辞典",
    locale: "ja_JP",
    type: "website",
  },
};

const iconMap: Record<string, React.ReactNode> = {
  Pen: <Pen className="h-6 w-6" />,
  Code: <Code className="h-6 w-6" />,
  BarChart3: <BarChart3 className="h-6 w-6" />,
  Image: <ImageIcon className="h-6 w-6" />,
  Briefcase: <Briefcase className="h-6 w-6" />,
  Megaphone: <Megaphone className="h-6 w-6" />,
  GraduationCap: <GraduationCap className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
};

export default function CategoryIndexPage() {
  const categories = Object.entries(CATEGORY_META) as [
    Category,
    (typeof CATEGORY_META)[Category],
  ][];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-neutral-900">カテゴリ一覧</h1>
      <p className="mt-2 text-sm text-neutral-500">
        用途に合わせてプロンプトを探せます。
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(([key, meta]) => {
          const count = prompts.filter((p) => p.category === key).length;
          return (
            <Link
              key={key}
              href={`/category/${key}`}
              className="group flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 text-center transition-all hover:border-violet-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-100" aria-hidden="true">
                {iconMap[meta.icon]}
              </div>
              <h2 className="mt-3 text-sm font-bold text-neutral-900">
                {meta.label}
              </h2>
              <p className="mt-1 text-xs text-neutral-500">{meta.description}</p>
              <span className="mt-3 text-xs font-medium text-violet-600">
                {count}件のプロンプト
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
