# AI Writing Assistant Demo

基于 Next.js 15、React 19、TypeScript、Tailwind CSS 4 和 shadcn/ui 构建的 AI 写作助手 MVP。

## ✨ 功能特性

- 🤖 **多模型支持**: DeepSeek R1 和 Kimi K2
- 📝 **模板系统**: 文章大纲、邮件、广告文案
- 🌍 **多语言**: 中文、英文、多语言支持
- 🎭 **风格定制**: 正式、轻松、幽默、学术等语气
- 👤 **角色扮演**: 自定义专家角色
- 📋 **智能提示**: 根据模板自动生成优化提示词

## 🚀 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 配置环境变量

1. 复制环境变量示例文件：

```bash
cp env.example .env.local
```

2. 编辑 `.env.local` 文件，添加你的 OpenRouter API 密钥：

```bash
OPENROUTER_API_KEY=your_openrouter_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 获取 OpenRouter API 密钥

1. 访问 [OpenRouter](https://openrouter.ai/)
2. 注册账号并登录
3. 在 [Keys 页面](https://openrouter.ai/keys) 创建新的 API 密钥
4. 将密钥复制到 `.env.local` 文件中

### 启动开发服务器

```bash
pnpm dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 🏗️ 项目结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API 路由
│   │   └── generate/      # 内容生成 API
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/             # React 组件
│   ├── ui/                # shadcn/ui 组件
│   ├── ModelSelector.tsx  # 模型选择器
│   ├── TemplateSelector.tsx # 模板选择器
│   ├── InputForm.tsx      # 输入表单
│   ├── AdvancedSettings.tsx # 高级设置
│   └── ResultDisplay.tsx  # 结果展示
└── lib/                   # 工具函数
    ├── utils.ts           # 通用工具
    ├── api.ts             # API 调用
    └── PromptBuilder.ts   # 提示词构建器
```

## 🎨 技术栈

- **前端框架**: Next.js 15 + React 19
- **开发语言**: TypeScript
- **样式系统**: Tailwind CSS 4
- **UI 组件**: shadcn/ui (New York 风格)
- **图标库**: Lucide React
- **包管理器**: pnpm
- **构建工具**: Turbopack

## 📱 使用说明

1. **选择模型**: 从 DeepSeek R1 或 Kimi K2 中选择
2. **输入内容**: 填写关键词和详细描述
3. **选择模板**: 选择要生成的内容类型
4. **高级设置**: 配置语言、语气和角色
5. **生成内容**: 点击按钮开始 AI 创作
6. **复制结果**: 一键复制生成的内容

## 🔧 开发指南

### 添加新的 shadcn/ui 组件

```bash
npx shadcn@latest add <component-name>
```

### 创建新的模板

在 `src/lib/PromptBuilder.ts` 中添加新的模板逻辑：

```typescript
case "new-template":
  return `新的提示词模板：${variables}`;
```

### 添加新的模型

在 `src/components/ModelSelector.tsx` 中的 `models` 数组添加新模型。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
