'use client';

import Layout from '../components/Layout';

export default function AIGenerate() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">🤖 AI 生成</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* AI 剧本生成 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-white mb-2">AI 剧本生成</h3>
              <p className="text-white/60 mb-4">输入故事梗概，AI 自动生成完整剧本</p>
              <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                开始使用
              </button>
            </div>

            {/* AI 角色生成 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-white mb-2">AI 角色生成</h3>
              <p className="text-white/60 mb-4">描述角色特征，AI 生成角色形象</p>
              <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                开始使用
              </button>
            </div>

            {/* AI 图像生成 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <div className="text-4xl mb-4">🖼️</div>
              <h3 className="text-xl font-bold text-white mb-2">AI 图像生成</h3>
              <p className="text-white/60 mb-4">输入画面描述，AI 生成精美图片</p>
              <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                开始使用
              </button>
            </div>

            {/* AI 视频生成 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-bold text-white mb-2">AI 视频生成</h3>
              <p className="text-white/60 mb-4">分镜或描述，AI 生成动画视频</p>
              <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
                开始使用
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
