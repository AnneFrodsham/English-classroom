import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { socketService } from './services/socketService';
import { useUserStore } from './store';

// 页面组件
import Home from './pages/Home';
import TeacherLogin from './pages/teacher/TeacherLogin';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import LessonPlanning from './pages/teacher/LessonPlanning';
import TaskManagement from './pages/teacher/TaskManagement';
import StudentResults from './pages/teacher/StudentResults';
import StudentLogin from './pages/student/StudentLogin';
import StudentDashboard from './pages/student/StudentDashboard';
import ReadingModule from './pages/student/ReadingModule';
import WritingModule from './pages/student/WritingModule';

function App() {
  const { user } = useUserStore();

  useEffect(() => {
    // 应用启动时尝试连接服务器
    const connectSocket = async () => {
      try {
        await socketService.connect();
      } catch (error) {
        console.log('初始连接失败，将在需要时重试');
      }
    };

    connectSocket();

    return () => {
      socketService.disconnect();
    };
  }, []);

  return (
    <Router>
      <Routes>
        {/* 首页 */}
        <Route path="/" element={<Home />} />
        
        {/* 教师端路由 */}
        <Route path="/teacher/login" element={<TeacherLogin />} />
        <Route 
          path="/teacher/dashboard" 
          element={user?.role === 'teacher' ? <TeacherDashboard /> : <Navigate to="/teacher/login" />} 
        />
        <Route 
          path="/teacher/planning" 
          element={user?.role === 'teacher' ? <LessonPlanning /> : <Navigate to="/teacher/login" />} 
        />
        <Route 
          path="/teacher/tasks" 
          element={user?.role === 'teacher' ? <TaskManagement /> : <Navigate to="/teacher/login" />} 
        />
        <Route 
          path="/teacher/results" 
          element={user?.role === 'teacher' ? <StudentResults /> : <Navigate to="/teacher/login" />} 
        />
        
        {/* 学生端路由 */}
        <Route path="/student/login" element={<StudentLogin />} />
        <Route 
          path="/student/dashboard" 
          element={user?.role === 'student' ? <StudentDashboard /> : <Navigate to="/student/login" />} 
        />
        <Route 
          path="/student/reading" 
          element={user?.role === 'student' ? <ReadingModule /> : <Navigate to="/student/login" />} 
        />
        <Route 
          path="/student/writing" 
          element={user?.role === 'student' ? <WritingModule /> : <Navigate to="/student/login" />} 
        />
        
        {/* 404 重定向 */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
