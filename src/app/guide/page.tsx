import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, Play } from "lucide-react";

const tutorials = [
  { id: 1, title: "快速入门指南", desc: "5分钟上手圈圈AI修图", icon: "🚀" },
  { id: 2, title: "界面介绍与基本操作", desc: "了解每个功能模块的使用方法", icon: "🎯" },
  { id: 3, title: "账号注册与登录", desc: "创建账号，开始修图之旅", icon: "👤" },
  { id: 4, title: "AI模型选择与调优", desc: "选择最适合的AI模型和参数", icon: "🤖" },
  { id: 5, title: "批量处理技巧", desc: "一次处理多张图片，效率翻倍", icon: "⚡" },
  { id: 6, title: "自定义模板创建", desc: "创建你的专属修图模板", icon: "📐" },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <section className="pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-2">教学/帮助</h1>
          <p className="text-xl text-gray-500 text-center mb-10">从今天开始上手AI修图</p>

          <div className="grid md:grid-cols-2 gap-4">
            {tutorials.map((t) => (
              <div key={t.id} className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-2xl flex-shrink-0">
                  {t.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{t.desc}</p>
                  <button className="mt-3 inline-flex items-center gap-1 text-sm text-amber-600 font-medium hover:text-amber-700">
                    <Play size={14} />观看教程
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
