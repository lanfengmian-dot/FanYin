'use client';

import Layout from '../components/Layout';

export default function Assets() {
  return (
    <Layout>
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">📁 素材库</h2>
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
              + 上传素材
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-8 text-center">
            <div className="text-6xl mb-4">📂</div>
            <h3 className="text-xl font-semibold text-white mb-2">素材库为空</h3>
            <p className="text-white/50 mb-6">上传图片、音频、视频等素材吧！</p>
            <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all">
              + 上传第一个素材
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
