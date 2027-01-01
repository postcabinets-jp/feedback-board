import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cover from "../../docs/cover.png";

const repo = "https://github.com/postcabinets-jp/feedback-board";

// On the public project page there is no database behind the app, so sign-in is hidden.
const isProjectPage = process.env.VERCEL_PROJECT_PRODUCTION_URL === "feedback-board-three.vercel.app";

const features = [
  {
    "en": [
      "Boards",
      "Create and configure feedback boards"
    ],
    "ja": [
      "ボード",
      "要望ボードを作成・設定"
    ]
  },
  {
    "en": [
      "Requests",
      "Submit feedback posts"
    ],
    "ja": [
      "要望",
      "要望を投稿"
    ]
  },
  {
    "en": [
      "Votes",
      "Add and remove votes"
    ],
    "ja": [
      "投票",
      "投票と取り消し"
    ]
  },
  {
    "en": [
      "Comments",
      "Comment on requests"
    ],
    "ja": [
      "コメント",
      "要望にコメント"
    ]
  },
  {
    "en": [
      "Status",
      "Update request status"
    ],
    "ja": [
      "状態",
      "要望の状態を更新"
    ]
  },
  {
    "en": [
      "Duplicates",
      "Merge duplicate requests"
    ],
    "ja": [
      "重複",
      "重複する要望を統合"
    ]
  }
];

export const metadata: Metadata = {
  title: "Feedback Board | POSTCABINETS",
  description: "Collect feature requests, votes, and comments, and share a roadmap. 要望・投票・コメントを集め、ロードマップを公開する掲示板です。",
};

export default function Home() {
  return (
    <div lang="en" className="min-h-screen bg-white text-neutral-950">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-base font-bold">Feedback Board</span>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <a href={repo} className="hover:underline">GitHub</a>
          {!isProjectPage && <Link href="/login" className="hover:underline">Sign in / ログイン</Link>}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20">
        <section className="py-10 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Collect feature requests, votes, and comments, and share a roadmap.</h1>
          <p lang="ja" className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-800">要望・投票・コメントを集め、ロードマップを公開する掲示板です。</p>
          <p className="mt-5 text-sm text-neutral-700">Open-source, self-hosted alternative to Canny</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a href={`${repo}#run-it-locally`} className="rounded-lg bg-neutral-950 px-5 py-3 text-white hover:bg-neutral-800">
              Run your own copy / 自分の環境で動かす
            </a>
            {!isProjectPage && (
              <Link href="/register" className="rounded-lg border border-neutral-400 px-5 py-3 hover:bg-neutral-100">
                Create an account / アカウント作成
              </Link>
            )}
          </div>
          <Image src={cover} alt="" priority sizes="(min-width: 1024px) 984px, 100vw" className="mt-12 h-auto w-full rounded-2xl" />
        </section>

        <section>
          <h2 className="text-2xl font-bold">What it does / できること</h2>
          <List items={features} />
        </section>

        <p className="mt-14 border-t border-neutral-300 pt-6 text-sm leading-relaxed text-neutral-800">
          Early stage: this app has not had a security review, so don&apos;t store real customer data in it yet.
          <br />
          <span lang="ja">開発の初期段階です。セキュリティの専門的な確認は受けていないので、実際の顧客データはまだ入れないでください。</span>
        </p>
      </main>

      <footer className="border-t border-neutral-300">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-6 text-sm">
          <a href="https://post-cabinets.com" className="font-semibold hover:underline">POSTCABINETS</a>
          <a href={`${repo}/blob/main/LICENSE`} className="hover:underline">MIT License</a>
        </div>
      </footer>
    </div>
  );
}

function List({ items }: { items: typeof features }) {
  return (
    <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.en[0]} className="border-t border-neutral-300 pt-4">
          <h3 className="font-semibold">
            {item.en[0]} <span lang="ja" className="font-medium text-neutral-700">/ {item.ja[0]}</span>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-800">{item.en[1]}</p>
          <p lang="ja" className="text-sm leading-relaxed text-neutral-800">{item.ja[1]}</p>
        </li>
      ))}
    </ul>
  );
}
