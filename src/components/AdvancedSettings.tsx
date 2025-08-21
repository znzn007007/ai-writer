"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

interface AdvancedSettingsProps {
  language: string;
  tone: string;
  role: string;
  onLanguageChange: (value: string) => void;
  onToneChange: (value: string) => void;
  onRoleChange: (value: string) => void;
}

const languages = [
  { id: "chinese", name: "中文" },
  { id: "english", name: "English" },
  { id: "multilingual", name: "多语言" },
];

const tones = [
  { id: "formal", name: "正式" },
  { id: "casual", name: "轻松" },
  { id: "humorous", name: "幽默" },
  { id: "academic", name: "学术" },
];

export default function AdvancedSettings({
  language,
  tone,
  role,
  onLanguageChange,
  onToneChange,
  onRoleChange,
}: AdvancedSettingsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium">高级设置</h3>

      <div className="space-y-2">
        <label className="text-sm font-medium">语言</label>
        <Select value={language} onValueChange={onLanguageChange}>
          <SelectTrigger>
            <SelectValue placeholder="选择语言" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((lang) => (
              <SelectItem key={lang.id} value={lang.id}>
                {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">语气</label>
        <Select value={tone} onValueChange={onToneChange}>
          <SelectTrigger>
            <SelectValue placeholder="选择语气" />
          </SelectTrigger>
          <SelectContent>
            {tones.map((t) => (
              <SelectItem key={t.id} value={t.id}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">扮演角色</label>
        <Input
          value={role}
          onChange={(e) => onRoleChange(e.target.value)}
          placeholder="如：心理学专家、营销文案专家"
        />
      </div>
    </div>
  );
}
