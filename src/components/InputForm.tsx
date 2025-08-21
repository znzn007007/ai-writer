"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface InputFormProps {
  keywords: string;
  description: string;
  onKeywordsChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
}

export default function InputForm({
  keywords,
  description,
  onKeywordsChange,
  onDescriptionChange,
}: InputFormProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">主题关键词</label>
        <Input
          value={keywords}
          onChange={(e) => onKeywordsChange(e.target.value)}
          placeholder="输入主题关键词，如：人工智能、健康饮食"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">主题描述</label>
        <Textarea
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="详细描述您想要生成的内容，包含背景信息、目标受众、具体要求等..."
          rows={4}
        />
      </div>
    </div>
  );
}
