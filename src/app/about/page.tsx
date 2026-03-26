import type { Metadata } from "next";
import { BookOpen, Zap, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "このサイトについて",
  description:
    "プロンプト辞典は、ChatGPT・Claude・Geminiに対応したコピペで使えるAIプロンプト集です。",
  alternates: {
    canonical: "https://prompt-jiten.com/about",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-extrabold text-neutral-900">
        このサイトについて
      </h1>

      <div className="mt-6 space-y-6 text-sm leading-relaxed text-neutral-600">
        <p>
          <strong className="text-neutral-900">プロンプト辞典</strong>
          は、ChatGPT・Claude・Geminiなど主要AIツールに対応した、コピペで使えるプロンプト集です。
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-neutral-200 bg-white p-4 text-center">
            <BookOpen className="mx-auto h-6 w-6 text-violet-600" />
            <p className="mt-2 text-xs font-bold text-neutral-900">
              実用的なプロンプト
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              仕事・副業・学習で今すぐ使える
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 text-center">
            <Zap className="mx-auto h-6 w-6 text-violet-600" />
            <p className="mt-2 text-xs font-bold text-neutral-900">
              全て無料
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              登録不要。コピペするだけ
            </p>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4 text-center">
            <Users className="mx-auto h-6 w-6 text-violet-600" />
            <p className="mt-2 text-xs font-bold text-neutral-900">
              ツール別に整理
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              ChatGPT/Claude/Gemini対応
            </p>
          </div>
        </div>

        <h2 className="text-lg font-bold text-neutral-900">運営について</h2>
        <p>
          プロンプト辞典は、AIを活用した副業・仕事術の情報サイト
          <a
            href="https://ai-fukugyo-hack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-600 underline underline-offset-2 hover:text-violet-700"
          >
            AI副業ハック
          </a>
          の姉妹サイトとして運営しています。
        </p>

        <h2 className="text-lg font-bold text-neutral-900">お問い合わせ</h2>
        <p>
          プロンプトの誤り、追加してほしいプロンプト、掲載依頼などは
          <a
            href="mailto:supertaiyaki0141@gmail.com"
            className="text-violet-600 underline underline-offset-2 hover:text-violet-700"
          >
            メール
          </a>
          にてご連絡ください。
        </p>
      </div>
    </div>
  );
}
