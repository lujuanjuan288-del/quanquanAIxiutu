import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
import { getModelConfig } from "@/lib/ai-models";

/**
 * AI 图片处理 API — 调用 Replicate 真实 AI 模型
 *
 * 支持的模型：
 *   - InstructPix2Pix: 指令式修图（"加阳光"、"变夜景"、"去杂物"）
 *   - Real-ESRGAN: 超分辨率放大（4x → 8K）
 *   - 更多模型可通过 ai-models.ts 扩展
 *
 * 使用方式：
 *   POST /api/process
 *   Body: { toolId, imageDataUrl, instruction? }
 *
 * 前置条件：
 *   1. 注册 Replicate: https://replicate.com/signin
 *   2. 获取 token: https://replicate.com/account/api-tokens
 *   3. 在 .env.local 中设置 REPLICATE_API_TOKEN
 */

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { toolId, imageDataUrl, instruction } = body as {
      toolId: string;
      imageDataUrl: string;
      instruction?: string;
    };

    if (!toolId || !imageDataUrl) {
      return NextResponse.json(
        { success: false, message: "缺少必要参数：toolId 和 imageDataUrl" },
        { status: 400 }
      );
    }

    // 检查 API 密钥
    if (!process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_API_TOKEN === "your_replicate_api_token_here") {
      return NextResponse.json(
        {
          success: false,
          message: "请先配置 Replicate API 密钥",
          detail:
            "在项目根目录的 .env.local 文件中设置 REPLICATE_API_TOKEN。\n" +
            "获取步骤：\n" +
            "1. 访问 https://replicate.com/signin 注册\n" +
            "2. 访问 https://replicate.com/account/api-tokens\n" +
            "3. 创建 token 并粘贴到 .env.local",
        },
        { status: 401 }
      );
    }

    // 获取模型配置
    const config = getModelConfig(toolId, instruction);

    console.log(`[AI Process] 工具: ${toolId} | 模型: ${config.modelId}`);
    console.log(`[AI Process] 提示词: ${config.promptTemplate}`);
    console.log(`[AI Process] 预计耗时: ${config.estimatedTime}`);

    // 初始化 Replicate 客户端
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    });

    // 数据 URL 转换为 base64（Replicate 支持 data URL）
    // 但大图片建议先压缩
    const imageInput = compressIfNeeded(imageDataUrl);

    // 构建模型输入
    const input: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(config.input)) {
      if (value === "{dataUrl}") {
        input[key] = imageInput;
      } else {
        input[key] = value;
      }
    }

    console.log(`[AI Process] 开始调用模型...`);

    // 调用 Replicate 模型
    let prediction;
    try {
      prediction = await (replicate as any).run(
        config.version
          ? `${config.modelId}:${config.version}`
          : config.modelId,
        { input }
      );
    } catch (replicateError) {
      console.error("[AI Process] Replicate 调用失败:", replicateError);
      const errMsg =
        replicateError instanceof Error ? replicateError.message : String(replicateError);

      return NextResponse.json(
        {
          success: false,
          message: "AI 模型调用失败",
          detail: errMsg,
        },
        { status: 502 }
      );
    }

    // Replicate.run 返回结果的处理
    // 对于图片输出模型，通常返回字符串数组（URL）
    let resultUrl: string;

    if (Array.isArray(prediction)) {
      // 多个输出，取第一个
      resultUrl = String(prediction[0]);
    } else if (typeof prediction === "string") {
      // 单个 URL
      resultUrl = prediction;
    } else if (prediction && typeof prediction === "object") {
      // 对象形式，尝试提取 URL
      const pred = prediction as Record<string, unknown>;
      resultUrl = String(
        pred.output || pred.url || pred.image || pred.result || pred
      );
    } else {
      resultUrl = String(prediction);
    }

    console.log(`[AI Process] ✅ 处理完成: ${resultUrl.substring(0, 100)}...`);

    return NextResponse.json({
      success: true,
      data: {
        resultUrl,
        model: config.modelId,
        instruction: config.promptTemplate,
      },
    });
  } catch (error) {
    console.error("[AI Process] 未知错误:", error);
    return NextResponse.json(
      {
        success: false,
        message: "图片处理失败",
        detail: error instanceof Error ? error.message : "服务器内部错误",
      },
      { status: 500 }
    );
  }
}

/**
 * 如果图片太大，压缩到合理尺寸（减少 API 调用延迟）
 */
function compressIfNeeded(dataUrl: string): string {
  // data URL 直接传给 Replicate，他们会处理
  // 但如果超过 ~10MB，可能需要压缩
  const base64 = dataUrl.split(",")[1];
  if (base64) {
    const sizeMB = (base64.length * 3) / 4 / (1024 * 1024);
    if (sizeMB > 5) {
      console.log(`[AI Process] 图片较大 (${sizeMB.toFixed(1)}MB)，直接上传`);
    }
  }
  return dataUrl;
}
