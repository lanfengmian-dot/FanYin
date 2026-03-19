'use client';

import { useEffect, useState, use } from 'react';
import Layout from '../../components/Layout';
import Link from 'next/link';

interface Script {
  id: string;
  title: string;
  synopsis: string;
  style: string;
  episodeCount: number;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function ScriptDetail({ params }: { params: Promise<{ id: string }> }) {
  const [script, setScript] = useState<Script | null>(null);
  const [loading, setLoading] = useState(true);
  const resolvedParams = use(params);

  useEffect(() => {
    loadScript();
  }, [resolvedParams.id]);

  const loadScript = async () => {
    try {
      const res = await fetch('/api/scripts');
      const scripts = await res.json();
      const found = scripts.find((s: Script) => s.id === resolvedParams.id);
      setScript(found || null);
    } catch (e) {
      console.error('加载失败', e);
    } finally {
      setLoading(false);
    }
  };

  // 风格标签
  const getStyleLabel = (style: string) => {
    const labels: Record<string, string> = {
      dramatic: '⚔️ 热血战斗',
      romance: '💕 甜宠恋爱',
      comedy: '😂 搞笑轻松',
      thriller: '🔍 悬疑惊悚'
    };
    return labels[style] || style;
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-8 flex items-center justify-center min-h-[60vh]">
          <div className="text-white/60">加载中...</div>
        </div>
      </Layout>
    );
  }

  if (!script) {
    return (
      <Layout>
        <div className="p-8 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <p className="text-white/60 mb-4">剧本不存在</p>
          <Link href="/scripts" className="text-purple-400 hover:text-purple-300">← 返回列表</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          {/* 顶部操作栏 */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Link href="/scripts" className="text-white/70 hover:text-white">
                ← 返回
              </Link>
              <h2 className="text-3xl font-bold text-white">{script.title}</h2>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors">
                ✏️ 编辑
              </button>
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors">
                📤 导出
              </button>
            </div>
          </div>

          {/* 剧本信息 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 mb-6">
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-3 py-1 bg-purple-500/30 rounded-full text-sm text-purple-200">
                {getStyleLabel(script.style)}
              </span>
              <span className="px-3 py-1 bg-blue-500/30 rounded-full text-sm text-blue-200">
                {script.episodeCount} 集
              </span>
            </div>
            <p className="text-white/70">{script.synopsis}</p>
            <p className="text-white/40 text-sm mt-4">
              创建于 {new Date(script.createdAt).toLocaleDateString('zh-CN')}
            </p>
          </div>

          {/* 剧本内容 */}
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
            <h3 className="text-xl font-bold text-white mb-4">📜 剧本内容</h3>
            {script.content ? (
              <div className="whitespace-pre-wrap text-white/90 leading-relaxed">
                {script.content}
              </div>
            ) : (
              <p className="text-white/50">暂无内容</p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
