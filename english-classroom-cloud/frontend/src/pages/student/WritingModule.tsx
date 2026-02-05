import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PenTool, Send, CheckCircle, Loader2 } from 'lucide-react';
import { useClassroomStore, useUserStore, useLLMStore } from '../../store';
import { socketService } from '../../services/socketService';
import { llmService } from '../../services/llmService';

export default function WritingModule() {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const { isConfigured } = useLLMStore();
  const classroom = useClassroomStore();
  
  const [content, setContent] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isGettingFeedback, setIsGettingFeedback] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);

  const writingTask = classroom.currentTask?.writingTask;

  useEffect(() => {
    if (!writingTask) {
      navigate('/student/dashboard');
    }
  }, [writingTask, navigate]);

  const wordCount = content.trim().split(/\s+/).filter((w) => w.length > 0).length;

  const handleSubmit = async () => {
    if (!user || !writingTask) return;

    // 提交到服务器
    const submission = {
      taskId: classroom.currentTask?.id,
      studentId: user.id,
      studentName: user.name,
      writingContent: content,
      wordCount,
      submittedAt: new Date().toISOString(),
    };

    socketService.submitWork(submission);
    setSubmitted(true);

    // 如果配置了 AI，获取反馈
    if (isConfigured()) {
      setIsGettingFeedback(true);
      try {
        const result = await llmService.gradeEssay(content, writingTask);
        setFeedback(result);
      } catch (error) {
        console.error('获取反馈失败:', error);
      } finally {
        setIsGettingFeedback(false);
      }
    }
  };

  if (!writingTask) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/student/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h1 className="text-xl font-semibold text-gray-900">写作任务</h1>
            </div>
            <button
              onClick={handleSubmit}
              disabled={submitted || wordCount < writingTask.wordLimit.min}
              className="flex items-center space-x-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors disabled:opacity-50"
            >
              {submitted ? (
                <>
                  <CheckCircle className="h-4 w-4" />
                  <span>已提交</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>提交</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 任务信息 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            {writingTask.title}
          </h2>
          <p className="text-gray-600 mb-4">{writingTask.description}</p>
          
          <div className="space-y-3">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">写作要求:</h4>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {writingTask.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex items-center space-x-4 text-sm">
              <span className="text-gray-500">
                字数要求: {writingTask.wordLimit.min}-{writingTask.wordLimit.max} 词
              </span>
              <span className="text-gray-500">·</span>
              <span className={`font-medium ${
                wordCount >= writingTask.wordLimit.min && wordCount <= writingTask.wordLimit.max
                  ? 'text-green-600'
                  : wordCount > writingTask.wordLimit.max
                  ? 'text-red-600'
                  : 'text-gray-600'
              }`}>
                当前: {wordCount} 词
              </span>
            </div>
          </div>
        </div>

        {/* 写作区域 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="开始写作..."
            className="w-full min-h-[400px] p-4 border border-gray-200 rounded-lg resize-y focus:ring-2 focus:ring-secondary-500 focus:border-transparent outline-none"
            disabled={submitted}
          />
        </div>

        {/* 提交状态 */}
        {submitted && (
          <div className="bg-green-50 text-green-700 rounded-xl p-6 mb-6">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="h-6 w-6" />
              <h3 className="text-lg font-semibold">作文已提交！</h3>
            </div>
            <p>老师将收到你的作文。</p>
          </div>
        )}

        {/* AI 反馈 */}
        {isGettingFeedback && (
          <div className="bg-blue-50 rounded-xl p-6 mb-6">
            <div className="flex items-center space-x-2">
              <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              <span className="text-blue-700">AI 正在批改你的作文...</span>
            </div>
          </div>
        )}

        {feedback && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI 批改反馈</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-3xl font-bold text-primary-600">
                  {feedback.score}
                </div>
                <div className="text-gray-600">总分</div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-2">总体评价</h4>
                <p className="text-gray-600">{feedback.overallComment}</p>
              </div>

              {feedback.suggestions && feedback.suggestions.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">改进建议</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {feedback.suggestions.map((suggestion: string, index: number) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}

              {feedback.grammarIssues && feedback.grammarIssues.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">语法问题</h4>
                  <div className="space-y-2">
                    {feedback.grammarIssues.map((issue: any, index: number) => (
                      <div key={index} className="p-3 bg-red-50 rounded-lg">
                        <p className="text-red-700 line-through">{issue.original}</p>
                        <p className="text-green-700">{issue.suggestion}</p>
                        <p className="text-gray-600 text-sm mt-1">{issue.explanation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {feedback.vocabularySuggestions && feedback.vocabularySuggestions.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">词汇建议</h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1">
                    {feedback.vocabularySuggestions.map((suggestion: string, index: number) => (
                      <li key={index}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
