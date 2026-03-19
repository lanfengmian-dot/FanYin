'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  name: string;
  path: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: '工作台', path: '/', icon: '🏠' },
  { name: '剧本管理', path: '/scripts', icon: '📝' },
  { name: '角色管理', path: '/characters', icon: '👥' },
  { name: '分镜管理', path: '/storyboards', icon: '🎬' },
  { name: '素材库', path: '/assets', icon: '📁' },
  { name: 'AI 生成', path: '/ai', icon: '🤖' },
  { name: '项目设置', path: '/settings', icon: '⚙️' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* 侧边栏 */}
      <aside className="w-64 bg-black/30 backdrop-blur-xl border-r border-white/10">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl">✨</span>
            <span className="text-xl font-bold text-white">凡影</span>
          </Link>
        </div>

        {/* 导航 */}
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
              return (
                <li key={item.path}>
                  <Link
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-purple-500/30 border border-purple-400 text-white'
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col">
        {/* 顶部栏 */}
        <header className="h-16 bg-black/30 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-6">
          <h1 className="text-lg font-semibold text-white">
            {navItems.find(item => pathname === item.path || pathname.startsWith(item.path + '/'))?.name || '凡影'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="p-2 text-white/70 hover:text-white transition-colors">
              🔔
            </button>
            <div className="w-10 h-10 rounded-full bg-purple-500/30 flex items-center justify-center text-white">
              雷
            </div>
          </div>
        </header>

        {/* 页面内容 */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
