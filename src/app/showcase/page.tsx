import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const cases = [
  { id: 1, title: "海景度假酒店 · 大堂", image: "https://placehold.co/600x400/1a1a2e/fff?text=案例1" },
  { id: 2, title: "都市商务酒店 · 外观", image: "https://placehold.co/600x400/16213e/fff?text=案例2" },
  { id: 3, title: "山景度假村 · 客房", image: "https://placehold.co/600x400/0f3460/fff?text=案例3" },
  { id: 4, title: "精品酒店 · 大堂", image: "https://placehold.co/600x400/1a1a2e/fff?text=案例4" },
  { id: 5, title: "度假酒店 · 泳池", image: "https://placehold.co/600x400/16213e/fff?text=案例5" },
  { id: 6, title: "度假酒店 · 套房", image: "https://placehold.co/600x400/0f3460/fff?text=案例6" },
  { id: 7, title: "度假酒店 · 花园", image: "https://placehold.co/600x400/1a1a2e/fff?text=案例7" },
  { id: 8, title: "海景度假酒店 · 客房", image: "https://placehold.co/600x400/16213e/fff?text=案例8" },
];

export default function ShowcasePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      <section className="pt-24 pb-16">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 text-center mb-2">作品案例</h1>
          <p className="text-xl text-gray-500 text-center mb-10">专业视觉包装一站式服务，显著提升影像品质</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cases.map((c) => (
              <div key={c.id} className="rounded-xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-lg transition group">
                <img src={c.image} alt={c.title} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
                <div className="p-3">
                  <p className="text-sm font-medium text-gray-700">{c.title}</p>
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
