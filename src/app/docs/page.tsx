import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, Bot } from 'lucide-react';
import { source } from '@/lib/source';
import { collectDocsSections } from '@/lib/docs-sections';
import { LegacyNotice } from '@/components/legacy-notice';

export const metadata: Metadata = {
  title: '选择文档',
};

export default function DocsIndexPage() {
  const pages = source.getPages();
  const entries = collectDocsSections(source.getPageTree());
  const aiPage = source.getPage(['ai']);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12">
      <LegacyNotice />
      <h1 className="mt-4 text-2xl font-bold tracking-tight md:text-3xl">选择文档</h1>
      <p className="mt-3 text-fd-muted-foreground">请选择你需要查阅的内容</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {entries.map((entry) => {
          const count = pages.filter((page) => page.slugs[0] === entry.slug).length;

          return (
            <Link
              key={entry.url}
              href={entry.url}
              className="group flex flex-col rounded-lg border bg-fd-card p-5 transition-colors hover:bg-fd-accent/40"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold">{entry.name}</h2>
                <span className="text-xs text-fd-muted-foreground">{count} 篇</span>
              </div>
              <p className="mt-2 text-sm text-fd-muted-foreground">{entry.description}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
                开始阅读
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
        {aiPage ? (
          <Link
            href={aiPage.url}
            className="group flex flex-col rounded-lg border bg-fd-card p-5 transition-colors hover:bg-fd-accent/40"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-semibold">
                <Bot className="size-4 text-fd-muted-foreground" aria-hidden="true" />
                在 AI 中使用本维基
              </h2>
              <span className="text-xs text-fd-muted-foreground">1 篇</span>
            </div>
            <p className="mt-2 text-sm text-fd-muted-foreground">
              使用 llms.txt、全站合集和逐页 Markdown 入口引用本站内容。
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium">
              查看教程
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ) : null}
      </div>
    </div>
  );
}
