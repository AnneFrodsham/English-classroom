#!/bin/bash

# 本地启动脚本
# 同时启动后端和前端服务

echo "🚀 启动初中英语读写课堂（本地模式）"
echo "===================================="

# 检查 Node.js
check_node() {
    if ! command -v node &> /dev/null; then
        echo "❌ 未找到 Node.js，请先安装"
        echo "下载地址: https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        echo "❌ Node.js 版本过低，需要 18 或更高版本"
        exit 1
    fi
    
    echo "✅ Node.js 版本: $(node -v)"
}

# 启动后端
start_backend() {
    echo ""
    echo "📦 启动后端服务..."
    cd backend
    
    if [ ! -d "node_modules" ]; then
        echo "正在安装后端依赖..."
        npm install
    fi
    
    echo "后端服务将在 http://localhost:3000 启动"
    npm start &
    BACKEND_PID=$!
    cd ..
}

# 启动前端
start_frontend() {
    echo ""
    echo "🌐 启动前端服务..."
    cd frontend
    
    if [ ! -d "node_modules" ]; then
        echo "正在安装前端依赖..."
        npm install
    fi
    
    echo "前端服务将在 http://localhost:5173 启动"
    npm run dev &
    FRONTEND_PID=$!
    cd ..
}

# 清理函数
cleanup() {
    echo ""
    echo "正在关闭服务..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# 设置信号处理
trap cleanup SIGINT SIGTERM

# 主程序
main() {
    check_node
    
    echo ""
    echo "正在启动服务..."
    
    start_backend
    sleep 2
    start_frontend
    
    echo ""
    echo "===================================="
    echo "✅ 服务启动成功！"
    echo ""
    echo "📝 访问地址:"
    echo "   前端: http://localhost:5173"
    echo "   后端: http://localhost:3000"
    echo ""
    echo "⚠️  按 Ctrl+C 停止服务"
    echo "===================================="
    
    # 等待用户中断
    wait
}

main
