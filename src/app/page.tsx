"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import ModelSelector from "@/components/ModelSelector";
import TemplateSelector from "@/components/TemplateSelector";
import InputForm from "@/components/InputForm";
import AdvancedSettings from "@/components/AdvancedSettings";
import ResultDisplay from "@/components/ResultDisplay";
import { buildPrompt } from "@/lib/PromptBuilder";
import { generateContent } from "@/lib/api";

export default function Home() {
  // 状态管理
  const [model, setModel] = useState("deepseek/deepseek-r1-0528:free");
  const [template, setTemplate] = useState("article-outline");
  const [keywords, setKeywords] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("chinese");
  const [tone, setTone] = useState("formal");
  const [role, setRole] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!keywords.trim() || !description.trim()) {
      setError("请填写关键词和描述");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const prompt = buildPrompt({
        template,
        language,
        tone,
        role: role || "写作助手",
        keywords,
        description,
      });

      console.log("Generated prompt:", prompt);

      // 调用真实的 OpenRouter API
      const response = await generateContent({
        model,
        prompt,
        template,
      });

      if (response.success && response.data) {
        setResult(response.data.content);
        console.log("API usage:", response.data.usage);
      } else {
        setError(response.error?.message || "生成失败");
      }
    } catch (err) {
      setError("生成失败，请重试");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* 顶部标题 */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-center">
            AI Writing Assistant Demo
          </h1>
          <p className="text-muted-foreground text-center mt-2">
            选择模型，输入主题，生成专业内容
          </p>
        </div>
      </header>

      {/* 主体内容 */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-200px)]">
          {/* 左侧：输入控件 */}
          <div className="space-y-6 overflow-y-auto pr-4">
            <ModelSelector value={model} onValueChange={setModel} />

            <InputForm
              keywords={keywords}
              description={description}
              onKeywordsChange={setKeywords}
              onDescriptionChange={setDescription}
            />

            <TemplateSelector value={template} onValueChange={setTemplate} />

            <AdvancedSettings
              language={language}
              tone={tone}
              role={role}
              onLanguageChange={setLanguage}
              onToneChange={setTone}
              onRoleChange={setRole}
            />

            <Button
              onClick={handleGenerate}
              disabled={isLoading || !keywords.trim() || !description.trim()}
              className="w-full"
              size="lg"
            >
              {isLoading ? "正在生成..." : "生成内容"}
            </Button>
          </div>

          {/* 右侧：结果展示 */}
          <div className="overflow-y-auto min-h-0">
            <ResultDisplay
              content={result}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
