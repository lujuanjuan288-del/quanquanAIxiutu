"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Check, X, Zap, Star, Crown, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

// ============================================================
// 会员计划数据
// ============================================================

interface Plan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceSuffix?: string;
  originalPrice: string;
  ctaLabel: string;
  recommended?: boolean;
  color: string;
  borderColor: string;
  icon: React.ReactNode;
}

const plans: Plan[] = [
  {
    id: "free",
    name: "普通会员",
    subtitle: "免费体验",
    price: "免费",
    originalPrice: "",
    ctaLabel: "立即体验",
    color: "from-gray-500 to-gray-600",
    borderColor: "border-gray-300",
    icon: <Star size={20} />,
  },
  {
    id: "month",
    name: "月卡会员",
    subtitle: "",
    price: "¥228",
    priceSuffix: "/月",
    originalPrice: "原价 ¥468",
    ctaLabel: "立即购买",
    color: "from-blue-500 to-cyan-500",
    borderColor: "border-blue-300",
    icon: <Zap size={20} />,
  },
  {
    id: "half_year",
    name: "半年卡会员",
    subtitle: "",
    price: "¥980",
    priceSuffix: "/半年",
    originalPrice: "原价 ¥1980",
    ctaLabel: "立即购买",
    color: "from-purple-500 to-pink-500",
    borderColor: "border-purple-300",
    icon: <Sparkles size={20} />,
  },
  {
    id: "year",
    name: "年卡会员",
    subtitle: "",
    price: "¥1880",
    priceSuffix: "/年",
    originalPrice: "原价 ¥3680",
    ctaLabel: "立即购买",
    color: "from-amber-500 to-orange-500",
    borderColor: "border-amber-400",
    icon: <Crown size={20} />,
    recommended: true,
  },
  {
    id: "life",
    name: "永久会员",
    subtitle: "",
    price: "¥9980",
    priceSuffix: "/次",
    originalPrice: "原价 ¥19980",
    ctaLabel: "立即购买",
    color: "from-rose-500 to-red-600",
    borderColor: "border-rose-300",
    icon: <Crown size={20} />,
  },
];

// ============================================================
// 功能矩阵
// ============================================================

interface FeatureRow {
  feature: string;
  description?: string;
  values: Record<string, string | boolean | { label: string; status: "included" | "partial" }>;
}

const featureMatrix: FeatureRow[] = [
  {
    feature: "实用工具",
    description: "日常修图必备的快捷功能集合",
    values: {
      free: { label: "部分可用", status: "partial" },
      month: true,
      half_year: true,
      year: true,
      life: true,
    },
  },
  {
    feature: "专业功能",
    description: "无损修床、打光校色、一键修脏、室内阳光、外立面精修、外立面砍树、去除遮挡、日转夜、夜景加灯光、透视优化",
    values: {
      free: false,
      month: true,
      half_year: true,
      year: true,
      life: true,
    },
  },
  {
    feature: "使用周期",
    values: {
      free: { label: "限时体验", status: "partial" },
      month: { label: "1 个月", status: "included" },
      half_year: { label: "6 个月", status: "included" },
      year: { label: "12 个月", status: "included" },
      life: { label: "永久使用", status: "included" },
    },
  },
  {
    feature: "输出规格",
    values: {
      free: { label: "最高 2K", status: "partial" },
      month: { label: "最高 8K", status: "included" },
      half_year: { label: "最高 8K", status: "included" },
      year: { label: "最高 8K", status: "included" },
      life: { label: "最高 8K", status: "included" },
    },
  },
  {
    feature: "远程教学",
    values: {
      free: false,
      month: true,
      half_year: true,
      year: true,
      life: true,
    },
  },
  {
    feature: "批量处理",
    description: "支持一次上传多张图片，批量处理",
    values: {
      free: false,
      month: true,
      half_year: true,
      year: true,
      life: true,
    },
  },
  {
    feature: "加赠权益",
    values: {
      free: false,
      month: { label: "参与公开课", status: "included" },
      half_year: { label: "参与公开课", status: "included" },
      year: { label: "参与公开课 +30积分", status: "included" },
      life: { label: "参与公开课", status: "included" },
    },
  },
];

// ============================================================
// FAQ 数据
// ============================================================

const faqs = [
  {
    q: "购买会员后多久生效？",
    a: "在线升级成功后系统立即为账号开通，可直接使用所有会员权限和功能。",
  },
  {
    q: "会员可以退款吗？",
    a: "虚拟产品一经开通不支持退款。建议先使用免费版体验，确认满意后再升级。",
  },
  {
    q: "普通会员有哪些限制？",
    a: "普通会员可免费体验基础修图功能，但输出规格为2K，且有使用次数限制。升级会员后解锁全部专业功能和8K输出。",
  },
  {
    q: "企业版如何购买？",
    a: "如需开通企业版（多账号管理、API接入、定制模型），请联系专属顾问获取报价。",
  },
  {
    q: "云算力费用怎么算？",
    a: "插件端AI处理需在云端算力平台跑图，每张图消耗的算力积分因工具而异（约50-290积分/张），积分可通过充值获得。云端使用费与会员费分开计算。",
  },
];

// ============================================================
// 页面组件
// ============================================================

