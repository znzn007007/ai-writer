export interface GenerateRequest {
  model: string;
  prompt: string;
  template: string;
}

export interface GenerateResponse {
  success: boolean;
  data?: {
    content: string;
    model: string;
    template: string;
    usage: {
      total_tokens: number;
      prompt_tokens: number;
      completion_tokens: number;
    };
  };
  error?: {
    message: string;
    code?: string;
  };
}

export async function generateContent(request: GenerateRequest): Promise<GenerateResponse> {
  try {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: {
          message: data.error?.message || "请求失败",
          code: data.error?.code,
        },
      };
    }

    return data;
  } catch (error) {
    console.error("API call failed:", error);
    return {
      success: false,
      error: {
        message: "网络错误，请检查网络连接",
      },
    };
  }
}
