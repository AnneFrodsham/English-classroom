# 快速开始指南

## 方式一：使用已部署的云端版本（最简单）

如果您不想自己部署，可以直接使用我们预部署的版本：

> **注意**: 以下地址为示例，实际部署后请替换为您自己的地址

- **教师端**: 访问前端地址，点击"我是教师"
- **学生端**: 访问前端地址，点击"我是学生"

---

## 方式二：自己部署到云端（推荐）

### 步骤 1: 准备代码

将本项目代码上传到您的 GitHub 仓库。

### 步骤 2: 部署后端 (Render)

1. 访问 https://render.com
2. 用 GitHub 登录
3. 点击 "New +" → "Web Service"
4. 选择您的仓库
5. 配置:
   - **Name**: `english-classroom-server`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. 点击 "Create Web Service"
7. 等待部署完成，记录 URL

### 步骤 3: 部署前端 (Vercel)

1. 访问 https://vercel.com
2. 用 GitHub 登录
3. 点击 "Add New Project"
4. 选择您的仓库
5. 配置:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
6. 添加环境变量:
   - `VITE_SERVER_URL`: 您的 Render 地址
7. 点击 "Deploy"

### 步骤 4: 开始使用

1. 访问 Vercel 提供的前端地址
2. 教师创建房间
3. 学生加入房间
4. 开始教学！

---

## 方式三：本地运行（测试用）

### 要求

- Node.js 18+
- npm 或 yarn

### 步骤

```bash
# 1. 进入项目目录
cd english-classroom-cloud

# 2. 启动后端
cd backend
npm install
npm start

# 3. 启动前端（新终端）
cd frontend
npm install
npm run dev

# 4. 访问 http://localhost:5173
```

或使用一键启动脚本：

```bash
# Linux/Mac
./start-local.sh

# Windows
start-local.bat
```

---

## 使用流程

### 教师端

1. **登录**
   - 访问网站
   - 点击"我是教师"
   - 输入姓名
   - 生成房间号
   - 配置 AI API 密钥（可选）

2. **备课**
   - 进入"备课"页面
   - 选择阅读或写作
   - 输入主题
   - 点击生成
   - AI 自动生成材料

3. **发布任务**
   - 进入"任务管理"页面
   - 选择阅读材料和写作任务
   - 点击"发布任务"
   - 学生实时收到任务

4. **查看成果**
   - 进入"学生成果"页面
   - 实时查看学生提交
   - 查看统计数据

5. **分享房间**
   - 在控制台点击"分享"
   - 分享房间号或二维码给学生

### 学生端

1. **登录**
   - 访问网站
   - 点击"我是学生"
   - 输入姓名
   - 输入教师提供的房间号

2. **接收任务**
   - 等待教师发布任务
   - 任务自动显示在控制台

3. **完成阅读**
   - 点击"开始阅读"
   - 阅读文章
   - 学习词汇
   - 回答问题
   - 提交答案

4. **完成写作**
   - 点击"开始写作"
   - 阅读任务要求
   - 完成作文
   - 提交作文
   - 查看 AI 批改反馈

---

## 配置 AI 模型

### 支持的模型

| 提供商 | 获取 API Key |
|--------|-------------|
| DeepSeek | https://platform.deepseek.com |
| OpenAI | https://platform.openai.com |
| 通义千问 | https://dashscope.aliyun.com |

### 配置步骤

1. 在教师登录页面选择 AI 提供商
2. 输入 API Key
3. 开始使用 AI 功能

---

## 故障排除

### 问题 1: 无法连接服务器

**解决**: 
- 检查网络连接
- 确认服务器地址正确
- 查看服务器状态

### 问题 2: 学生收不到任务

**解决**:
- 确认学生已正确加入房间
- 检查房间号是否正确
- 刷新页面重试

### 问题 3: AI 生成功能不可用

**解决**:
- 检查 API Key 是否正确
- 确认账户有余额
- 查看 API 调用限制

---

## 获取帮助

- 查看完整文档: [README.md](./README.md)
- 查看部署指南: [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md)
- 提交 Issue: GitHub Issues

---

## 下一步

- 配置自定义域名
- 添加更多 AI 模型
- 扩展更多教学功能
- 收集学生反馈

祝您使用愉快！🎉
