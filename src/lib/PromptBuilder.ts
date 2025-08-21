export interface PromptConfig {
  template: string
  language: string
  tone: string
  role: string
  keywords: string
  description: string
}

export function buildPrompt(config: PromptConfig): string {
  const { template, language, tone, role, keywords, description } = config

  // 获取语言显示名称
  const languageMap: Record<string, string> = {
    chinese: "中文",
    english: "英文", 
    multilingual: "多语言"
  }
  
  // 获取语气显示名称
  const toneMap: Record<string, string> = {
    formal: "正式",
    casual: "轻松",
    humorous: "幽默",
    academic: "学术"
  }

  const langDisplay = languageMap[language] || language
  const toneDisplay = toneMap[tone] || tone

  switch (template) {
    case "article-outline":
      return `请以 ${langDisplay} 生成一份文章大纲，语气：${toneDisplay}，角色：${role}，关键词：${keywords}，描述：${description}`
    
    case "email":
      return `请写一封 ${toneDisplay} 风格的邮件，语言：${langDisplay}，由 ${role} 撰写，关键词：${keywords}，描述：${description}`
    
    case "ad-copy":
      return `请生成一段广告文案，语气：${toneDisplay}，语言：${langDisplay}，角色：${role}，关键词：${keywords}，描述：${description}`
    
    default:
      return `请根据以下要求生成内容：语言：${langDisplay}，语气：${toneDisplay}，角色：${role}，关键词：${keywords}，描述：${description}`
  }
}

export function getTemplateDescription(template: string): string {
  const descriptions: Record<string, string> = {
    "article-outline": "生成结构化的文章大纲，包含主要章节和要点",
    "email": "撰写专业或个人邮件，适用于商务沟通或日常交流",
    "ad-copy": "创建吸引人的广告文案，突出产品特点和价值主张"
  }
  
  return descriptions[template] || "生成通用内容"
}
