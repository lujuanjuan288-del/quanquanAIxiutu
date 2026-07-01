"use client";

import { useState } from "react";
import { Menu, X, Download, ExternalLink } from "lucide-react";

const navLinks = [
  { label: "AI在线修图工具", href: "/" },
  { label: "插件下载", href: "/download" },
  { label: "作品案例", href: "/showcase" },
  { label: "购买会员", href: "/vip" },
  { label: "教学/帮助", href: "/guide" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-surface/60 bg-surface/90 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 text-accent no-underline">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-accent/30 bg-ink/70 text-lg font-bold">
            圈
          </span>
          <div className="leading-tight">
            <span className="text-lg font-semibold text-base">圈圈AI修图</span>
            <p className="text-xs text-accent">智能修图 高效出图</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-base-muted transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <button className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink shadow-sm transition hover:bg-accent-soft">
            网页充值
          </button>
          <button className="rounded-full border border-accent/40 bg-ink/70 px-4 py-1.5 text-sm font-medium text-base transition hover:border-accent hover:text-accent">
            登录 / 注册
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 text-accent lg:hidden"
          aria-label="开合导航菜单"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div className="mx-auto max-w-7xl space-y-3 px-4 pb-5">
            <div className="grid gap-1 rounded-2xl border border-accent/20 bg-ink/90 p-3 shadow-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm text-base-muted transition hover:bg-surface/60 hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="grid gap-2 rounded-2xl border border-accent/20 bg-ink/90 p-3 shadow-sm text-sm">
              <button className="flex items-center justify-between rounded-lg bg-accent px-4 py-2 font-semibold text-ink">
                网页充值
                <ExternalLink size={14} />
              </button>
              <button className="flex items-center justify-between rounded-lg border border-accent/20 bg-surface/70 px-4 py-2 text-base">
                登录 / 注册
                <ExternalLink size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
