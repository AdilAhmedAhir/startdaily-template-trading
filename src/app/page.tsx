"use client";

import React, { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Ship,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Globe,
  Package,
  AlertTriangle,
  Bell,
  Settings,
  Anchor,
  FileCheck,
  Clock,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Container,
  Warehouse,
  CircleDot,
  Shield,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";

// ─── Dummy Data ────────────────────────────────────────────────────────────────

const shipments = [
  { id: "TF-78201", vessel: "MSC Celestina", origin: "Shanghai", originCode: "CN", destination: "Rotterdam", destCode: "NL", cargo: "Electronics — 4x 40ft HC", value: "$1.24M", eta: "Mar 8", status: "in-transit", progress: 68, daysLeft: 12 },
  { id: "TF-78202", vessel: "Maersk Eindhoven", origin: "Mumbai", originCode: "IN", destination: "Hamburg", destCode: "DE", cargo: "Textiles — 8x 20ft", value: "$680K", eta: "Feb 28", status: "customs", progress: 92, daysLeft: 2 },
  { id: "TF-78203", vessel: "CMA CGM Marco Polo", origin: "Ho Chi Minh", originCode: "VN", destination: "Los Angeles", destCode: "US", cargo: "Furniture — 6x 40ft", value: "$920K", eta: "Mar 15", status: "in-transit", progress: 42, daysLeft: 19 },
  { id: "TF-78204", vessel: "Evergreen Triton", origin: "Busan", originCode: "KR", destination: "Dubai", destCode: "AE", cargo: "Auto Parts — 3x 40ft", value: "$540K", eta: "Mar 3", status: "delayed", progress: 55, daysLeft: 7 },
  { id: "TF-78205", vessel: "ONE Commitment", origin: "Yokohama", originCode: "JP", destination: "Singapore", destCode: "SG", cargo: "Machinery — 2x 40ft OT", value: "$1.85M", eta: "Feb 26", status: "delivered", progress: 100, daysLeft: 0 },
  { id: "TF-78206", vessel: "Hapag-Lloyd Berlin", origin: "Santos", originCode: "BR", destination: "Antwerp", destCode: "BE", cargo: "Coffee Beans — 12x 20ft", value: "$2.10M", eta: "Mar 12", status: "loading", progress: 15, daysLeft: 16 },
];

const tradeVolumeData = [
  { month: "Sep", imports: 4200, exports: 3800 },
  { month: "Oct", imports: 4800, exports: 4100 },
  { month: "Nov", imports: 5100, exports: 4500 },
  { month: "Dec", imports: 4600, exports: 5200 },
  { month: "Jan", imports: 5400, exports: 4800 },
  { month: "Feb", imports: 5800, exports: 5100 },
];

const tradePartners = [
  { country: "China", flag: "🇨🇳", volume: "$8.4M", share: 32, trend: "+12%" },
  { country: "Germany", flag: "🇩🇪", volume: "$4.2M", share: 16, trend: "+8%" },
  { country: "Vietnam", flag: "🇻🇳", volume: "$3.6M", share: 14, trend: "+24%" },
  { country: "India", flag: "🇮🇳", volume: "$2.8M", share: 11, trend: "+6%" },
  { country: "Brazil", flag: "🇧🇷", volume: "$2.1M", share: 8, trend: "+18%" },
  { country: "Japan", flag: "🇯🇵", volume: "$1.9M", share: 7, trend: "-3%" },
];

const complianceData = [
  { name: "Cleared", value: 74, color: "#22c55e" },
  { name: "Pending", value: 18, color: "#f59e0b" },
  { name: "Flagged", value: 8, color: "#ef4444" },
];

const documentsQueue = [
  { doc: "Bill of Lading", ref: "BL-2025-4201", shipment: "TF-78201", status: "verified", icon: FileCheck },
  { doc: "Commercial Invoice", ref: "INV-CN-88412", shipment: "TF-78201", status: "verified", icon: FileCheck },
  { doc: "Certificate of Origin", ref: "COO-VN-33201", shipment: "TF-78203", status: "pending", icon: Clock },
  { doc: "Phytosanitary Cert", ref: "PHY-BR-10090", shipment: "TF-78206", status: "pending", icon: Clock },
  { doc: "Letter of Credit", ref: "LC-HH-78202", shipment: "TF-78202", status: "flagged", icon: AlertTriangle },
  { doc: "Insurance Policy", ref: "INS-JP-55401", shipment: "TF-78205", status: "verified", icon: Shield },
];

const portCharges = [
  { port: "Shanghai", charges: 42, color: "#14b8a6" },
  { port: "Rotterdam", charges: 38, color: "#2dd4bf" },
  { port: "Hamburg", charges: 35, color: "#5eead4" },
  { port: "Los Angeles", charges: 48, color: "#99f6e4" },
  { port: "Dubai", charges: 28, color: "#14b8a6" },
  { port: "Singapore", charges: 32, color: "#2dd4bf" },
];

// ─── Animation Variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
} as const satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" as const },
  },
} as const satisfies Variants;

