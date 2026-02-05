# 项目结构说明

```
english-classroom-cloud/
├── README.md                    # 项目说明文档
├── DEPLOY_GUIDE.md              # 部署指南
├── PROJECT_STRUCTURE.md         # 本文件
├── deploy.sh                    # 部署脚本（Linux/Mac）
├── start-local.sh               # 本地启动脚本（Linux/Mac）
├── start-local.bat              # 本地启动脚本（Windows）
│
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions 自动部署
│
├── backend/                     # 后端项目
│   ├── src/
│   │   └── index.js             # 主入口文件
│   ├── package.json             # 依赖配置
│   ├── railway.json             # Railway 部署配置
│   ├── render.yaml              # Render 部署配置
│   ├── Dockerfile               # Docker 配置
│   └── .env.example             # 环境变量示例
│
└── frontend/                    # 前端项目
    ├── src/
    │   ├── main.tsx             # 主入口
    │   ├── App.tsx              # 根组件
    │   ├── index.css            # 全局样式
    │   ├── types/
    │   │   └── index.ts         # TypeScript 类型定义
    │   ├── store/
    │   │   └── index.ts         # Zustand 状态管理
    │   ├── services/
    │   │   ├── socketService.ts # WebSocket 服务
    │   │   └── llmService.ts    # LLM 服务
    │   ├── pages/
    │   │   ├── Home.tsx         # 首页
    │   │   ├── teacher/
    │   │   │   ├── TeacherLogin.tsx      # 教师登录
    │   │   │   ├── TeacherDashboard.tsx  # 教师控制台
    │   │   │   ├── LessonPlanning.tsx    # 备课页面
    │   │   │   ├── TaskManagement.tsx    # 任务管理
    │   │   │   └── StudentResults.tsx    # 学生成果
    │   │   └── student/
    │   │       ├── StudentLogin.tsx      # 学生登录
    │   │       ├── StudentDashboard.tsx  # 学生控制台
    │   │       ├── ReadingModule.tsx     # 阅读模块
    │   │       └── WritingModule.tsx     # 写作模块
    │   └── components/            # 公共组件
    │
    ├── index.html               # HTML 模板
    ├── package.json             # 依赖配置
    ├── tsconfig.json            # TypeScript 配置
    ├── vite.config.ts           # Vite 配置
    ├── tailwind.config.js       # Tailwind CSS 配置
    ├── postcss.config.js        # PostCSS 配置
    ├── .env.example             # 环境变量示例
    └── .env.production          # 生产环境配置
```

## 核心文件说明

### 后端核心文件

| 文件 | 说明 |
|------|------|
| `backend/src/index.js` | Express + Socket.IO 服务器主文件 |
| `backend/package.json` | 后端依赖配置 |
| `backend/render.yaml` | Render 平台部署配置 |
| `backend/railway.json` | Railway 平台部署配置 |

### 前端核心文件

| 文件 | 说明 |
|------|------|
| `frontend/src/App.tsx` | 路由配置和页面结构 |
| `frontend/src/store/index.ts` | 全局状态管理 |
| `frontend/src/services/socketService.ts` | WebSocket 连接服务 |
| `frontend/src/services/llmService.ts` | AI 模型调用服务 |

### 页面组件

#### 教师端

| 页面 | 功能 |
|------|------|
| `TeacherLogin.tsx` | 教师登录、房间创建、AI 配置 |
| `TeacherDashboard.tsx` | 教师控制台、学生管理、任务发布 |
| `LessonPlanning.tsx` | AI 智能备课、生成阅读/写作材料 |
| `TaskManagement.tsx` | 任务发布、管理 |
| `StudentResults.tsx` | 查看学生提交、统计 |

#### 学生端

| 页面 | 功能 |
|------|------|
| `StudentLogin.tsx` | 学生登录、加入房间 |
| `StudentDashboard.tsx` | 学生控制台、任务接收 |
| `ReadingModule.tsx` | 阅读材料、问题回答 |
| `WritingModule.tsx` | 写作任务、AI 批改 |

## 数据流

```
教师端 ←→ Socket.IO ←→ 云服务器 ←→ Socket.IO ←→ 学生端
                ↓
           房间数据存储
           (内存，24小时清理)
```

## 技术栈

### 后端
- **Node.js**: 运行环境
- **Express**: Web 框架
- **Socket.IO**: 实时通信
- **CORS**: 跨域支持

### 前端
- **React 18**: UI 框架
- **TypeScript**: 类型安全
- **Vite**: 构建工具
- **Tailwind CSS**: 样式框架
- **Zustand**: 状态管理
- **Socket.IO Client**: 实时通信
- **React Router**: 路由管理

## 部署配置

### Render (后端)
- 自动检测 `render.yaml`
- 构建命令: `npm install`
- 启动命令: `npm start`
- 端口: 自动分配

### Vercel (前端)
- 框架: Vite
- 构建命令: `npm run build`
- 输出目录: `dist`
- 环境变量: `VITE_SERVER_URL`

## 开发指南

### 本地开发

```bash
# 启动后端
cd backend
npm install
npm start

# 启动前端（新终端）
cd frontend
npm install
npm run dev
```

或使用一键启动脚本：

```bash
# Linux/Mac
./start-local.sh

# Windows
start-local.bat
```

### 代码规范

- 使用 TypeScript 类型检查
- 组件使用函数式组件 + Hooks
- 状态管理使用 Zustand
- 样式使用 Tailwind CSS
- 图标使用 Lucide React

## 扩展开发

### 添加新页面

1. 在 `frontend/src/pages/` 下创建组件
2. 在 `App.tsx` 中添加路由
3. 在相应页面添加导航链接

### 添加新 API

1. 在 `backend/src/index.js` 中添加路由
2. 在 `frontend/src/services/` 中添加服务函数
3. 在组件中调用服务

### 添加新 AI 功能

1. 在 `llmService.ts` 中添加方法
2. 构建合适的 prompt
3. 解析返回结果
4. 在组件中调用
