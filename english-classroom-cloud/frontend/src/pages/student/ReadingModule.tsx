import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Send, CheckCircle } from 'lucide-react';
import { useClassroomStore, useUserStore } from '../../store';
import { socketService } from '../../services/socketService';

export default function ReadingModule() {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const classroom = useClassroomStore();
  
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const readingMaterial = classroom.currentTask?.readingMaterial;

  useEffect(() => {
    if (!readingMaterial) {
      navigate('/student/dashboard');
    }
  }, [readingMaterial, navigate]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    if (!user) return;

    const submission = {
      taskId: classroom.currentTask?.id,
      studentId: user.id,
      studentName: user.name,
      readingAnswers: answers,
      submittedAt: new Date().toISOString(),
    };

    socketService.submitWork(submission);
    setSubmitted(true);

    setTimeout(() => {
      navigate('/student/dashboard');
    }, 2000);
  };

  if (!readingMaterial) return null;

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
              <h1 className="text-xl font-semibold text-gray-900">阅读理解</h1>
            </div>
            <button
              onClick={handleSubmit}
              disabled={submitted}
              className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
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
        {/* 文章标题 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {readingMaterial.title}
          </h2>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{readingMaterial.wordCount} 词</span>
            <span>·</span>
            <span>
              {readingMaterial.difficulty === 'easy'
                ? '简单'
                : readingMaterial.difficulty === 'medium'
                ? '中等'
                : '困难'}
            </span>
          </div>
        </div>

        {/* 文章内容 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="prose max-w-none">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {readingMaterial.content}
            </p>
          </div>
        </div>

        {/* 词汇表 */}
        {readingMaterial.vocabulary && readingMaterial.vocabulary.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">重点词汇</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {readingMaterial.vocabulary.map((word, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">{word.word}</span>
                    {word.phonetic && (
                      <span className="text-gray-500 text-sm">{word.phonetic}</span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{word.meaning}</p>
                  {word.example && (
                    <p className="text-gray-500 text-sm mt-1 italic">{word.example}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 问题 */}
        {readingMaterial.questions && readingMaterial.questions.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">理解问题</h3>
            <div className="space-y-6">
              {readingMaterial.questions.map((question, index) => (
                <div key={question.id} className="border-b border-gray-100 pb-6 last:border-0">
                  <p className="font-medium text-gray-900 mb-3">
                    {index + 1}. {question.question}
                  </p>
                  {question.hint && (
                    <p className="text-sm text-gray-500 mb-3">提示: {question.hint}</p>
                  )}
                  <textarea
                    value={answers[question.id] || ''}
                    onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                    placeholder="请输入你的答案..."
                    className="input min-h-[100px] resize-y"
                    disabled={submitted}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {submitted && (
          <div className="mt-6 p-4 bg-green-50 text-green-700 rounded-lg text-center">
            <CheckCircle className="h-6 w-6 mx-auto mb-2" />
            <p>答案已提交！</p>
          </div>
        )}
      </main>
    </div>
  );
}
