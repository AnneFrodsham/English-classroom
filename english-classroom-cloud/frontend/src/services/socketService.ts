import { io, Socket } from 'socket.io-client';
import type { ClassroomTask, StudentInfo } from '../types';

// 云服务器地址 - 部署后需要更新为实际的服务器地址
// 默认使用 Render 免费服务
const CLOUD_SERVER_URL = import.meta.env.VITE_SERVER_URL || 'https://english-classroom-server.onrender.com';

class SocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Function[]> = new Map();

  // 连接到服务器
  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.socket = io(CLOUD_SERVER_URL, {
          transports: ['websocket', 'polling'],
          reconnection: true,
          reconnectionAttempts: 5,
          reconnectionDelay: 1000,
        });

        this.socket.on('connect', () => {
          console.log('✅ 已连接到云服务器:', CLOUD_SERVER_URL);
          resolve();
        });

        this.socket.on('connect_error', (error) => {
          console.error('❌ 连接服务器失败:', error);
          reject(error);
        });

        this.socket.on('disconnect', (reason) => {
          console.log('🔌 与服务器断开连接:', reason);
        });

        this.socket.on('error', (error) => {
          console.error('❌ 服务器错误:', error);
        });

        // 监听房间状态更新
        this.socket.on('room-state', (state) => {
          this.emit('room-state', state);
        });

        // 监听新任务
        this.socket.on('new-task', (task) => {
          this.emit('new-task', task);
        });

        // 监听任务更新
        this.socket.on('task-updated', (task) => {
          this.emit('task-updated', task);
        });

        // 监听成员更新
        this.socket.on('members-update', (members) => {
          this.emit('members-update', members);
        });

        // 监听学生加入
        this.socket.on('student-joined', (student) => {
          this.emit('student-joined', student);
        });

        // 监听学生离开
        this.socket.on('student-left', (data) => {
          this.emit('student-left', data);
        });

        // 监听教师离开
        this.socket.on('teacher-left', () => {
          this.emit('teacher-left');
        });

        // 监听新提交
        this.socket.on('new-submission', (submission) => {
          this.emit('new-submission', submission);
        });

        // 监听提交更新
        this.socket.on('submission-updated', (submission) => {
          this.emit('submission-updated', submission);
        });

        // 监听所有提交
        this.socket.on('all-submissions', (submissions) => {
          this.emit('all-submissions', submissions);
        });

      } catch (error) {
        reject(error);
      }
    });
  }

  // 断开连接
  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      console.log('🔌 已断开服务器连接');
    }
  }

  // 加入房间
  joinRoom(roomId: string, role: 'teacher' | 'student', name: string): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('join-room', { roomId, role, name });
  }

  // 发布任务（教师）
  publishTask(task: ClassroomTask): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('publish-task', task);
  }

  // 更新任务（教师）
  updateTask(task: ClassroomTask): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('update-task', task);
  }

  // 提交作业（学生）
  submitWork(submission: any): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('submit-work', submission);
  }

  // 更新提交（学生）
  updateSubmission(submission: any): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('update-submission', submission);
  }

  // 获取房间状态
  getRoomState(): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('get-room-state');
  }

  // 获取所有提交（教师）
  getSubmissions(): void {
    if (!this.socket) {
      console.error('❌ 未连接到服务器');
      return;
    }
    this.socket.emit('get-submissions');
  }

  // 检查连接状态
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  // 获取 Socket ID
  getSocketId(): string | null {
    return this.socket?.id || null;
  }

  // 事件监听
  on(event: string, callback: Function): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }

  // 移除事件监听
  off(event: string, callback: Function): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  // 触发事件
  private emit(event: string, data?: any): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => callback(data));
    }
  }

  // 获取服务器地址
  getServerUrl(): string {
    return CLOUD_SERVER_URL;
  }
}

// 导出单例
export const socketService = new SocketService();
