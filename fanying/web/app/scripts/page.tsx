'use client';

import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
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

export default function Scripts() {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [loading, setLoading] = useState(true);

  // 加载剧本列表
  const loadScripts = async () => {
    try {
      const res = await fetch('/api/scripts');
      const data = await res.json();
      setScripts(data);
    } catch (e) {
      console.error('加载失败', e);
    } finally {
      setLoading(false);
    }
  };

  // 删除剧本
  const deleteScript = async (id: string) => {
    if (!confirm('确定要删除这个剧本吗？')) return;
    
    try {
      await fetch('/api/scripts', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      loadScripts();
    } catch (e) {
      console.error('删除失败', e);
    }
  };

  useEffect(() => {
    loadScripts();
  }, []);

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

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">📝 剧本管理</h2>
            <Link href="/script">
              <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                + 新建剧本
              </button>
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-16 text-white/60">
              加载中...
            </div>
          ) : scripts.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-8 text-center">
              <div className="text-6xl mb-4">📖</div>
              <h3 className="text-xl font-semibold text-white mb-2">还没有剧本</h3>
              <p className="text-white/50 mb-6">开始创作你的第一个剧本吧！</p>
              <Link href="/script">
                <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                  + 创建第一个剧本
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {scripts.map((script) => (
                <div key={script.id} className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6 hover:bg-white/15 transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Link href={`/scripts/${script.id}`} className="text-xl font-bold text-white hover:text-purple-400 transition-colors">
                          {script.title}
                        </Link>
                        <span className="px-3 py-1 bg-purple-500/30 rounded-full text-sm text-purple-200">
                          {getStyleLabel(script.style)}
                        </span>
                        <span className="px-3 py-1 bg-blue-500/30 rounded-full text-sm text-blue-200">
                          {script.episodeCount} 集
                        </span>
                      </div>
                      <p className="text-white/60 mb-3 line-clamp-2">{script.synopsis}</p>
                      <p className="text-white/40 text-sm">创建于 {new Date(script.createdAt).toLocaleDateString('zh-CN')}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/scripts/${script.id}`}>
                        <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
                          👁️
                        </button>
                      </Link>
                      <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors">
                        ✏️
                      </button>
                      <button 
                        onClick={() => deleteScript(script.id)}
                        className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-300 transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
