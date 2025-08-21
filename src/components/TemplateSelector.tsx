"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TemplateSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

const templates = [
  {
    id: "article-outline",
    name: "文章大纲",
    description: "生成结构化的文章大纲",
  },
  {
    id: "email",
    name: "邮件",
    description: "撰写专业或个人邮件",
  },
  {
    id: "ad-copy",
    name: "广告文案",
    description: "创建吸引人的广告内容",
  },
];

export default function TemplateSelector({
  value,
  onValueChange,
}: TemplateSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">选择模板</label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger>
          <SelectValue placeholder="选择内容模板" />
        </SelectTrigger>
        <SelectContent>
          {templates.map((template) => (
            <SelectItem key={template.id} value={template.id}>
              <div className="flex flex-col">
                <span className="font-medium">{template.name}</span>
                <span className="text-xs text-muted-foreground">
                  {template.description}
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
