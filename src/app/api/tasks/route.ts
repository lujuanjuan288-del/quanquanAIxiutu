import { NextRequest, NextResponse } from "next/server";
import { taskStore } from "@/lib/task-store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (id) {
    const task = taskStore.get(id);
    if (!task) {
      return NextResponse.json(
        { success: false, message: "任务不存在" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: task });
  }

  return NextResponse.json({
    success: true,
    data: taskStore.getAll(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { toolId, toolName, toolIcon, originalName, originalUrl, powerCost } = body;

    if (!toolId || !originalUrl) {
      return NextResponse.json(
        { success: false, message: "缺少必要参数" },
        { status: 400 }
      );
    }

    const task = taskStore.add({
      toolId,
      toolName: toolName || toolId,
      toolIcon: toolIcon || "🖼️",
      originalName: originalName || "未命名图片",
      originalUrl,
      powerCost: powerCost || 0,
    });

    return NextResponse.json({ success: true, data: task });
  } catch (error) {
    console.error("Create task error:", error);
    return NextResponse.json(
      { success: false, message: "创建任务失败" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const body = await req.json();
    const { ids } = body;

    if (!ids || !Array.isArray(ids)) {
      return NextResponse.json(
        { success: false, message: "缺少任务ID列表" },
        { status: 400 }
      );
    }

    taskStore.deleteMany(ids);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete tasks error:", error);
    return NextResponse.json(
      { success: false, message: "删除任务失败" },
      { status: 500 }
    );
  }
}
