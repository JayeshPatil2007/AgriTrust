import { useState } from "react";
import { marketPrices, mspRates } from "@/data/demo-data";
import { formatINRFull } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Warehouse, ShoppingCart, Activity, BarChart3, Info, ShieldCheck } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart } from "recharts";
import { motion } from "motion/react";

const crops = ["wheat", "rice", "cotton", "soybean"] as const;
const cropColors: Record<string, string> = {
  wheat: "#F59E0B", // amber-500
  rice: "#10B981",  // emerald-500
  cotton: "#6366F1", // indigo-500
  soybean: "#F97316", // orange-500
};

export default function MarketForecast() {
  const [selectedCrop, setSelectedCrop] = useState<typeof crops[number]>("wheat");

  const latest = marketPrices[marketPrices.length - 1];
  const prev = marketPrices[marketPrices.length - 2];
  const currentPrice = latest[selectedCrop];
  const prevPrice = prev[selectedCrop];
  const change = ((currentPrice - prevPrice) / prevPrice * 100).toFixed(1);
  const msp = mspRates[selectedCrop];
  const aboveMsp = currentPrice >= msp;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-3">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">AI Market Intelligence</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Market Forecast
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Predictive analytics for APMC mandi prices and optimal selling windows.
          </p>
        </div>

        {/* Crop Selector */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {crops.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedCrop(c)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all whitespace-nowrap border ${
                selectedCrop === c 
                  ? "bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white shadow-md" 
                  : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 dark:hover:bg-slate-800"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm">
            <CardContent className="p-4 md:p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Current Price</p>
                <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">₹</span>
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{formatINRFull(currentPrice)}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">per quintal</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm">
            <CardContent className="p-4 md:p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">30D Change</p>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${Number(change) >= 0 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400'}`}>
                  {Number(change) >= 0 ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                </div>
              </div>
              <p className={`text-2xl md:text-3xl font-bold ${Number(change) >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                {Number(change) > 0 ? '+' : ''}{change}%
              </p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">vs last month</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm">
            <CardContent className="p-4 md:p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Govt MSP</p>
                <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">{formatINRFull(msp)}</p>
              <div className="mt-1.5">
                <Badge variant="outline" className={`text-[9px] uppercase tracking-wider font-bold border ${aboveMsp ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-800" : "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-800"}`}>
                  {aboveMsp ? "Above MSP" : "Below MSP"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card className={`backdrop-blur-xl shadow-sm border ${aboveMsp ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 border-emerald-400 text-white' : 'bg-gradient-to-br from-amber-500 to-amber-600 border-amber-400 text-white'}`}>
            <CardContent className="p-4 md:p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-white/80 uppercase tracking-wider">AI Action</p>
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <BarChart3 className="h-3.5 w-3.5 text-white" />
                </div>
              </div>
              <p className="text-2xl md:text-3xl font-bold">{aboveMsp ? "Sell Now" : "Hold"}</p>
              <p className="text-[10px] text-white/80 mt-1 font-medium">{aboveMsp ? "Market conditions optimal" : "Wait for price recovery"}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Price Chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm overflow-hidden">
          <CardHeader className="p-4 md:p-6 border-b border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/20">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base md:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="capitalize">{selectedCrop}</span> Price Trend
              </CardTitle>
              <div className="flex items-center gap-3 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cropColors[selectedCrop] }} />
                  <span className="text-slate-600 dark:text-slate-400">Market Price</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-0.5 bg-blue-500" />
                  <span className="text-slate-600 dark:text-slate-400">MSP</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="h-64 md:h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={marketPrices} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id={`color${selectedCrop}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={cropColors[selectedCrop]} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={cropColors[selectedCrop]} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-slate-200 dark:text-slate-800" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                    dy={10}
                  />
                  <YAxis 
                    domain={["dataMin - 100", "dataMax + 100"]} 
                    axisLine={false} 
                    tickLine={false} 
                    tickFormatter={(v) => `₹${v}`} 
                    tick={{ fontSize: 11, fill: '#64748b' }} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                      border: '1px solid rgba(51, 65, 85, 0.5)',
                      borderRadius: '12px',
                      color: '#fff',
                      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)'
                    }}
                    itemStyle={{ color: '#fff', fontWeight: 600 }}
                    formatter={(v: number) => [`₹${v.toLocaleString("en-IN")}/qtl`, 'Price']}
                    labelStyle={{ color: '#94a3b8', marginBottom: '4px', fontSize: '12px' }}
                  />
                  <ReferenceLine y={msp} stroke="#3b82f6" strokeDasharray="4 4" strokeWidth={1.5} />
                  <Area 
                    type="monotone" 
                    dataKey={selectedCrop} 
                    stroke={cropColors[selectedCrop]} 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill={`url(#color${selectedCrop})`} 
                    activeDot={{ r: 6, strokeWidth: 0, fill: cropColors[selectedCrop] }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sell vs Store Analysis */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Info className="w-4 h-4 text-slate-400" />
          AI Strategy Analysis
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className={`relative overflow-hidden border-2 transition-all ${aboveMsp ? 'border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.15)] bg-emerald-50/50 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50'}`}>
            {aboveMsp && (
              <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                Recommended
              </div>
            )}
            <CardContent className="p-5 flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${aboveMsp ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                <ShoppingCart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Sell Immediately</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {aboveMsp 
                    ? "Current market price is above MSP. Selling now maximizes immediate returns with low risk." 
                    : "Prices are currently below MSP. Only sell if you have urgent liquidity needs."}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-[10px] font-medium text-slate-500 uppercase">Est. Revenue:</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{formatINRFull(currentPrice * 20)} <span className="text-[10px] font-normal text-slate-500">/ acre</span></span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={`relative overflow-hidden border-2 transition-all ${!aboveMsp ? 'border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] bg-amber-50/50 dark:bg-amber-900/10' : 'border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50'}`}>
            {!aboveMsp && (
              <div className="absolute top-0 right-0 bg-amber-500 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg">
                Recommended
              </div>
            )}
            <CardContent className="p-5 flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${!aboveMsp ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                <Warehouse className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Store & Wait</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  AI predicts a 5-8% price increase in the next 2 months. Storage costs average ₹150/qtl/month.
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <span className="text-[10px] font-medium text-slate-500 uppercase">Proj. Revenue:</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{formatINRFull(Math.round(currentPrice * 1.07 * 20))} <span className="text-[10px] font-normal text-slate-500">/ acre</span></span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
