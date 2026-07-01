import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Play, Clock, Users } from "lucide-react";

const courses = [
  { id: 1, title: "AI修图入门", duration: "2小时", students: 1280, icon: "🎓" },
  { id: 2, title: "酒店摄影后期实战", duration: "4小时", students: 860, icon: "🏨" },
  { id: 3, title: "外立面修图技巧", duration: "3小时", students: 620, icon: "🏢" },
  { id: 4, title: "民宿风格创作", duration: "2.5小时", students: 450, icon: "🏡" },
  { id: 5, title: "视频生成入门到精通", duration: "5小时", students: 320, icon: "🎬" },
  { id: 6, title: "提示词编写技巧", duration: "1.5小时", students: 980, icon: "✍️" },
];

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <section className="pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-2">课程中心</h1>
          <p className="text-xl text-gray-500 text-center mb-10">系统学习AI修图，从入门到精通</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center text-3xl mb-4">
                  {c.icon}
                </div>
                <h3 className="font-bold text-gray-900">{c.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Clock size={12} />{c.duration}</span>
                  <span className="flex items-center gap-1"><Users size={12} />{c.students} 学员</span>
                </div>
                <button className="mt-4 w-full rounded-xl bg-amber-500 py-2 text-sm font-semibold text-white hover:bg-amber-600 transition flex items-center justify-center gap-1">
                  <Play size={14} />开始学习
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
