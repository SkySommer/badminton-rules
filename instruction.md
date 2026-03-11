第四步：推送到 GitHub 仓库
在 GitHub 网站上登录你的账号，点击右上角的 "+" -> New repository。

填写仓库名（例如 badminton-rules），设为 Public，不要勾选初始化 README。点击 Create。

回到你的本地终端，运行以下命令（将 <你的用户名> 替换为你的 GitHub 用户名）：

Bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
# 替换为你的仓库地址
git remote add origin https://github.com/<你的用户名>/badminton-rules.git
git push -u origin main
第五步：配置并部署到 GitHub Pages
我们需要安装一个辅助工具来一键部署：

Bash
npm install gh-pages --save-dev
修改配置（非常重要，否则部署后页面会白屏）：

打开项目根目录下的 vite.config.js，添加 base 路径：

JavaScript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/badminton-rules/', // 这里必须换成你的 GitHub 仓库名称
})
打开 package.json，在最外层（例如在 name 下面）添加 homepage 字段，并在 scripts 中添加两条部署命令：

JSON
{
  "name": "badminton-rules",
  "homepage": "https://<你的用户名>.github.io/badminton-rules/",
  // ... 其他配置
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview",
    "predeploy": "npm run build",        // 新增这行
    "deploy": "gh-pages -d dist"         // 新增这行
  }
}
第六步：一键部署
在终端中运行：

Bash
npm run deploy
等待命令执行完成（显示 Published）。
大约等 1-2 分钟后，你可以通过你在 package.json 中配置的 homepage 网址（即 https://<你的用户名>.github.io/badminton-rules/）访问你的互动网页了！你可以将这个链接分享给任何人。