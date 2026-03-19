'use client';

import Layout from './components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          {/* 欢迎区域 */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">欢迎回来，雷哥！👋</h2>
            <p className="text-white/70">今天又有什么新想法？</p>
          </div>

          {/* 快速操作 */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Link href="/script" className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl p-6 text-center transition-all block">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-white font-semibold mb-1">新建剧本</h3>
              <p className="text-white/50 text-sm">创建新剧本</p>
            </Link>
            <Link href="/characters" className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl p-6 text-center transition-all block">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="text-white font-semibold mb-1">设计角色</h3>
              <p className="text-white/50 text-sm">创建新角色</p>
            </Link>
            <Link href="/storyboards" className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl p-6 text-center transition-all block">
              <div className="text-4xl mb-3">🎬</div>
              <h3 className="text-white font-semibold mb-1">生成分镜</h3>
              <p className="text-white/50 text-sm">生成分镜画面</p>
            </Link>
            <Link href="/ai" className="bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl p-6 text-center transition-all block">
              <div className="text-4xl mb-3">🤖</div>
              <h3 className="text-white font-semibold mb-1">AI 生成</h3>
              <p className="text-white/50 text-sm">使用 AI 创作</p>
            </Link>
          </div>

          {/* 最近项目 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
            <h3 className="text-xl font-bold text-white mb-4">📚 最近剧本</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="text-2xl">📖</div>
                  <div>
                    <h4 className="text-white font-medium">凡相仙骨</h4>
                    <p className="text-white/50 text-sm">最后编辑：刚刚</p>
                  </div>
                </div>
                <Link href="/scripts/1773910515894" className="text-white/70 hover:text-white">打开</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
