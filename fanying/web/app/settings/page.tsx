'use client';

import Layout from '../components/Layout';

export default function Settings() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">⚙️ 项目设置</h2>

          <div className="space-y-6">
            {/* API 密钥设置 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-white mb-4">🔑 API 密钥</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 mb-2">AI 图像生成 API Key</label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="请输入 API Key"
                  />
                </div>
                <div>
                  <label className="block text-white/70 mb-2">AI 视频生成 API Key</label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="请输入 API Key"
                  />
                </div>
              </div>
            </div>

            {/* 个人信息 */}
            <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
              <h3 className="text-xl font-bold text-white mb-4">👤 个人信息</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/70 mb-2">昵称</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:border-purple-500"
                    placeholder="雷哥"
                    defaultValue="雷哥"
                  />
                </div>
              </div>
            </div>

            {/* 保存按钮 */}
            <button className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
              保存设置
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
