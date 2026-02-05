import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, BookOpen, PenTool, Check, Clock } from 'lucide-react';
import { useReadingStore, useWritingStore, useClassroomStore } from '../../store';
import { socketService } from '../../services/socketService';
import type { ClassroomTask } from '../../types';

export default function TaskManagement() {
  const navigate = useNavigate();
  const { materials } = useReadingStore();
  const { tasks: writingTasks } = useWritingStore();
  const classroom = useClassroomStore();

  const [selectedReading, setSelectedReading] = useState<string>('');
  const [selectedWriting, setSelectedWriting] = useState<string>('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const handlePublish = () => {
    if (!selectedReading && !selectedWriting) {
      alert('请至少选择一项任务');
      return;
    }

    setIsPublishing(true);

    const readingMaterial = materials.find((m) => m.id === selectedReading);
    const writingTask = writingTasks.find((t) => t.id === selectedWriting);

    const task: ClassroomTask = {
      id: Date.now().toString(),
      title: readingMaterial?.title || writingTask?.title || '课堂任务',
      description: `阅读：${readingMaterial?.title || '无'} + 写作：${writingTask?.title || '无'}`,
      readingMaterial,
      writingTask,
      status: 'published',
      publishedAt: new Date().toISOString(),
    };

    // 通过 WebSocket 发布任务
    socketService.publishTask(task);
    classroom.setCurrentTask(task);

    setIsPublishing(false);
    setPublished(true);

    setTimeout(() => setPublished(false), 3000);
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
              <h1 className="text-xl font-semibold text-gray-900">任务管理</h1>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* 阅读材料选择 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-5 w-5 text-primary-600" />
              <h2 className="text-lg font-semibold text-gray-900">选择阅读材料</h2>
            </div>

            {materials.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>暂无阅读材料</p>
                <button
                  onClick={() => navigate('/teacher/planning')}
                  className="mt-2 text-primary-600 hover:underline"
                >
                  去备课页面生成
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {materials.map((material) => (
                  <label
                    key={material.id}
                    className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedReading === material.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="reading"
                      value={material.id}
                      checked={selectedReading === material.id}
                      onChange={(e) => setSelectedReading(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{material.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {material.wordCount}词 · {material.difficulty === 'easy' ? '简单' : material.difficulty === 'medium' ? '中等' : '困难'}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* 写作任务选择 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-2 mb-4">
              <PenTool className="h-5 w-5 text-secondary-600" />
              <h2 className="text-lg font-semibold text-gray-900">选择写作任务</h2>
            </div>

            {writingTasks.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>暂无写作任务</p>
                <button
                  onClick={() => navigate('/teacher/planning')}
                  className="mt-2 text-secondary-600 hover:underline"
                >
                  去备课页面生成
                </button>
              </div>
            ) : (
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {writingTasks.map((task) => (
                  <label
                    key={task.id}
                    className={`flex items-start p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedWriting === task.id
                        ? 'border-secondary-500 bg-secondary-50'
                        : 'border-gray-200 hover:border-secondary-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="writing"
                      value={task.id}
                      checked={selectedWriting === task.id}
                      onChange={(e) => setSelectedWriting(e.target.value)}
                      className="mt-1 mr-3"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{task.title}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {task.wordLimit.min}-{task.wordLimit.max}词
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 发布按钮 */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handlePublish}
            disabled={isPublishing || (!selectedReading && !selectedWriting)}
            className="flex items-center space-x-2 px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-all disabled:opacity-50 shadow-lg hover:shadow-xl"
          >
            {isPublishing ? (
              <>
                <Clock className="h-5 w-5 animate-spin" />
                <span>发布中...</span>
              </>
            ) : published ? (
              <>
                <Check className="h-5 w-5" />
                <span>已发布</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                <span>发布任务</span>
              </>
            )}
          </button>
        </div>

        {published && (
          <div className="mt-4 text-center text-green-600">
            任务已成功发布，学生将实时收到任务！
          </div>
        )}

        {/* 当前任务状态 */}
        {classroom.currentTask && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">当前任务</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{classroom.currentTask.title}</p>
                <p className="text-sm text-gray-500">
                  发布时间: {new Date(classroom.currentTask.publishedAt!).toLocaleString()}
                </p>
              </div>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                进行中
              </span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
