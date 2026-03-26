import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ページが見つかりません",
  description: "お探しのページは存在しないか、移動された可能性があります。",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-violet-600">404</p>
      <h1 className="mt-4 text-xl font-bold text-neutral-900">
        ページが見つかりません
      </h1>
      <p className="mt-2 text-sm text-neutral-500">
        お探しのページは存在しないか、移動された可能性があります。
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-700"
        >
          トップページへ
        </Link>
        <Link
          href="/category"
          className="rounded-lg border border-neutral-200 bg-white px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50"
        >
          カテゴリ一覧
        </Link>
      </div>
    </div>
  );
}
