import { NextRequest, NextResponse } from "next/server";

interface GenerateRequest {
  model: string;
  prompt: string;
  template: string;
}

interface OpenRouterResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
  usage: {
    total_tokens: number;
    prompt_tokens: number;
    completion_tokens: number;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { model, prompt, template } = body;

    // 验证请求参数
    if (!model || !prompt || !template) {
      return NextResponse.json(
        { success: false, error: { message: "缺少必要参数" } },
        { status: 400 }
      );
    }

    // 检查环境变量
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      console.error("OpenRouter API key not found");
      return NextResponse.json(
        { success: false, error: { message: "API 配置错误" } },
        { status: 500 }
      );
    }

    // 调用 OpenRouter API
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
        "X-Title": "AI Writer Demo"
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.7,
        top_p: 0.9
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("OpenRouter API error:", errorData);
      return NextResponse.json(
        { success: false, error: { message: "AI 服务暂时不可用" } },
        { status: response.status }
      );
    }

    const data: OpenRouterResponse = await response.json();
    const generatedContent = data.choices[0]?.message?.content;

    if (!generatedContent) {
      return NextResponse.json(
        { success: false, error: { message: "生成内容为空" } },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        content: generatedContent,
        model: model,
        template: template,
        usage: data.usage
      }
    });

  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { success: false, error: { message: "服务器内部错误" } },
      { status: 500 }
    );
  }
}
