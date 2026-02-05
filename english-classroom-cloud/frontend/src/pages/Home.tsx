import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Users, Sparkles, Cloud, Wifi } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600">
      {/* 导航栏 */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-white" />
              <span className="text-xl font-bold text-white">英语读写课堂</span>
              <span className="px-2 py-0.5 bg-green-500 text-white text-xs rounded-full">云端版</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-white/80 text-sm">
                <Cloud className="h-4 w-4 mr-1" />
                <span>云端部署</span>
              </div>
              <div className="flex items-center text-white/80 text-sm">
                <Wifi className="h-4 w-4 mr-1" />
                <span>全球访问</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero 区域 */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            初中英语读写课堂
          </h1>
          <p className="text-xl text-white/90 mb-4">
            基于大语言模型的智能英语教学系统
          </p>
          <p className="text-lg text-white/70 mb-8">
            云端部署，随时随地开展教学
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/teacher/login"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-xl font-semibold hover:bg-white/90 transition-all shadow-lg hover:shadow-xl"
            >
              <Users className="h-5 w-5 mr-2" />
              我是教师
            </Link>
            <Link
              to="/student/login"
              className="inline-flex items-center px-8 py-4 bg-secondary-500 text-white rounded-xl font-semibold hover:bg-secondary-600 transition-all shadow-lg hover:shadow-xl"
            >
              <BookOpen className="h-5 w-5 mr-2" />
              我是学生
            </Link>
          </div>
        </div>

        {/* 功能特性 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI 智能备课</h3>
            <p className="text-white/70 text-sm">
              自动生成阅读材料、思维导图、写作任务
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-secondary-500 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">互动阅读</h3>
            <p className="text-white/70 text-sm">
              思维导图、表格填写、深度理解
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
              <PenTool className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">智能批改</h3>
            <p className="text-white/70 text-sm">
              AI 实时批改作文，提供详细反馈
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <Cloud className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">云端同步</h3>
            <p className="text-white/70 text-sm">
              全球访问，实时同步，无需配置
            </p>
          </div>
        </div>

        {/* 支持的 AI 模型 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold text-white text-center mb-6">
            支持多种大语言模型
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 bg-white/20 rounded-lg text-white">
              OpenAI GPT-4
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-lg text-white">
              DeepSeek
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-lg text-white">
              Gemma 3
            </div>
            <div className="px-4 py-2 bg-white/20 rounded-lg text-white">
              通义千问
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white/5 border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/60 text-sm">
            初中英语读写课堂云端版 - 让英语教学更智能、更便捷
          </p>
        </div>
      </footer>
    </div>
  );
}
