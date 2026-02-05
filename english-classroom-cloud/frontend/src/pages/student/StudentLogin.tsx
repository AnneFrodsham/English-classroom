import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Users } from 'lucide-react';
import { useUserStore } from '../../store';
import { socketService } from '../../services/socketService';

export default function StudentLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setUser } = useUserStore();
  
  // 从 URL 参数获取房间号
  const roomFromUrl = searchParams.get('room') || '';
  
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState(roomFromUrl);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');

  const handleConnect = async () => {
    if (!name.trim()) {
      setError('请输入您的姓名');
      return;
    }
    if (!roomId.trim()) {
      setError('请输入房间号');
      return;
    }

    setIsConnecting(true);
    setError('');

    try {
      // 确保已连接服务器
      if (!socketService.isConnected()) {
        await socketService.connect();
      }

      // 加入房间
      socketService.joinRoom(roomId.toUpperCase(), 'student', name);

      // 保存用户信息
      setUser({
        id: socketService.getSocketId() || '',
        name: name.trim(),
        role: 'student',
        roomId: roomId.toUpperCase().trim(),
      });

      // 跳转到学生仪表板
      navigate('/student/dashboard');
    } catch (err: any) {
      setError('连接失败: ' + (err.message || '未知错误'));
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-600 via-secondary-700 to-primary-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* 返回按钮 */}
        <Link
          to="/"
          className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-1" />
          返回首页
        </Link>

        {/* 登录卡片 */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-secondary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">学生登录</h1>
            <p className="text-gray-500 mt-2">加入云端教室开始学习</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="label">您的姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入您的姓名"
                className="input"
              />
            </div>

            <div>
              <label className="label">房间号</label>
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                placeholder="请输入教师提供的房间号"
                className="input"
                maxLength={6}
              />
              <p className="text-sm text-gray-500 mt-2">
                向教师询问房间号后输入
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full btn-secondary py-3 disabled:opacity-50"
            >
              {isConnecting ? '连接中...' : '加入教室'}
            </button>
          </div>

          {/* 提示信息 */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-start space-x-3 text-sm text-gray-500">
              <Users className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <p>
                学生可以通过房间号加入教师的云端教室，实时接收任务并提交作业。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