export default function VipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const renderValue = (val: FeatureRow["values"][string]) => {
    if (val === true) {
      return <Check size={18} className="text-green-500 mx-auto" />;
    }
    if (val === false) {
      return <X size={18} className="text-gray-300 mx-auto" />;
    }
    if (typeof val === "object") {
      if (val.status === "included") {
        return (
          <span className="text-xs font-medium text-green-600">{val.label}</span>
        );
      }
      return <span className="text-xs text-amber-600">{val.label}</span>;
    }
    return <span className="text-xs text-gray-500">{val}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />

      {/* ============================================ */}
      {/* Hero Section */}
      {/* ============================================ */}
      <section className="pt-24 pb-16 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            圈圈AI修图 会员计划
          </h1>
          <p className="text-xl text-gray-600 mb-3">
            解锁全部专业功能 实现智能高效修图
          </p>
          <p className="text-base text-gray-400 max-w-2xl mx-auto mb-6">
            让创作专注于灵感，把修图交给圈圈AI，为生产力赋能
          </p>

          {/* Highlights */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                <Zap size={14} className="text-amber-600" />
              </div>
              <span>50+ 专业AI工具</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <Sparkles size={14} className="text-blue-600" />
              </div>
              <span>最高8K输出</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <Check size={14} className="text-green-600" />
              </div>
              <span>批量处理</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <Star size={14} className="text-purple-600" />
              </div>
              <span>专业教学</span>
            </div>
          </div>

          {/* Cloud computing note */}
          <div className="mt-6 inline-block rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-700">
            ⚡ AI插件需在云端算力平台跑图才能使用，云端使用费需另行支付（约 ¥0.15/张起），与会员费分开计算
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Pricing Cards */}
      {/* ============================================ */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={cn(
                  "relative rounded-2xl border-2 bg-white p-6 transition hover:shadow-xl",
                  plan.recommended
                    ? "border-amber-400 shadow-lg shadow-amber-100 scale-[1.03]"
                    : plan.borderColor + " shadow-sm hover:-translate-y-1"
                )}
              >
                {/* Recommended badge */}
                {plan.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-4 py-1 text-xs font-bold text-white shadow-sm">
                    推荐
                  </div>
                )}

                {/* Icon */}
                <div
                  className={cn(
                    "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white mb-3",
                    plan.color
                  )}
                >
                  {plan.icon}
                </div>

                {/* Name */}
                <h3 className="text-lg font-bold text-gray-900">{plan.name}</h3>
                {plan.subtitle && (
                  <p className="text-sm text-gray-400 mt-0.5">{plan.subtitle}</p>
                )}

                {/* Price */}
                <div className="mt-4 mb-1">
                  <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                  {plan.priceSuffix && (
                    <span className="text-base text-gray-400 ml-0.5">{plan.priceSuffix}</span>
                  )}
                </div>
                {plan.originalPrice && (
                  <p className="text-xs text-gray-400 line-through mb-4">
                    {plan.originalPrice}
                  </p>
                )}

                {/* CTA */}
                <button
                  className={cn(
                    "w-full rounded-xl py-2.5 text-sm font-semibold transition",
                    plan.recommended
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md hover:shadow-lg"
                      : plan.id === "free"
                        ? "border-2 border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50"
                        : "bg-gradient-to-r text-white shadow-sm hover:shadow-md " + plan.color
                  )}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Feature Comparison Matrix */}
      {/* ============================================ */}
      <section className="pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            功能对比
          </h2>

          {/* Desktop table */}
          <div className="hidden lg:block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">
                    功能模块
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} className="px-4 py-4 text-center">
                      <span className="text-sm font-semibold text-gray-700">{p.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureMatrix.map((row, i) => (
                  <tr
                    key={i}
                    className={cn("border-b last:border-0", i % 2 === 0 ? "bg-white" : "bg-gray-50/50")}
                  >
                    <td className="px-6 py-3.5">
                      <span className="text-sm font-medium text-gray-800">{row.feature}</span>
                      {row.description && (
                        <p className="text-xs text-gray-400 mt-0.5 max-w-xs">{row.description}</p>
                      )}
                    </td>
                    {plans.map((p) => (
                      <td key={p.id} className="px-4 py-3.5 text-center">
                        {renderValue(row.values[p.id])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="lg:hidden space-y-6">
            {plans.map((plan) => (
              <div key={plan.id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white",
                      plan.color
                    )}
                  >
                    {plan.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{plan.name}</h3>
                    <p className="text-xl font-bold text-gray-900">
                      {plan.price}
                      {plan.priceSuffix && (
                        <span className="text-sm font-normal text-gray-400">{plan.priceSuffix}</span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  {featureMatrix.map((row, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{row.feature}</span>
                      {renderValue(row.values[plan.id])}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FAQ */}
      {/* ============================================ */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
            常见问题
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 bg-white overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
                >
                  <span className="text-sm font-medium text-gray-800">{faq.q}</span>
                  {openFaq === i ? (
                    <ChevronUp size={18} className="text-gray-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Enterprise CTA */}
      {/* ============================================ */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <div className="rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 p-10 text-white">
            <h3 className="text-2xl font-bold mb-3">需要企业版？</h3>
            <p className="text-slate-300 mb-6 max-w-md mx-auto">
              多账号管理、API 接入、定制化 AI 模型、专属技术支持，联系我们的企业顾问获取方案。
            </p>
            <button className="rounded-xl bg-white px-8 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition shadow-lg">
              联系专属顾问
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
