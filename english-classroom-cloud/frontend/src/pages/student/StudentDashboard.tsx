import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, PenTool, LogOut, Wifi, WifiOff, CheckCircle, Clock } from 'lucide-react';
import { useUserStore, useClassroomStore } from '../../store';
import { socketService } from '../../services/socketService';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useUserStore();
  const classroom = useClassroomStore();
  
  const [hasTask, setHasTask] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/student/login');
      return;
    }

    // 设置教室信息
    classroom.setRoomId(user.roomId);
    classroom.setConnected(socketService.isConnected());

    // 监听新任务
    const handleNewTask = (task: any) => {
      classroom.setCurrentTask(task);
      setHasTask(true);
      alert('老师发布了新任务！');
    };

    // 监听教师离开
    const handleTeacherLeft = () => {
      alert('教师已离开教室');
    };

    socketService.on('new-task', handleNewTask);
    socketService.on('task-updated', handleNewTask);
    socketService.on('teacher-left', handleTeacherLeft);

    // 获取房间状态
    socketService.getRoomState();

    return () => {
      socketService.off('new-task', handleNewTask);
      socketService.off('task-updated', handleNewTask);
      socketService.off('teacher-left', handleTeacherLeft);
    };
  }, [user, navigate]);

  const handleLogout = () => {
    setUser(null);
    classroom.reset();
    socketService.disconnect();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-secondary-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">学生端</h1>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>房间: {user.roomId}</span>
                    {socketService.isConnected() ? (
                      <Wifi className="h-4 w-4 text-green-500" />
                    ) : (
                      <WifiOff className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">{user.name}</span>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            欢迎，{user.name}！
          </h2>
          <p className="text-gray-600 mt-1">
            等待老师发布任务，开始你的学习之旅
          </p>
        </div>

        {/* 任务状态 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">当前任务</h3>
          {classroom.currentTask ? (
            <div>
              <div className="flex items-center justify-between mb-4">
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
              <div className="flex space-x-3">
                {classroom.currentTask.readingMaterial && (
                  <button
                    onClick={() => navigate('/student/reading')}
                    className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>开始阅读</span>
                  </button>
                )}
                {classroom.currentTask.writingTask && (
                  <button
                    onClick={() => navigate('/student/writing')}
                    className="flex items-center space-x-2 px-4 py-2 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700 transition-colors"
                  >
                    <PenTool className="h-4 w-4" />
                    <span>开始写作</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <Clock className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>暂无任务，请等待老师发布</p>
            </div>
          )}
        </div>

        {/* 学习进度 */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">阅读任务</h3>
            </div>
            <p className="text-gray-600 text-sm">
              {classroom.currentTask?.readingMaterial
                ? '有阅读任务待完成'
                : '暂无阅读任务'}
            </p>
            {classroom.currentTask?.readingMaterial && (
              <button
                onClick={() => navigate('/student/reading')}
                className="mt-4 text-primary-600 hover:underline text-sm"
              >
                去阅读 →
              </button>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <PenTool className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">写作任务</h3>
            </div>
            <p className="text-gray-600 text-sm">
              {classroom.currentTask?.writingTask
                ? '有写作任务待完成'
                : '暂无写作任务'}
            </p>
            {classroom.currentTask?.writingTask && (
              <button
                onClick={() => navigate('/student/writing')}
                className="mt-4 text-secondary-600 hover:underline text-sm"
              >
                去写作 →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
