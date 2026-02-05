# 初中英语读写课堂 - 云端版

基于大语言模型的初中英语读写课堂云端教学系统，支持教师端和学生端实时互动。

## 功能特性

- **AI 智能备课**：自动生成阅读材料、思维导图、写作任务
- **互动阅读**：思维导图、表格填写、深度理解
- **智能批改**：AI 实时批改作文，提供详细反馈
- **云端同步**：全球访问，实时同步，无需配置
- **多 AI 模型支持**：OpenAI、DeepSeek、Gemma 3、通义千问

## 技术栈

### 后端
- Node.js + Express
- Socket.IO (实时通信)
- 部署平台：Railway / Render

### 前端
- React + TypeScript
- Vite
- Tailwind CSS
- Socket.IO Client
- Zustand (状态管理)

## 快速部署

### 1. 部署后端到 Render (推荐)

#### 方法一：使用 Render 一键部署

1. 访问 [Render Dashboard](https://dashboard.render.com/)
2. 点击 "New +" → "Web Service"
3. 连接您的 GitHub 仓库或上传代码
4. 配置：
   - **Name**: `english-classroom-server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`
5. 点击 "Create Web Service"

#### 方法二：使用 Render Blueprint

1. 将 `render.yaml` 文件上传到您的 GitHub 仓库
2. 在 Render Dashboard 点击 "Blueprints"
3. 连接仓库并部署

### 2. 部署后端到 Railway

1. 访问 [Railway](https://railway.app/)
2. 点击 "New Project"
3. 选择 "Deploy from GitHub repo"
4. 选择您的仓库
5. Railway 会自动检测 `railway.json` 配置
6. 点击部署

### 3. 部署前端

#### 方法一：使用 Vercel (推荐)

1. 访问 [Vercel](https://vercel.com/)
2. 导入您的 GitHub 仓库
3. 配置：
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
4. 添加环境变量：
   - `VITE_SERVER_URL`: 您的后端服务器地址 (如 `https://english-classroom-server.onrender.com`)
5. 点击部署

#### 方法二：使用 Netlify

1. 访问 [Netlify](https://www.netlify.com/)
2. 拖放 `frontend/dist` 文件夹或连接 GitHub
3. 配置构建命令：`cd frontend && npm run build`
4. 添加环境变量

## 本地开发

### 后端开发

```bash
cd backend
npm install
npm run dev
```

服务器将在 `http://localhost:3000` 启动

### 前端开发

```bash
cd frontend
npm install
npm run dev
```

开发服务器将在 `http://localhost:5173` 启动

### 环境变量

#### 后端
无需特殊环境变量，使用默认配置即可

#### 前端
创建 `frontend/.env` 文件：

```env
VITE_SERVER_URL=http://localhost:3000
```

## 使用指南

### 教师端

1. 访问部署后的前端地址
2. 点击"我是教师"
3. 输入姓名，生成或输入房间号
4. 配置 AI 模型 API 密钥（可选）
5. 进入控制台后：
   - **备课**：使用 AI 生成阅读材料或写作任务
   - **任务管理**：选择材料并发布给学生
   - **学生成果**：实时查看学生提交

### 学生端

1. 访问部署后的前端地址
2. 点击"我是学生"
3. 输入姓名和教师提供的房间号
4. 等待教师发布任务
5. 完成任务并提交

### 分享房间

教师可以通过以下方式邀请学生：
- 直接分享房间号（6位字母数字）
- 分享二维码
- 分享加入链接

## API 端点

### WebSocket 事件

#### 教师端
- `join-room`: 加入房间
- `publish-task`: 发布任务
- `update-task`: 更新任务
- `get-submissions`: 获取所有提交

#### 学生端
- `join-room`: 加入房间
- `submit-work`: 提交作业
- `update-submission`: 更新提交

#### 通用
- `room-state`: 房间状态更新
- `new-task`: 新任务通知
- `members-update`: 成员更新
- `new-submission`: 新提交通知

### REST API

- `GET /health`: 健康检查
- `GET /api/rooms`: 获取所有房间列表
- `GET /api/rooms/:roomId`: 获取特定房间信息
- `GET /api/stats`: 获取统计信息

## 支持的 AI 模型

| 提供商 | 模型 | 配置方式 |
|--------|------|----------|
| OpenAI | GPT-4, GPT-3.5 | API Key |
| DeepSeek | DeepSeek Chat | API Key |
| Gemma 3 | Gemma-3-27B | API Key |
| 通义千问 | Qwen-Turbo | API Key |

## 免费额度参考

| 平台 | 免费额度 |
|------|----------|
| Render | 每月 100GB 流量，750 小时运行时间 |
| Railway | 每月 $5 免费额度 |
| Vercel | 每月 100GB 流量，无限部署 |
| Netlify | 每月 100GB 流量，300 分钟构建时间 |

## 常见问题

### Q: 学生需要注册账号吗？
A: 不需要，学生只需输入姓名和房间号即可加入。

### Q: 房间数据会保存多久？
A: 服务器会自动清理 24 小时未活动的房间。

### Q: 支持多少学生同时在线？
A: 免费版 Render/Railway 支持约 50-100 人同时在线。

### Q: 如何更换 AI 模型？
A: 教师在登录时可以配置不同的 AI 提供商和 API 密钥。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 联系方式

如有问题，请通过 GitHub Issues 联系我们。
