#!/bin/bash

# 初中英语读写课堂 - 一键部署脚本
# 支持部署到 Render 和 Vercel

echo "🚀 初中英语读写课堂云端部署脚本"
echo "================================"

# 检查必要工具
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo "❌ 未找到 $1，请先安装"
        return 1
    fi
    return 0
}

# 部署到 Render
deploy_render() {
    echo ""
    echo "📦 部署后端到 Render..."
    echo "请确保您已经："
    echo "1. 在 Render 注册账号 (https://render.com)"
    echo "2. 创建了 Web Service"
    echo "3. 连接了 GitHub 仓库"
    echo ""
    echo "Render 配置："
    echo "- Build Command: npm install"
    echo "- Start Command: npm start"
    echo "- Root Directory: backend"
    echo ""
    read -p "按回车键继续..."
}

# 部署到 Vercel
deploy_vercel() {
    echo ""
    echo "🌐 部署前端到 Vercel..."
    
    if ! check_command "vercel"; then
        echo "正在安装 Vercel CLI..."
        npm i -g vercel
    fi
    
    cd frontend
    
    # 设置环境变量
    echo ""
    read -p "请输入后端服务器地址 (例如: https://your-app.onrender.com): " server_url
    echo "VITE_SERVER_URL=$server_url" > .env.production
    
    echo ""
    echo "正在部署..."
    vercel --prod
    
    cd ..
}

# 部署到 Railway
deploy_railway() {
    echo ""
    echo "🚂 部署后端到 Railway..."
    
    if ! check_command "railway"; then
        echo "正在安装 Railway CLI..."
        npm i -g @railway/cli
    fi
    
    cd backend
    
    echo ""
    echo "请登录 Railway..."
    railway login
    
    echo ""
    echo "正在部署..."
    railway up
    
    cd ..
}

# 主菜单
show_menu() {
    echo ""
    echo "请选择部署方式："
    echo "1) 部署后端到 Render (推荐)"
    echo "2) 部署后端到 Railway"
    echo "3) 部署前端到 Vercel (推荐)"
    echo "4) 完整部署 (Render + Vercel)"
    echo "5) 退出"
    echo ""
}

# 主程序
main() {
    check_command "node" || exit 1
    check_command "npm" || exit 1
    
    while true; do
        show_menu
        read -p "请输入选项 (1-5): " choice
        
        case $choice in
            1)
                deploy_render
                ;;
            2)
                deploy_railway
                ;;
            3)
                deploy_vercel
                ;;
            4)
                deploy_render
                deploy_vercel
                echo ""
                echo "✅ 部署完成！"
                ;;
            5)
                echo "再见！"
                exit 0
                ;;
            *)
                echo "无效选项"
                ;;
        esac
    done
}

main
