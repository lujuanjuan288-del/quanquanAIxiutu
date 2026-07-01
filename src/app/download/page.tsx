import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Download, Apple, Monitor } from "lucide-react";

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <section className="pt-24 pb-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">圈圈AI修图 插件下载</h1>
          <p className="text-xl text-gray-500 mb-10">支持 Windows 和 macOS，一键安装到 Photoshop</p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-lg transition">
              <Monitor size={40} className="mx-auto mb-4 text-blue-500" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Windows 版</h3>
              <p className="text-sm text-gray-400 mb-4">Win10 22H2及以上<br />PS 2025及以上</p>
              <button className="rounded-xl bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition shadow-sm">
                <Download size={14} className="inline mr-1" />下载 Windows 版
              </button>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-lg transition">
              <Apple size={40} className="mx-auto mb-4 text-gray-700" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">macOS 版</h3>
              <p className="text-sm text-gray-400 mb-4">macOS 14.0及以上（M芯片）<br />PS 2025及以上</p>
              <button className="rounded-xl bg-gray-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-900 transition shadow-sm">
                <Download size={14} className="inline mr-1" />下载 macOS 版
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
