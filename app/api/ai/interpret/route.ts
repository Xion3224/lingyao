import { NextRequest } from "next/server";

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY!;
const DEEPSEEK_BASE_URL = process.env.DEEPSEEK_BASE_URL || "https://api.deepseek.com";

export async function POST(req: NextRequest) {
  try {
    const { hexagramId, hexagramName, changingLines, changedHexagramId, question } =
      await req.json();

    if (!question?.trim()) {
      return Response.json({ error: "请输入你的问题" }, { status: 400 });
    }

    const systemPrompt = `你是一位精通周易的智者，擅长结合卦象为用户解读人生困惑。请以温和、智慧、启发的语气回复。

当前卦象信息：
- 本卦：${hexagramName}（第 ${hexagramId} 卦）
- 动爻：${changingLines.length > 0 ? `第 ${changingLines.map((i: number) => i + 1).join("、")} 爻` : "无动爻"}
- ${changedHexagramId ? `变卦ID：${changedHexagramId}` : "无变卦"}

请结合卦象的哲学含义，针对用户的问题给出个性化解读。回复要求：
1. 先简要说明本卦的核心含义
2. 结合卦象和动爻（如有）分析用户的问题
3. 给出建议和启发
4. 整体回复控制在 300 字以内，语言优美有哲理`;

    const response = await fetch(`${DEEPSEEK_BASE_URL}/v1/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: question },
        ],
        stream: true,
        temperature: 0.7,
        max_tokens: 600,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return Response.json(
        { error: `AI 服务异常: ${errText}` },
        { status: 502 }
      );
    }

    // 流式转发
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("AI interpret error:", error);
    return Response.json(
      { error: "解卦服务暂时不可用，请稍后重试" },
      { status: 500 }
    );
  }
}
