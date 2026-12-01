import { History } from 'lucide-react';

/**
 * 旧版维基告示，参照 Simpfun-Wiki 的 LicenseNotice：作为文档内容的一部分渲染
 * （文档页顶部、文档索引页顶部），随内容滚动，不参与布局几何。
 *
 * 不要把它放回根布局当横幅：Fumadocs 文档网格按 `--fd-banner-height`（默认 0px）
 * 计算侧边栏/TOC 的高度，正常流横幅会把桌面端侧边栏底栏（GitHub 链接 +
 * 主题切换）推出视口下沿；而 sticky 横幅方案在手机端不兼容。
 */
export function LegacyNotice() {
  return (
    <aside className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-lg border border-amber-300/70 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-100">
      <History className="size-4 shrink-0" aria-hidden="true" />
      <span>本维基中官网使用教程将不再维护。</span>
    </aside>
  );
}
