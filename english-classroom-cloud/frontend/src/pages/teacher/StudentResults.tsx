import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, FileText, CheckCircle, Clock } from 'lucide-react';
import { useClassroomStore } from '../../store';
import { socketService } from '../../services/socketService';

export default function StudentResults() {
  const navigate = useNavigate();
  const classroom = useClassroomStore();
  
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);

  useEffect(() => {
    // 监听新提交
    const handleNewSubmission = (submission: any) => {
      setSubmissions((prev) => {
        const exists = prev.find((s) => s.studentId === submission.studentId);
        if (exists) {
          return prev.map((s) =>
            s.studentId === submission.studentId ? submission : s
          );
        }
        return [...prev, submission];
      });
      classroom.addSubmission(submission.studentId, submission);
    };

    const handleAllSubmissions = (allSubmissions: any[]) => {
      setSubmissions(allSubmissions);
      allSubmissions.forEach((sub) => {
        classroom.addSubmission(sub.studentId, sub);
      });
    };

    socketService.on('new-submission', handleNewSubmission);
    socketService.on('submission-updated', handleNewSubmission);
    socketService.on('all-submissions', handleAllSubmissions);

    // 获取所有提交
    socketService.getSubmissions();

    return () => {
      socketService.off('new-submission', handleNewSubmission);
      socketService.off('submission-updated', handleNewSubmission);
      socketService.off('all-submissions', handleAllSubmissions);
    };
  }, []);

  const onlineStudents = classroom.students.filter((s) => s.status === 'online');
  const submittedCount = submissions.length;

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
              <h1 className="text-xl font-semibold text-gray-900">学生成果</h1>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 统计卡片 */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{classroom.students.length}</div>
                <div className="text-sm text-gray-500">总学生数</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{onlineStudents.length}</div>
                <div className="text-sm text-gray-500">在线学生</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">{submittedCount}</div>
                <div className="text-sm text-gray-500">已提交</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {Math.max(0, classroom.students.length - submittedCount)}
                </div>
                <div className="text-sm text-gray-500">待提交</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 提交列表 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-4 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900">学生提交</h2>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {submissions.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <FileText className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>暂无提交</p>
                  </div>
                ) : (
                  submissions.map((sub) => (
                    <button
                      key={sub.studentId}
                      onClick={() => setSelectedSubmission(sub)}
                      className={`w-full p-4 text-left border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        selectedSubmission?.studentId === sub.studentId ? 'bg-blue-50' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{sub.studentName}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(sub.submittedAt).toLocaleString()}
                          </p>
                        </div>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* 提交详情 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 min-h-96">
              {selectedSubmission ? (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {selectedSubmission.studentName} 的作业
                      </h2>
                      <p className="text-sm text-gray-500">
                        提交时间: {new Date(selectedSubmission.submittedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* 阅读答案 */}
                  {selectedSubmission.readingAnswers && (
                    <div className="mb-6">
                      <h3 className="font-medium text-gray-900 mb-3">阅读理解答案</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        {Object.entries(selectedSubmission.readingAnswers).map(
                          ([key, value]: [string, any]) => (
                            <div key={key}>
                              <p className="text-sm font-medium text-gray-700">问题 {key}</p>
                              <p className="text-gray-900">{value}</p>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* 作文内容 */}
                  {selectedSubmission.writingContent && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-3">作文</h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-900 whitespace-pre-wrap">
                          {selectedSubmission.writingContent}
                        </p>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">
                        字数: {selectedSubmission.writingContent.length}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-96 text-gray-400">
                  <div className="text-center">
                    <FileText className="h-16 w-16 mx-auto mb-4" />
                    <p>选择左侧提交查看详情</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
