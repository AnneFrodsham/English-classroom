import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  ClipboardList, 
  BarChart3, 
  Users, 
  LogOut, 
  Share2,
  Wifi,
  WifiOff,
  Copy,
  Check
} from 'lucide-react';
import { useUserStore, useClassroomStore } from '../../store';
import { socketService } from '../../services/socketService';
import { QRCodeSVG } from 'qrcode.react';

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { user, setUser } = useUserStore();
  const classroom = useClassroomStore();
  
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [studentCount, setStudentCount] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate('/teacher/login');
      return;
    }

    // 设置教室信息
    classroom.setRoomId(user.roomId);
    classroom.setConnected(socketService.isConnected());

    // 监听事件
    const handleRoomState = (state: any) => {
      if (state) {
        classroom.setStudents(state.students || []);
        classroom.setCurrentTask(state.currentTask);
        setStudentCount(state.students?.length || 0);
      }
    };

    const handleMembersUpdate = (members: any) => {
      classroom.setStudents(members.students || []);
      setStudentCount(members.students?.length || 0);
    };

    const handleStudentJoined = (student: any) => {
      classroom.addStudent(student);
      setStudentCount((prev) => prev + 1);
    };

    const handleStudentLeft = (data: any) => {
      classroom.removeStudent(data.id);
      setStudentCount((prev) => Math.max(0, prev - 1));
    };

    socketService.on('room-state', handleRoomState);
    socketService.on('members-update', handleMembersUpdate);
    socketService.on('student-joined', handleStudentJoined);
    socketService.on('student-left', handleStudentLeft);

    // 获取房间状态
    socketService.getRoomState();

    return () => {
      socketService.off('room-state', handleRoomState);
      socketService.off('members-update', handleMembersUpdate);
      socketService.off('student-joined', handleStudentJoined);
      socketService.off('student-left', handleStudentLeft);
    };
  }, [user, navigate]);

  const handleLogout = () => {
    setUser(null);
    classroom.reset();
    socketService.disconnect();
    navigate('/');
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const copyRoomId = () => {
    navigator.clipboard.writeText(user?.roomId || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyJoinUrl = () => {
    const url = `${window.location.origin}/student/login?room=${user?.roomId}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const joinUrl = `${window.location.origin}/student/login?room=${user?.roomId}`;

  const menuItems = [
    {
      title: '备课',
      description: '创建阅读材料和写作任务',
      icon: BookOpen,
      href: '/teacher/planning',
      color: 'bg-blue-500',
    },
    {
      title: '任务管理',
      description: '发布和管理课堂任务',
      icon: ClipboardList,
      href: '/teacher/tasks',
      color: 'bg-green-500',
    },
    {
      title: '学生成果',
      description: '查看学生作业和统计',
      icon: BarChart3,
      href: '/teacher/results',
      color: 'bg-purple-500',
    },
  ];

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">教师控制台</h1>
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
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>{studentCount} 名学生在线</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center space-x-1 px-3 py-2 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors"
              >
                <Share2 className="h-4 w-4" />
                <span>分享</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            欢迎，{user.name}老师！
          </h2>
          <p className="text-gray-600 mt-1">
            选择下方功能开始您的云端教学
          </p>
        </div>

        {/* 功能卡片 */}
        <div className="grid md:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <button
              key={item.title}
              onClick={() => navigate(item.href)}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md hover:border-primary-300 transition-all group"
            >
              <div className={`w-12 h-12 ${item.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.description}
              </p>
            </button>
          ))}
        </div>

        {/* 快速统计 */}
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-primary-600">{studentCount}</div>
            <div className="text-sm text-gray-600">在线学生</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-green-600">
              {classroom.currentTask ? '1' : '0'}
            </div>
            <div className="text-sm text-gray-600">当前任务</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-purple-600">
              {classroom.submissions.size}
            </div>
            <div className="text-sm text-gray-600">已提交</div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-orange-600">
              {socketService.isConnected() ? '在线' : '离线'}
            </div>
            <div className="text-sm text-gray-600">服务器状态</div>
          </div>
        </div>
      </main>

      {/* 分享模态框 */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              邀请学生加入
            </h3>
            
            <div className="space-y-4">
              {/* 房间号 */}
              <div>
                <label className="label">房间号</label>
                <div className="flex space-x-2">
                  <div className="flex-1 px-4 py-3 bg-gray-100 rounded-lg font-mono text-lg text-center">
                    {user.roomId}
                  </div>
                  <button
                    onClick={copyRoomId}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {/* 二维码 */}
              <div className="flex justify-center py-4">
                <div className="p-4 bg-white border-2 border-gray-200 rounded-xl">
                  <QRCodeSVG value={joinUrl} size={160} />
                </div>
              </div>

              {/* 加入链接 */}
              <div>
                <label className="label">加入链接</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={joinUrl}
                    readOnly
                    className="input flex-1 text-sm"
                  />
                  <button
                    onClick={copyJoinUrl}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowShareModal(false)}
              className="w-full mt-6 btn-outline py-3"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
