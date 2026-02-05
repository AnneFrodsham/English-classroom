@echo off
chcp 65001 >nul

echo 🚀 启动初中英语读写课堂（本地模式）
echo ====================================

REM 检查 Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ 未找到 Node.js，请先安装
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js 版本: 
node -v

echo.
echo 📦 启动后端服务...
cd backend

if not exist "node_modules" (
    echo 正在安装后端依赖...
    call npm install
)

echo 后端服务将在 http://localhost:3000 启动
start "Backend Server" cmd /k "npm start"

cd ..
timeout /t 3 /nobreak >nul

echo.
echo 🌐 启动前端服务...
cd frontend

if not exist "node_modules" (
    echo 正在安装前端依赖...
    call npm install
)

echo 前端服务将在 http://localhost:5173 启动
start "Frontend Server" cmd /k "npm run dev"

cd ..

echo.
echo ====================================
echo ✅ 服务启动成功！
echo.
echo 📝 访问地址:
echo    前端: http://localhost:5173
echo    后端: http://localhost:3000
echo.
echo ⚠️  关闭命令行窗口即可停止服务
echo ====================================

pause
