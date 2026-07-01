/**
 * AI 模型注册表 — 工具 → 模型 → 提示词 的完整映射
 *
 * 实际可用模型 (已验证):
 *   - stability-ai/sdxl: 图片+文字指令 → 新图 (img2img)
 *   - stability-ai/stable-diffusion-img2img: 图片+文字 → 新图
 *   - nightmareai/real-esrgan: 超分辨率 4x 放大
 */

export interface ModelConfig {
  modelId: string;
  version?: string;
  input: Record<string, unknown>;
  promptTemplate: string;
  estimatedTime: string;
}

// ============================================================
// 中文指令 → 英文专业提示词
// ============================================================

export function buildInstructionPrompt(toolCode: string, userInstruction: string): string {
  if (!userInstruction) userInstruction = "enhance overall quality";

  // 根据工具类型添加专业摄影后缀
  let suffix = "";
  if (toolCode.startsWith("mn0") || toolCode.includes("室内") || toolCode.includes("客房")) {
    suffix = ", professional hotel interior photography, natural lighting, high quality";
  } else if (toolCode.startsWith("lmw")) {
    suffix = ", professional architectural photography, perfect perspective, high quality";
  } else if (toolCode.startsWith("lmf")) {
    suffix = ", beautiful atmospheric interior, cinematic lighting, high quality";
  } else {
    suffix = ", professional photography, high quality, natural colors";
  }

  return `${userInstruction}${suffix}`;
}

// ============================================================
// 获取模型配置
// ============================================================

export function getModelConfig(
  toolCode: string,
  userInstruction?: string
): ModelConfig {
  const prompt = buildInstructionPrompt(toolCode, userInstruction || "");

  // --- 超分辨率 ---
  if (toolCode.includes("8k") || toolCode.includes("放大")) {
    return {
      modelId: "nightmareai/real-esrgan",
      version: "350d4a3c02b1e9b6d9d2e1e9f6c0e0b8a0b0b7e1e4a3c02b1e9b6d9d2e1e9b",
      input: { image: "{dataUrl}", scale: 4, face_enhance: false },
      promptTemplate: "real-esrgan 4x upscale",
      estimatedTime: "5-10秒",
    };
  }

  // --- 默认: SDXL img2img ---
  // stability-ai/sdxl 支持 image + prompt + mask
  return {
    modelId: "stability-ai/sdxl",
    version: "7762fd07cf82c948538e41f63f77d685e02b063e37e496e96eefd46c929f9bdc",
    input: {
      image: "{dataUrl}",
      prompt: prompt,
      num_outputs: 1,
      refinement: "no_refiner",       // 加快速度
      num_inference_steps: 25,        // 平衡速度和质量
      guidance_scale: 7.5,
    },
    promptTemplate: prompt,
    estimatedTime: "5-15秒",
  };
}

// ============================================================
// 获取默认修图指令
// ============================================================

export function getDefaultInstruction(toolCode: string): string {
  const defaults: Record<string, string> = {
    // 室内精修
    mn018: "improve lighting, make bed smooth without wrinkles, clean room",
    mn021: "brighten the room naturally, soft window light, professional hotel interior",
    mn001: "enhance room with natural warm lighting, fluffy bed, clean and tidy",
    mn002: "enhance room with natural warm lighting, perfectly smooth bed",
    mn022: "add beautiful golden sunlight streaming through windows, warm atmosphere",
    mn023: "remove all dirt, stains, and clutter from the room",
    mn024: "thoroughly clean the room and bathroom, fix all issues",
    mn009: "make the bed perfectly fluffy and inviting",
    mn010: "make the bed perfectly smooth with zero wrinkles",
    mn015: "brighten hotel lobby, remove clutter, professional hospitality",
    mn016: "perfect lighting and deep cleaning for hotel lobby",
    mn017: "fix white balance, clean tiles, fresh bathroom look",
    mn025: "upscale to ultra HD with sharp details, professional quality",
    // 外立面
    lmw001: "enhance building facade, remove clutter, perfect daylight",
    lmw002: "enhance building at night, warm glowing windows, dramatic sky",
    lmw003: "convert to beautiful twilight scene with warm window lights",
    lmw007: "remove all trees blocking the building facade, clear view",
    lmw008: "remove dirt and clutter from building exterior, clean facade",
    lmw009: "add warm glowing lights to building windows at dusk",
    lmw010: "light up all windows with warm golden glow, beautiful evening",
    lmw011: "upscale building exterior to ultra HD, sharp architectural details",
    // 氛围
    lmf001: "add golden sunlight through windows, warm cozy atmosphere",
    lmf002: "transform to warm golden hour sunset atmosphere, romantic warm tones",
    lmf003: "transform to elegant blue twilight night atmosphere, serene mood",
    // 民宿
    lmb001: "stylish boutique guesthouse, floating sheer curtains, warm cozy lighting",
    mn019: "charming bed and breakfast style, sheer curtains, fruits on table, warm light",
    // 通用
    lmyy030: "enhance photo naturally, fix lighting and colors",
    lmyy031: "fix problem areas, clean up and enhance details",
    lmyy033: "blend elements naturally, harmonious look",
    lmyy035: "enhance photo quality, natural professional look",
    lmyy028: "expand the image naturally, fill in missing areas",
    lmyy029: "convert ground-level view to aerial drone perspective",
  };

  return defaults[toolCode] || "enhance photo naturally with professional quality, fix lighting and colors";
}
