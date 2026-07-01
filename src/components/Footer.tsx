"use client";

import { ChevronRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-surface/70 bg-surface/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 py-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-accent">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-ink/70 text-lg font-bold">
                圈
              </span>
              <div className="leading-tight">
                <h3 className="text-lg font-semibold text-base">圈圈AI修图</h3>
                <p className="text-xs text-accent">智能修图 高效出图</p>
              </div>
            </div>
            <p className="text-sm text-base-muted leading-relaxed">
              专注于AI智能修图，一键修图、打光校色、高清放大，全面提升后期效率。
            </p>
          </div>

          <div>
            <h4 className="text-base font-semibold text-accent">快速链接</h4>
            <div className="mt-3 grid gap-1 text-sm text-base-muted">
              {[
                { label: "案例中心", href: "/showcase" },
                { label: "插件教程", href: "/guide" },
                { label: "课程中心", href: "/courses" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between rounded-lg border border-transparent px-3 py-2 transition hover:border-accent/30 hover:text-accent"
                >
                  {link.label}
                  <ChevronRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold text-accent">联系我们</h4>
            <div className="mt-3 space-y-2 text-sm text-base-muted">
              <p>工作时间：9:00 ~ 21:00</p>
              <p>微信扫码联系客服</p>
              <div className="flex h-28 w-28 items-center justify-center rounded-xl border border-accent/20 bg-ink/70">
                <span className="text-xs text-base-muted">二维码</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-surface/70 py-5 text-center text-xs text-base-muted">
          © 2026 圈门视觉 · 黔ICP备2025138845号-1
        </div>
      </div>
    </footer>
  );
}
