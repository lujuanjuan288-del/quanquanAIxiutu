/**
 * 客户端图片处理工具 — 使用 Canvas API 实现可见的修图效果
 *
 * 演示模式：在不接入 AI API 的情况下，也能看到明显的图像变化。
 * 接入真实 AI 时，替换为 API 调用即可。
 */

type EffectFunction = (
  ctx: CanvasRenderingContext2D,
  imageData: ImageData,
  intensity: number
) => void;

// ============================================================
// 各种修图效果
// ============================================================

/** 打光 — 提升整体亮度，高光增强 */
function applyLighting(data: ImageData, intensity: number) {
  const factor = 1 + intensity / 100; // 1.0 ~ 2.0
  for (let i = 0; i < data.data.length; i += 4) {
    data.data[i] = Math.min(255, data.data[i] * factor);     // R
    data.data[i + 1] = Math.min(255, data.data[i + 1] * factor); // G
    data.data[i + 2] = Math.min(255, data.data[i + 2] * factor); // B
  }
}

/** 修脏/清洁 — 降噪平滑 */
function applyClean(data: ImageData, intensity: number) {
  const w = data.width, h = data.height;
  const copy = new Uint8ClampedArray(data.data);
  const radius = Math.round(intensity / 20); // 1~5

  for (let y = radius; y < h - radius; y++) {
    for (let x = radius; x < w - radius; x++) {
      let r = 0, g = 0, b = 0, count = 0;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const idx = ((y + dy) * w + (x + dx)) * 4;
          r += copy[idx];
          g += copy[idx + 1];
          b += copy[idx + 2];
          count++;
        }
      }
      const idx = (y * w + x) * 4;
      data.data[idx] = r / count;
      data.data[idx + 1] = g / count;
      data.data[idx + 2] = b / count;
    }
  }
}

/** 阳光 — 顶部暖光渐变 */
function applySunlight(data: ImageData, intensity: number) {
  const w = data.width, h = data.height;
  const alpha = intensity / 100;

  for (let y = 0; y < h; y++) {
    // 从顶部向下逐渐减弱
    const rowFactor = Math.max(0, 1 - y / (h * 0.6)) * alpha;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      // 叠加暖光
      data.data[idx] = Math.min(255, data.data[idx] + 60 * rowFactor);
      data.data[idx + 1] = Math.min(255, data.data[idx + 1] + 40 * rowFactor);
      data.data[idx + 2] = Math.min(255, data.data[idx + 2] + 10 * rowFactor);
    }
  }
}

/** 日转夜 — 降低亮度 + 蓝紫色调 */
function applyNight(data: ImageData, intensity: number) {
  const factor = 1 - intensity / 150; // 暗化程度
  for (let i = 0; i < data.data.length; i += 4) {
    // 压暗
    data.data[i] *= factor;
    data.data[i + 1] *= factor;
    data.data[i + 2] *= factor;
    // 加蓝紫色调
    data.data[i + 2] = Math.min(255, data.data[i + 2] * 1.3);
    data.data[i] = Math.min(255, data.data[i] * 0.85);
  }
}

/** 色温 — 暖化/冷化 */
function applyColorTemp(data: ImageData, intensity: number) {
  const warmth = (intensity - 50) / 50; // -1 ~ 1
  for (let i = 0; i < data.data.length; i += 4) {
    if (warmth > 0) {
      data.data[i] = Math.min(255, data.data[i] + 30 * warmth);
      data.data[i + 1] = Math.min(255, data.data[i + 1] + 15 * warmth);
      data.data[i + 2] = Math.max(0, data.data[i + 2] - 20 * warmth);
    } else {
      data.data[i + 2] = Math.min(255, data.data[i + 2] + 30 * Math.abs(warmth));
      data.data[i] = Math.max(0, data.data[i] - 20 * Math.abs(warmth));
    }
  }
}

/** 高对比度 — 加强对比 */
function applyContrast(data: ImageData, intensity: number) {
  const factor = (259 * (128 + intensity)) / (128 * (259 - intensity));
  for (let i = 0; i < data.data.length; i += 4) {
    data.data[i] = Math.min(255, Math.max(0, factor * (data.data[i] - 128) + 128));
    data.data[i + 1] = Math.min(255, Math.max(0, factor * (data.data[i + 1] - 128) + 128));
    data.data[i + 2] = Math.min(255, Math.max(0, factor * (data.data[i + 2] - 128) + 128));
  }
}

/** 饱和度 */
function applySaturation(data: ImageData, intensity: number) {
  const factor = 1 + intensity / 100;
  for (let i = 0; i < data.data.length; i += 4) {
    const gray = data.data[i] * 0.299 + data.data[i + 1] * 0.587 + data.data[i + 2] * 0.114;
    data.data[i] = Math.min(255, gray + (data.data[i] - gray) * factor);
    data.data[i + 1] = Math.min(255, gray + (data.data[i + 1] - gray) * factor);
    data.data[i + 2] = Math.min(255, gray + (data.data[i + 2] - gray) * factor);
  }
}

