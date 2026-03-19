'use client';

import Layout from '../components/Layout';

export default function Storyboards() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">🎬 分镜管理</h2>
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
              + 新建分镜
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-8 text-center">
            <div className="text-6xl mb-4">🎞️</div>
            <h3 className="text-xl font-semibold text-white mb-2">还没有分镜</h3>
            <p className="text-white/50 mb-6">开始创建你的第一个分镜吧！</p>
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
              + 创建第一个分镜
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
