import Link from "next/link";
import { ExternalLink, TrendingUp, MessagesSquare } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-bold text-neutral-900">プロンプト辞典</p>
            <p className="mt-1 text-xs leading-relaxed text-neutral-500">
              ChatGPT・Claude・Gemini対応。コピペで使えるAIプロンプトを用途別・ツール別に整理。
            </p>
          </div>

          <nav aria-label="カテゴリリンク">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              カテゴリ
            </p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li><Link href="/category/writing" className="hover:text-neutral-900">文章作成</Link></li>
              <li><Link href="/category/coding" className="hover:text-neutral-900">コーディング</Link></li>
              <li><Link href="/category/analysis" className="hover:text-neutral-900">分析・要約</Link></li>
              <li><Link href="/category/image" className="hover:text-neutral-900">画像生成</Link></li>
            </ul>
          </nav>

          <nav aria-label="その他のリンク">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              その他
            </p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li><Link href="/about" className="hover:text-neutral-900">このサイトについて</Link></li>
              <li><Link href="/privacy" className="hover:text-neutral-900">プライバシーポリシー</Link></li>
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              姉妹サイト
            </p>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600">
              <li>
                <a
                  href="https://ai-fukugyo-hack.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-neutral-900"
                >
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  AI副業ハック
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://ai-community.jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-neutral-900"
                >
                  <MessagesSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  AIコミュニティ
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-neutral-100 pt-6 text-center text-xs text-neutral-400">
          &copy; 2026 プロンプト辞典. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
