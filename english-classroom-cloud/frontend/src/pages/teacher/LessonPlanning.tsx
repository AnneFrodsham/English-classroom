import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, BookOpen, PenTool, Loader2, Check } from 'lucide-react';
import { llmService } from '../../services/llmService';
import { useLLMStore, useReadingStore, useWritingStore } from '../../store';
import type { ReadingMaterial, WritingTask } from '../../types';

export default function LessonPlanning() {
  const navigate = useNavigate();
  const { isConfigured } = useLLMStore();
  const { addMaterial, setCurrentMaterial } = useReadingStore();
  const { addTask: addWritingTask, setCurrentTask: setCurrentWritingTask } = useWritingStore();

  const [activeTab, setActiveTab] = useState<'reading' | 'writing'>('reading');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  // 阅读材料表单
  const [readingTopic, setReadingTopic] = useState('');
  const [readingDifficulty, setReadingDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [readingWordCount, setReadingWordCount] = useState(300);

  // 写作任务表单
  const [writingTopic, setWritingTopic] = useState('');
  const [writingType, setWritingType] = useState('narrative');
  const [writingMinWords, setWritingMinWords] = useState(80);
  const [writingMaxWords, setWritingMaxWords] = useState(120);

  const generateReadingMaterial = async () => {
    if (!isConfigured()) {
      alert('请先配置 AI 模型');
      return;
    }

    setIsGenerating(true);
    try {
      const material = await llmService.generateReadingMaterial(
        readingTopic,
        readingDifficulty,
        readingWordCount
      );

      const fullMaterial: ReadingMaterial = {
        id: Date.now().toString(),
        title: material.title || '未命名文章',
        content: material.content || '',
        difficulty: readingDifficulty,
        wordCount: readingWordCount,
        vocabulary: material.vocabulary || [],
        questions: material.questions || [],
      };

      addMaterial(fullMaterial);
      setCurrentMaterial(fullMaterial);
      setGenerated(true);
    } catch (error) {
      alert('生成失败，请检查 API 配置');
    } finally {
      setIsGenerating(false);
    }
  };

  const generateWritingTask = async () => {
    if (!isConfigured()) {
      alert('请先配置 AI 模型');
      return;
    }

    setIsGenerating(true);
    try {
      const task = await llmService.generateWritingTask(
        writingTopic,
        writingType,
        { min: writingMinWords, max: writingMaxWords }
      );

      const fullTask: WritingTask = {
        id: Date.now().toString(),
        title: task.title || '未命名任务',
        description: task.description || '',
        requirements: task.requirements || [],
        wordLimit: { min: writingMinWords, max: writingMaxWords },
        rubric: task.rubric || [],
        sampleEssay: task.sampleEssay,
      };

      addWritingTask(fullTask);
      setCurrentWritingTask(fullTask);
      setGenerated(true);
    } catch (error) {
      alert('生成失败，请检查 API 配置');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/teacher/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">AI 智能备课</h1>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 标签切换 */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => { setActiveTab('reading'); setGenerated(false); }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'reading'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>阅读材料</span>
          </button>
          <button
            onClick={() => { setActiveTab('writing'); setGenerated(false); }}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'writing'
                ? 'bg-secondary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            <PenTool className="h-5 w-5" />
            <span>写作任务</span>
          </button>
        </div>

        {activeTab === 'reading' ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              生成阅读材料
            </h2>

            <div className="space-y-6">
              <div>
                <label className="label">主题</label>
                <input
                  type="text"
                  value={readingTopic}
                  onChange={(e) => setReadingTopic(e.target.value)}
                  placeholder="例如：环境保护、科技生活、校园故事..."
                  className="input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">难度</label>
                  <select
                    value={readingDifficulty}
                    onChange={(e) => setReadingDifficulty(e.target.value as any)}
                    className="input"
                  >
                    <option value="easy">简单</option>
                    <option value="medium">中等</option>
                    <option value="hard">困难</option>
                  </select>
                </div>
                <div>
                  <label className="label">字数</label>
                  <input
                    type="number"
                    value={readingWordCount}
                    onChange={(e) => setReadingWordCount(parseInt(e.target.value))}
                    className="input"
                    min={100}
                    max={1000}
                    step={50}
                  />
                </div>
              </div>

              <button
                onClick={generateReadingMaterial}
                disabled={isGenerating || !readingTopic}
                className="w-full btn-primary py-3 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>生成中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>生成阅读材料</span>
                  </>
                )}
              </button>

              {generated && (
                <div className="p-4 bg-green-50 text-green-700 rounded-lg flex items-center space-x-2">
                  <Check className="h-5 w-5" />
                  <span>阅读材料已生成！请到任务管理页面发布。</span>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              生成写作任务
            </h2>

            <div className="space-y-6">
              <div>
                <label className="label">主题</label>
                <input
                  type="text"
                  value={writingTopic}
                  onChange={(e) => setWritingTopic(e.target.value)}
                  placeholder="例如：我的梦想、一次难忘的旅行..."
                  className="input"
                />
              </div>

              <div>
                <label className="label">作文类型</label>
                <select
                  value={writingType}
                  onChange={(e) => setWritingType(e.target.value)}
                  className="input"
                >
                  <option value="narrative">记叙文</option>
                  <option value="argumentative">议论文</option>
                  <option value="descriptive">描写文</option>
                  <option value="letter">书信</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">最少字数</label>
                  <input
                    type="number"
                    value={writingMinWords}
                    onChange={(e) => setWritingMinWords(parseInt(e.target.value))}
                    className="input"
                    min={50}
                    max={200}
                  />
                </div>
                <div>
                  <label className="label">最多字数</label>
                  <input
                    type="number"
                    value={writingMaxWords}
                    onChange={(e) => setWritingMaxWords(parseInt(e.target.value))}
                    className="input"
                    min={50}
                    max={500}
                  />
                </div>
              </div>

              <button
                onClick={generateWritingTask}
                disabled={isGenerating || !writingTopic}
                className="w-full btn-secondary py-3 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>生成中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    <span>生成写作任务</span>
                  </>
                )}
              </button>

              {generated && (
                <div className="p-4 bg-green-50 text-green-700 rounded-lg flex items-center space-x-2">
                  <Check className="h-5 w-5" />
                  <span>写作任务已生成！请到任务管理页面发布。</span>
                </div>
              )}
            </div>
          </div>
        )}

        {!isConfigured() && (
          <div className="mt-6 p-4 bg-yellow-50 text-yellow-700 rounded-lg">
            <p className="text-sm">
              提示：您尚未配置 AI 模型。请在登录时配置 API 密钥，或前往设置页面配置。
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
