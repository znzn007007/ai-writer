"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

interface ResultDisplayProps {
  content: string;
  isLoading: boolean;
  error?: string;
}

export default function ResultDisplay({
  content,
  isLoading,
  error,
}: ResultDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("复制失败:", err);
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 flex-shrink-0">
        <CardTitle className="text-lg">生成结果</CardTitle>
        {content && !isLoading && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="h-8"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 mr-1" />
                已复制
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 mr-1" />
                复制
              </>
            )}
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <span className="ml-2 text-muted-foreground">正在生成内容...</span>
          </div>
        ) : error ? (
          <div className="text-destructive p-4 bg-destructive/10 rounded-md">
            <p className="font-medium">生成失败</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        ) : content ? (
          <div className="max-w-none h-full">
            <div className="whitespace-pre-wrap text-sm leading-relaxed h-full overflow-y-auto p-4 bg-muted/30 rounded-md border">
              <div className="space-y-3">
                {content.split("\n").map((line, index) => (
                  <div key={index} className="text-foreground">
                    {line || "\u00A0"}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-muted-foreground text-center py-8">
            <p>点击生成内容按钮开始创作</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