// ─── Helper Components ─────────────────────────────────────────────────────────

function ShipmentBadge({ status }: { status: string }) {
  const map: Record<string, { className: string; label: string }> = {
    "in-transit": { className: "badge-in-transit", label: "In Transit" },
    customs: { className: "badge-customs", label: "Customs" },
    delivered: { className: "badge-delivered", label: "Delivered" },
    delayed: { className: "badge-delayed", label: "Delayed" },
    loading: { className: "badge-loading", label: "Loading" },
  };
  const cfg = map[status] || map["in-transit"];
  return (
    <span className={`${cfg.className} px-2.5 py-0.5 rounded-full text-[10px] font-semibold`}>
      {cfg.label}
    </span>
  );
}

function DocStatus({ status }: { status: string }) {
  if (status === "verified") return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
  if (status === "pending") return <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />;
  return <XCircle className="w-4 h-4 text-red-400" />;
}

// ─── Main Dashboard ────────────────────────────────────────────────────────────

export default function TradingDashboard() {
  const [currentTime, setCurrentTime] = useState("");
  const [activeShipments, setActiveShipments] = useState(23);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      );
      setActiveShipments(22 + Math.floor(Math.random() * 4));
    }, 1500);
    setCurrentTime(
      new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
    );
    return () => clearInterval(timer);
  }, []);

  const kpis = [
    { label: "Trade Volume (MTD)", value: "$26.2M", sub: "Imports + Exports", icon: Globe, trend: "+14.8%", trendUp: true, color: "#14b8a6" },
    { label: "Active Shipments", value: activeShipments.toString(), sub: "Across 12 trade lanes", icon: Ship, trend: "+3", trendUp: true, color: "#2dd4bf" },
    { label: "Avg Transit Time", value: "18.4 days", sub: "Target: 20 days", icon: Clock, trend: "-8%", trendUp: true, color: "#14b8a6" },
    { label: "Customs Clearance", value: "96.2%", sub: "On-time rate", icon: Shield, trend: "+2.1%", trendUp: true, color: "#2dd4bf" },
  ];

  return (
    <div className="min-h-screen mesh-maritime shipping-grid">
      {/* ── Header ─────────────────────────────────────────────────── */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="sticky top-0 z-50 border-b border-[#334155] bg-[#0c1222]/85 backdrop-blur-xl"
      >
        <div className="max-w-[1600px] mx-auto px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center shadow-lg shadow-teal-900/30">
                <Anchor className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#14b8a6] rounded-full pulse-teal" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                <span className="text-[#14b8a6] teal-glow">TradeFlow</span>{" "}
                <span className="text-[#94a3b8] font-medium">Command</span>
              </h1>
              <p className="text-[10px] tracking-[0.18em] text-[#475569] uppercase font-semibold">
                Powered by Start Daily HQ
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1e293b] border border-[#334155] text-xs">
              <Globe className="w-3.5 h-3.5 text-[#14b8a6]" />
              <span className="text-[#e2e8f0] font-medium">12 Active Trade Lanes</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#14b8a6]/10 border border-[#14b8a6]/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#14b8a6] opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14b8a6]" />
              </span>
              <span className="text-sm font-bold text-[#14b8a6] font-mono">{activeShipments}</span>
              <span className="text-[11px] text-[#14b8a6]/70">live</span>
            </div>
            <span className="hidden md:block text-xs font-mono text-[#475569]">{currentTime || "--:--:--"}</span>
            <button className="relative p-2 rounded-xl hover:bg-[#1e293b] transition-colors">
              <Bell className="w-5 h-5 text-[#475569]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="p-2 rounded-xl hover:bg-[#1e293b] transition-colors">
              <Settings className="w-5 h-5 text-[#475569]" />
            </button>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0d9488] flex items-center justify-center text-sm font-bold text-white">
              SD
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── Main Content ───────────────────────────────────────────── */}
      <main className="max-w-[1600px] mx-auto px-6 py-6">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div key={i} variants={itemVariants} className="trade-card p-5 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${kpi.color}15` }}>
                    <kpi.icon className="w-5 h-5" style={{ color: kpi.color }} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${kpi.trendUp ? "text-emerald-400" : "text-red-400"}`}>
                    {kpi.trendUp ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                    <span>{kpi.trend}</span>
                  </div>
                </div>
                <p className="text-xs text-[#94a3b8] mb-0.5">{kpi.label}</p>
                <p className="text-2xl font-bold font-mono tracking-tight" style={{ color: kpi.color }}>
                  {kpi.value}
                </p>
                <p className="text-[11px] text-[#475569] mt-1">{kpi.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Shipment Tracker Table */}
          <motion.div variants={itemVariants} className="trade-card overflow-hidden">
            <div className="p-6 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold flex items-center gap-2">
                  <Container className="w-4 h-4 text-[#14b8a6]" />
                  Active Shipment Tracker
                </h2>
                <p className="text-[11px] text-[#475569] mt-0.5">Real-time cargo movements — all trade lanes</p>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#14b8a6]/10 text-[#2dd4bf] border border-[#14b8a6]/20 font-medium">6 active shipments</span>
              </div>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-t border-b border-[#334155]/60 text-[#64748b] text-[10px] uppercase tracking-wider">
                    <th className="text-left px-6 py-2.5 font-semibold">Shipment</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Route</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Cargo</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Value</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Progress</th>
                    <th className="text-left px-4 py-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.map((s, i) => (
                    <motion.tr
                      key={s.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + i * 0.06 }}
                      className="border-b border-[#1e293b] hover:bg-[#14b8a6]/5 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-3">
                        <p className="text-xs font-bold font-mono text-[#e2e8f0]">{s.id}</p>
                        <p className="text-[10px] text-[#64748b]">{s.vessel}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5 text-xs">
                          <span className="text-[#94a3b8]">{s.originCode}</span>
                          <span className="text-[10px]">{s.origin}</span>
                          <ArrowRight className="w-3 h-3 text-[#14b8a6]" />
                          <span className="text-[#94a3b8]">{s.destCode}</span>
                          <span className="text-[10px]">{s.destination}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-[#94a3b8] max-w-[200px]">{s.cargo}</td>
                      <td className="px-4 py-3 text-xs font-bold font-mono text-[#e2e8f0]">{s.value}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-1.5 bg-[#0c1222] rounded-full overflow-hidden">
                            <motion.div
                              className="h-full rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${s.progress}%` }}
                              transition={{ duration: 0.8, delay: 0.4 + i * 0.08 }}
                              style={{
                                background: s.status === "delayed" ? "#ef4444"
                                  : s.status === "delivered" ? "#22c55e"
                                    : s.status === "customs" ? "#f59e0b"
                                      : "#14b8a6",
                              }}
                            />
                          </div>
                          <span className="text-[10px] font-mono text-[#64748b]">{s.progress}%</span>
                        </div>
                        {s.daysLeft > 0 && (
                          <p className="text-[9px] text-[#475569] mt-0.5">ETA {s.eta} · {s.daysLeft}d</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <ShipmentBadge status={s.status} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Charts Row: Trade Volume + Compliance Pie + Port Charges */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Trade Volume Area Chart */}
            <motion.div variants={itemVariants} className="trade-card p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-sm font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#14b8a6]" />
                    Trade Volume Trend
                  </h2>
                  <p className="text-[11px] text-[#475569] mt-0.5">Import vs Export volume — last 6 months ($K)</p>
                </div>
                <div className="flex items-center gap-4 text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#14b8a6]" /> Imports</span>
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#d97706]" /> Exports</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={tradeVolumeData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradImports" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#14b8a6" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#14b8a6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="gradExports" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d97706" stopOpacity={0.2} />
                      <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                  <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} unit="K" />
                  <Tooltip
                    contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}
                    labelStyle={{ color: "#e2e8f0", fontWeight: 600, fontSize: 12 }}
                    itemStyle={{ fontSize: 11 }}
                  />
                  <Area type="monotone" dataKey="imports" name="Imports" stroke="#14b8a6" strokeWidth={2} fill="url(#gradImports)" />
                  <Area type="monotone" dataKey="exports" name="Exports" stroke="#d97706" strokeWidth={2} fill="url(#gradExports)" />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Compliance Donut */}
            <motion.div variants={itemVariants} className="trade-card p-6 flex flex-col">
              <h2 className="text-sm font-semibold flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-[#14b8a6]" />
                Customs Compliance
              </h2>
              <p className="text-[11px] text-[#475569] mb-3">Document clearance status — This month</p>
              <div className="flex-1 flex items-center justify-center min-h-0">
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie
                      data={complianceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={72}
                      paddingAngle={4}
                      dataKey="value"
                      strokeWidth={0}
                    >
                      {complianceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-3 pt-3 border-t border-[#334155]/50">
                {complianceData.map((c, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                      <span className="text-xs text-[#94a3b8]">{c.name}</span>
                    </div>
                    <span className="text-xs font-bold font-mono text-[#e2e8f0]">{c.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Row: Trade Partners + Document Queue */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Trade Partners */}
            <motion.div variants={itemVariants} className="trade-card overflow-hidden">
              <div className="p-6 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#14b8a6]" />
                    Top Trade Partners
                  </h2>
                  <p className="text-[11px] text-[#475569] mt-0.5">Volume breakdown — Last 30 days</p>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-[#334155] transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-[#475569]" />
                </button>
              </div>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-t border-b border-[#334155]/60 text-[#64748b] text-[10px] uppercase tracking-wider">
                      <th className="text-left px-6 py-2.5 font-semibold">Country</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Volume</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Share</th>
                      <th className="text-left px-4 py-2.5 font-semibold">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradePartners.map((p, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + i * 0.06 }}
                        className="border-b border-[#1e293b] hover:bg-[#14b8a6]/5 transition-colors cursor-pointer"
                      >
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{p.flag}</span>
                            <span className="text-xs font-medium text-[#e2e8f0]">{p.country}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs font-bold font-mono text-[#e2e8f0]">{p.volume}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-[#0c1222] rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full bg-[#14b8a6]"
                                initial={{ width: 0 }}
                                animate={{ width: `${p.share}%` }}
                                transition={{ duration: 0.6, delay: 0.6 + i * 0.08 }}
                              />
                            </div>
                            <span className="text-[10px] font-mono text-[#64748b]">{p.share}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`flex items-center gap-0.5 text-xs font-semibold ${p.trend.startsWith("+") ? "text-emerald-400" : "text-red-400"}`}>
                            {p.trend.startsWith("+") ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {p.trend}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Document Clearance Queue */}
            <motion.div variants={itemVariants} className="trade-card overflow-hidden">
              <div className="p-6 pb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#d97706]" />
                    Document Clearance Queue
                  </h2>
                  <p className="text-[11px] text-[#475569] mt-0.5">Trade compliance documents — Priority queue</p>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/20 font-semibold">1 flagged</span>
                </div>
              </div>
              <div className="px-6 pb-4 space-y-2">
                {documentsQueue.map((doc, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.06 }}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer ${doc.status === "flagged"
                        ? "bg-red-500/5 border-red-500/20 hover:border-red-500/40"
                        : doc.status === "pending"
                          ? "bg-amber-500/5 border-amber-500/10 hover:border-amber-500/30"
                          : "bg-[#0c1222]/40 border-[#334155]/40 hover:border-[#14b8a6]/30"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <DocStatus status={doc.status} />
                      <div>
                        <p className="text-xs font-medium text-[#e2e8f0]">{doc.doc}</p>
                        <p className="text-[10px] text-[#475569] font-mono">{doc.ref} · {doc.shipment}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold capitalize ${doc.status === "verified" ? "text-emerald-400" : doc.status === "pending" ? "text-amber-400" : "text-red-400"
                      }`}>
                      {doc.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Port Charges Bar Chart */}
          <motion.div variants={itemVariants} className="trade-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-sm font-semibold flex items-center gap-2">
                  <Warehouse className="w-4 h-4 text-[#14b8a6]" />
                  Port Handling Charges
                </h2>
                <p className="text-[11px] text-[#475569] mt-0.5">Average charges per TEU across major ports ($K)</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={portCharges} margin={{ top: 0, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} opacity={0.3} />
                <XAxis dataKey="port" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} unit="K" />
                <Tooltip
                  contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "10px", boxShadow: "0 8px 24px rgba(0,0,0,0.5)" }}
                  labelStyle={{ color: "#e2e8f0", fontWeight: 600, fontSize: 12 }}
                  itemStyle={{ fontSize: 11 }}
                />
                <Bar dataKey="charges" name="Charges" radius={[6, 6, 0, 0]} barSize={28}>
                  {portCharges.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Footer */}
          <motion.footer
            variants={itemVariants}
            className="flex items-center justify-between py-6 border-t border-[#334155] text-[11px] text-[#475569]"
          >
            <p>© 2025 Start Daily HQ. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                12 trade lanes active
              </span>
              <span>v2.6.0</span>
            </div>
          </motion.footer>
        </motion.div>
      </main>
    </div>
  );
}
