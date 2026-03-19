'use client';

import { useState } from 'react';
import Layout from '../components/Layout';
import { useRouter } from 'next/navigation';

export default function NewScript() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    synopsis: '',
    style: 'dramatic',
    episodeCount: 1
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    
    try {
      const res = await fetch('/api/scripts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      const savedScript = await res.json();
      alert('剧本保存成功！');
      router.push('/scripts');
    } catch (e) {
      console.error('保存失败', e);
      alert('保存失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <button 
              onClick={() => router.back()}
              className="text-white/70 hover:text-white"
            >
              ← 返回
            </button>
            <h2 className="text-3xl font-bold text-white">📝 新建剧本</h2>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 剧本标题 */}
              <div>
                <label className="block text-white font-medium mb-2">剧本标题</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                  placeholder="例如：觉醒之路"
                  required
                />
              </div>

              {/* 故事简介 */}
              <div>
                <label className="block text-white font-medium mb-2">故事简介</label>
                <textarea
                  value={formData.synopsis}
                  onChange={(e) => setFormData({...formData, synopsis: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500 h-32"
                  placeholder="描述一下你的玄幻故事..."
                  required
                />
              </div>

              {/* 风格选择 */}
              <div>
                <label className="block text-white font-medium mb-2">剧本风格</label>
                <select
                  value={formData.style}
                  onChange={(e) => setFormData({...formData, style: e.target.value})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="dramatic">⚔️ 热血战斗</option>
                  <option value="romance">💕 甜宠恋爱</option>
                  <option value="comedy">😂 搞笑轻松</option>
                  <option value="thriller">🔍 悬疑惊悚</option>
                </select>
              </div>

              {/* 集数 */}
              <div>
                <label className="block text-white font-medium mb-2">生成集数</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={formData.episodeCount}
                  onChange={(e) => setFormData({...formData, episodeCount: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              {/* 生成按钮 */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? '🎬 保存中...' : '🚀 保存剧本'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
