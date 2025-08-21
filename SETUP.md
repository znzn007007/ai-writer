# 🚀 AI Writer Demo 配置指南

## 📋 前置要求

- Node.js 18+
- pnpm 8+
- OpenRouter 账号

## 🔑 获取 OpenRouter API 密钥

### 1. 注册 OpenRouter 账号

访问 [https://openrouter.ai/](https://openrouter.ai/) 并注册账号

### 2. 创建 API 密钥

1. 登录后进入 [Keys 页面](https://openrouter.ai/keys)
2. 点击 "Create Key" 按钮
3. 输入密钥名称（如：AI Writer Demo）
4. 复制生成的 API 密钥

### 3. 配置环境变量

1. 在项目根目录创建 `.env.local` 文件
2. 添加以下内容：

```bash
OPENROUTER_API_KEY=sk-or-v1-your-actual-api-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🏃‍♂️ 启动项目

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

### 3. 访问应用

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🧪 测试功能

### 基础测试

1. 选择模型（DeepSeek R1 或 Kimi K2）
2. 输入关键词（如：人工智能）
3. 输入描述（如：介绍人工智能的发展历程和应用前景）
4. 选择模板（如：文章大纲）
5. 设置语言为中文，语气为正式
6. 点击"生成内容"按钮

### 预期结果

- 系统会调用 OpenRouter API
- 生成相应的 AI 内容
- 显示在右侧结果区域
- 可以点击复制按钮复制内容

## 🔍 故障排除

### 常见问题

#### 1. "API 配置错误"

- 检查 `.env.local` 文件是否存在
- 确认 `OPENROUTER_API_KEY` 已正确设置
- 重启开发服务器

#### 2. "AI 服务暂时不可用"

- 检查网络连接
- 确认 OpenRouter API 密钥有效
- 查看浏览器控制台错误信息

#### 3. "生成失败"

- 检查输入参数是否完整
- 确认 API 调用是否成功
- 查看服务器日志

### 调试步骤

1. 打开浏览器开发者工具
2. 查看 Console 标签页的日志
3. 查看 Network 标签页的 API 请求
4. 检查服务器端日志

## 📊 API 使用统计

OpenRouter 提供免费额度：

- 每月免费 token 数量
- 请求频率限制
- 模型可用性

访问 [OpenRouter 定价页面](https://openrouter.ai/pricing) 了解详情。

## 🔒 安全注意事项

- 不要将 API 密钥提交到版本控制系统
- 在生产环境中使用环境变量
- 定期轮换 API 密钥
- 监控 API 使用情况

## 📞 获取帮助

- OpenRouter 文档：https://openrouter.ai/docs
- 项目 Issues：提交 GitHub Issue
- 社区支持：相关技术社区
