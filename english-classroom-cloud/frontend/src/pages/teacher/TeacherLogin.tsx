import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Sparkles } from 'lucide-react';
import { useUserStore, useLLMStore } from '../../store';
import { socketService } from '../../services/socketService';
import { llmService } from '../../services/llmService';
import { Link } from 'react-router-dom';

export default function TeacherLogin() {
  const navigate = useNavigate();
  const { setUser } = useUserStore();
  const { config: llmConfig, setConfig: setLLMConfig } = useLLMStore();
  
  const [name, setName] = useState('');
  const [roomId, setRoomId] = useState('');
  const [step, setStep] = useState(1);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState('');
  
  // LLM 配置
  const [apiKey, setApiKey] = useState(llmConfig?.apiKey || '');
  const [provider, setProvider] = useState<'openai' | 'deepseek' | 'gemma3' | 'qwen'>(
    llmConfig?.provider || 'deepseek'
  );

  const generateRoomId = () => {
    const id = Math.random().toString(36).substring(2, 8).toUpperCase();
    setRoomId(id);
  };

  const handleConnect = async () => {
    if (!name.trim()) {
      setError('请输入您的姓名');
      return;
    }
    if (!roomId.trim()) {
      setError('请输入或生成房间号');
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
      socketService.joinRoom(roomId, 'teacher', name);

      // 保存用户信息
      setUser({
        id: socketService.getSocketId() || '',
        name: name.trim(),
        role: 'teacher',
        roomId: roomId.trim(),
      });

      // 保存 LLM 配置
      if (apiKey.trim()) {
        const config = {
          provider,
          apiKey: apiKey.trim(),
          model: provider === 'openai' ? 'gpt-4' : 
                 provider === 'deepseek' ? 'deepseek-chat' :
                 provider === 'gemma3' ? 'gemma-3-27b-it' : 'qwen-turbo',
          temperature: 0.7,
          maxTokens: 2000,
        };
        setLLMConfig(config);
        llmService.setConfig(config);
      }

      // 跳转到教师仪表板
      navigate('/teacher/dashboard');
    } catch (err: any) {
      setError('连接失败: ' + (err.message || '未知错误'));
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 flex items-center justify-center p-4">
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
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-primary-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">教师登录</h1>
            <p className="text-gray-500 mt-2">创建或加入云端教室</p>
          </div>

          {step === 1 ? (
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
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value.toUpperCase())}
                    placeholder="输入房间号或生成"
                    className="input flex-1"
                    maxLength={6}
                  />
                  <button
                    onClick={generateRoomId}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
                  >
                    生成
                  </button>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  学生将使用此房间号加入您的教室
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                onClick={() => setStep(2)}
                className="w-full btn-primary py-3"
              >
                下一步
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-5 w-5 text-primary-600" />
                <span className="font-medium text-gray-900">AI 模型配置（可选）</span>
              </div>

              <div>
                <label className="label">AI 提供商</label>
                <select
                  value={provider}
                  onChange={(e) => setProvider(e.target.value as any)}
                  className="input"
                >
                  <option value="deepseek">DeepSeek</option>
                  <option value="openai">OpenAI</option>
                  <option value="gemma3">Gemma 3</option>
                  <option value="qwen">通义千问</option>
                </select>
              </div>

              <div>
                <label className="label">API 密钥</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="输入您的 API 密钥"
                  className="input"
                />
                <p className="text-sm text-gray-500 mt-2">
                  配置后可使用 AI 智能备课和批改功能
                </p>
              </div>

              {error && (
                <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 btn-outline py-3"
                >
                  返回
                </button>
                <button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className="flex-1 btn-primary py-3 disabled:opacity-50"
                >
                  {isConnecting ? '连接中...' : '进入教室'}
                </button>
              </div>
            </div>
          )}

          {/* 服务器信息 */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>已连接到云端服务器</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