/** 锐化 */
function applySharpen(data: ImageData, intensity: number) {
  const w = data.width, h = data.height;
  const copy = new Uint8ClampedArray(data.data);
  const strength = intensity / 50; // 0.2 ~ 2

  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = (y * w + x) * 4;
      for (let c = 0; c < 3; c++) {
        const current = copy[idx + c];
        const surrounding =
          copy[((y - 1) * w + x) * 4 + c] +
          copy[((y + 1) * w + x) * 4 + c] +
          copy[(y * w + (x - 1)) * 4 + c] +
          copy[(y * w + (x + 1)) * 4 + c];
        data.data[idx + c] = Math.min(255, Math.max(0,
          current + (current - surrounding / 4) * strength
        ));
      }
    }
  }
}

// ============================================================
// 工具 → 效果映射 (根据 toolId 应用不同效果组合)
// ============================================================

function getEffectsForTool(toolId: string): { effect: (data: ImageData, intensity: number) => void; intensity: number }[] {
  // 室内精修类
  if (toolId.includes("mn018") || toolId.includes("打光") || toolId.startsWith("mn0")) {
    if (toolId.includes("打光") || toolId === "mn021") {
      // 一键打光：亮度和对比度
      return [
        { effect: applyLighting, intensity: 75 },
        { effect: applyContrast, intensity: 30 },
      ];
    }
    if (toolId.includes("修脏") || toolId === "mn023" || toolId === "mn024") {
      return [
        { effect: applyClean, intensity: 70 },
        { effect: applySharpen, intensity: 40 },
      ];
    }
    if (toolId.includes("阳光") || toolId === "mn022") {
      return [
        { effect: applySunlight, intensity: 75 },
        { effect: applyLighting, intensity: 30 },
      ];
    }
    if (toolId.includes("8k") || toolId.includes("放大") || toolId === "mn025") {
      return [
        { effect: applySharpen, intensity: 80 },
        { effect: applyContrast, intensity: 25 },
      ];
    }
    // 默认室内精修：综合打光+修脏
    return [
      { effect: applyLighting, intensity: 60 },
      { effect: applyClean, intensity: 40 },
      { effect: applySaturation, intensity: 20 },
    ];
  }

  // 外立面精修类
  if (toolId.startsWith("lmw")) {
    if (toolId.includes("日转夜") || toolId === "lmw003" || toolId === "lmw006") {
      return [
        { effect: applyNight, intensity: 75 },
        { effect: applyContrast, intensity: 30 },
      ];
    }
    if (toolId.includes("灯光") || toolId.includes("亮灯") || toolId === "lmw009" || toolId === "lmw010") {
      return [
        { effect: applyLighting, intensity: 50 },
        { effect: applySaturation, intensity: 35 },
        { effect: applySunlight, intensity: 30 },
      ];
    }
    // 默认外立面：对比度+锐化+修脏
    return [
      { effect: applyContrast, intensity: 50 },
      { effect: applySharpen, intensity: 60 },
      { effect: applyClean, intensity: 35 },
    ];
  }

  // 室内氛围
  if (toolId.startsWith("lmf")) {
    if (toolId.includes("黄昏") || toolId === "lmf002") {
      return [
        { effect: applySunlight, intensity: 80 },
        { effect: applyColorTemp, intensity: 80 },
      ];
    }
    if (toolId.includes("夜景") || toolId === "lmf003") {
      return [
        { effect: applyNight, intensity: 70 },
        { effect: applyColorTemp, intensity: 15 },
      ];
    }
    return [
      { effect: applySunlight, intensity: 65 },
      { effect: applyLighting, intensity: 25 },
    ];
  }

  // 通用 / 民宿风
  if (toolId === "mn019" || toolId.includes("民宿")) {
    return [
      { effect: applyLighting, intensity: 50 },
      { effect: applySaturation, intensity: 35 },
      { effect: applyColorTemp, intensity: 65 },
    ];
  }

  // 图生视频（对首帧做增强）
  if (toolId.startsWith("lmyy03")) {
    return [
      { effect: applySharpen, intensity: 50 },
      { effect: applySaturation, intensity: 30 },
    ];
  }

  // 通用默认效果
  return [
    { effect: applyLighting, intensity: 45 },
    { effect: applyContrast, intensity: 30 },
    { effect: applySaturation, intensity: 25 },
  ];
}

// ============================================================
// 主处理函数
// ============================================================

export async function processImageOnClient(
  toolId: string,
  imageDataUrl: string,
  onProgress: (pct: number) => void
): Promise<string> {
  // 模拟处理时间，让进度条可见
  const duration = 800 + Math.random() * 1200;
  const steps = 8;

  // 加载图片
  const img = await loadImage(imageDataUrl);
  onProgress(10);

  // 创建 canvas
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(img, 0, 0);
  onProgress(20);

  // 获取 image data
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  onProgress(30);

  // 应用效果
  const effects = getEffectsForTool(toolId);
  const stepTime = duration / steps / effects.length;

  for (let i = 0; i < effects.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, stepTime));
    effects[i].effect(imageData, effects[i].intensity);
    onProgress(30 + Math.round(((i + 1) / effects.length) * 65));
  }

  // 写回 canvas
  ctx.putImageData(imageData, 0, 0);
  onProgress(97);

  // 导出
  const result = canvas.toDataURL("image/jpeg", 0.92);
  onProgress(100);

  return result;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
