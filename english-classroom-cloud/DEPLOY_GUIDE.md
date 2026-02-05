# 云端部署详细指南

## 概述

本指南将帮助您将初中英语读写课堂系统部署到免费的云服务器，让学生可以在任何地方访问。

## 推荐方案：Render + Vercel

### 为什么选择这个方案？

- **Render**: 免费托管 Node.js 后端，支持 WebSocket
- **Vercel**: 免费托管前端 React 应用，全球 CDN 加速
- 两者都支持 GitHub 自动部署

---

## 第一步：准备代码

### 1.1 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 创建新仓库，例如 `english-classroom-cloud`
3. 将本项目的所有文件上传到仓库

```bash
# 在项目根目录执行
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/你的用户名/english-classroom-cloud.git
git push -u origin main
```

---

## 第二步：部署后端到 Render

### 2.1 注册 Render 账号

1. 访问 https://render.com/
2. 点击 "Get Started for Free"
3. 使用 GitHub 账号登录

### 2.2 创建 Web Service

1. 在 Render Dashboard 点击 "New +"
2. 选择 "Web Service"
3. 连接您的 GitHub 仓库
4. 配置如下：

| 配置项 | 值 |
|--------|-----|
| Name | `english-classroom-server` |
| Root Directory | `backend` |
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | `Free` |

5. 点击 "Create Web Service"

### 2.3 等待部署完成

- 部署过程约 2-5 分钟
- 部署成功后，您会获得一个 URL，例如：
  `https://english-classroom-server.onrender.com`

### 2.4 测试后端

在浏览器访问：
```
https://your-app-name.onrender.com/health
```

如果看到以下响应，说明部署成功：
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "rooms": 0,
  "connections": 0
}
```

---

## 第三步：部署前端到 Vercel

### 3.1 注册 Vercel 账号

1. 访问 https://vercel.com/
2. 点击 "Sign Up"
3. 使用 GitHub 账号登录

### 3.2 导入项目

1. 点击 "Add New Project"
2. 导入您的 GitHub 仓库
3. 配置如下：

| 配置项 | 值 |
|--------|-----|
| Framework Preset | `Vite` |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### 3.3 设置环境变量

点击 "Environment Variables"，添加：

```
VITE_SERVER_URL=https://your-render-app-name.onrender.com
```

将 `your-render-app-name` 替换为您的 Render 应用名称。

### 3.4 部署

点击 "Deploy"，等待部署完成。

### 3.5 获取前端地址

部署成功后，您会获得一个 URL，例如：
```
https://english-classroom-frontend.vercel.app
```

---

## 第四步：验证部署

### 4.1 访问前端

在浏览器打开 Vercel 提供的地址，应该能看到首页。

### 4.2 测试完整流程

1. 教师登录，生成房间号
2. 学生使用房间号加入
3. 教师发布任务
4. 学生接收并完成任务

---

## 备选方案

### 方案二：Railway + Netlify

如果 Render 部署遇到问题，可以使用 Railway：

#### Railway 后端部署

1. 访问 https://railway.app/
2. 点击 "New Project"
3. 选择 "Deploy from GitHub repo"
4. 选择您的仓库
5. Railway 会自动检测 `railway.json` 配置
6. 部署完成后获取 URL

#### Netlify 前端部署

1. 访问 https://www.netlify.com/
2. 拖放 `frontend/dist` 文件夹
3. 或在 Site settings 中配置构建命令

---

## 费用说明

### Render 免费版限制

- 每月 100GB 带宽
- 750 小时运行时间（足够整月运行）
- 免费 PostgreSQL（本项目不需要）
- 15 分钟无活动后进入休眠（首次访问需等待唤醒）

### Vercel 免费版限制

- 每月 100GB 带宽
- 无限部署次数
- 团队协作功能

### 免费额度总结

| 平台 | 免费额度 | 预计支持用户 |
|------|----------|-------------|
| Render | 100GB/月 | 100-200 人 |
| Vercel | 100GB/月 | 无限 |

对于普通初中班级（30-50人），免费版完全够用。

---

## 常见问题

### Q1: Render 应用休眠后如何快速唤醒？

A: 首次访问可能需要等待 30-60 秒唤醒。可以：
- 使用 UptimeRobot 等免费服务定期 ping 您的服务
- 在课堂开始前提前访问唤醒

### Q2: 如何更新部署？

A: 只需推送代码到 GitHub，Render 和 Vercel 会自动重新部署：

```bash
git add .
git commit -m "Update"
git push
```

### Q3: 如何自定义域名？

A: 
- Render: 在 Settings → Custom Domains 中添加
- Vercel: 在 Project Settings → Domains 中添加

### Q4: 学生需要科学上网吗？

A: Render 和 Vercel 都在海外，可能需要。如果担心：
- 使用国内云服务（阿里云、腾讯云）
- 或使用 Vercel 的国内镜像

---

## 故障排查

### 后端无法连接

1. 检查 Render 应用是否运行中
2. 检查 `VITE_SERVER_URL` 是否正确
3. 查看 Render Logs 排查错误

### 前端无法访问

1. 检查 Vercel 部署状态
2. 检查构建日志是否有错误
3. 确认环境变量设置正确

### WebSocket 连接失败

1. 确认 Render 支持 WebSocket（免费版支持）
2. 检查防火墙设置
3. 确认前端使用 `wss://` 协议

---

## 联系方式

如有问题，请通过 GitHub Issues 反馈。

祝您部署顺利！🎉
