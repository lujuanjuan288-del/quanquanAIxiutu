type ClassValue = string | number | boolean | null | undefined | ClassValue[] | Record<string, unknown>;

// Simple cn utility — no dependency needed
export function cn(...inputs: ClassValue[]): string {
  let result = "";
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string") {
      result += (result ? " " : "") + input;
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) result += (result ? " " : "") + nested;
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
        if (value) result += (result ? " " : "") + key;
      }
    }
  }
  return result;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  if (diff < 60000) return "刚刚";
  if (diff < 3600000) return `${Math.floor(diff / 60000)} 分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} 小时前`;
  return date.toLocaleDateString("zh-CN");
}
