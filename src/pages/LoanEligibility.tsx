import { useFarmer } from "@/contexts/FarmerContext";
import { loanProducts } from "@/data/demo-data";
import { formatINR, formatINRFull } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Landmark, Shield, CheckCircle, Calendar, AlertTriangle, ArrowRight, Activity, Percent, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

const emiCalendar = [
  { month: "Apr", amount: 8500, type: "EMI", harvest: false },
  { month: "May", amount: 8500, type: "EMI", harvest: false },
  { month: "Jun", amount: 8500, type: "EMI", harvest: true },
  { month: "Jul", amount: 0, type: "Grace", harvest: true },
  { month: "Aug", amount: 0, type: "Grace", harvest: false },
  { month: "Sep", amount: 8500, type: "EMI", harvest: false },
  { month: "Oct", amount: 8500, type: "EMI", harvest: false },
  { month: "Nov", amount: 15000, type: "Harvest", harvest: true },
  { month: "Dec", amount: 15000, type: "Harvest", harvest: true },
];

export default function LoanEligibility() {
  const { farmer, aadhaarVerified } = useFarmer();

  const landScore = Math.min(farmer.totalLand * 8, 30);
  const aadhaarScore = aadhaarVerified ? 25 : 0;
  const cropScore = farmer.crops.length * 10;
  const historyScore = 20;
  const creditScore = Math.min(landScore + aadhaarScore + cropScore + historyScore, 100);

  // Determine eligibility status
  let eligibilityStatus = "Excellent";
  let statusColor = "text-emerald-500";
  let statusBg = "bg-emerald-500/10 border-emerald-500/20";
  let riskLevel = "Low Risk";
  let suggestedAmount = 500000;

  if (creditScore < 50) {
    eligibilityStatus = "Needs Improvement";
    statusColor = "text-rose-500";
    statusBg = "bg-rose-500/10 border-rose-500/20";
    riskLevel = "High Risk";
    suggestedAmount = 50000;
  } else if (creditScore < 75) {
    eligibilityStatus = "Good";
    statusColor = "text-amber-500";
    statusBg = "bg-amber-500/10 border-amber-500/20";
    riskLevel = "Moderate Risk";
    suggestedAmount = 200000;
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-3">
            <Landmark className="w-4 h-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">Smart Finance</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Loan Eligibility
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            AI-driven credit assessment and personalized loan recommendations.
          </p>
        </div>
      </div>

      {/* Main Status Dashboard */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Score Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="md:col-span-1">
          <Card className="h-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
            <CardContent className="p-6 flex flex-col items-center justify-center h-full text-center relative z-10">
              <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-6">Agri Credit Score</h3>
              
              <div className="relative h-32 w-32 mb-4">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90 drop-shadow-md">
                  <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" className="stroke-slate-100 dark:stroke-slate-800" />
                  <circle 
                    cx="50" cy="50" r="40" fill="none" strokeWidth="8" 
                    className={`stroke-current ${statusColor}`}
                    strokeDasharray={`${creditScore * 2.51} 251`} strokeLinecap="round" 
                    style={{ transition: "stroke-dasharray 1s ease-out" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white tracking-tighter">{creditScore}</span>
                  <span className="text-[10px] text-slate-500 font-medium uppercase">Out of 100</span>
                </div>
              </div>

              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${statusBg}`}>
                <ShieldCheck className={`w-3.5 h-3.5 ${statusColor}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${statusColor}`}>{eligibilityStatus}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Breakdown & Recommendations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="md:col-span-2 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700 text-white shadow-lg">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2 opacity-80">
                  <Activity className="w-4 h-4" />
                  <p className="text-xs font-medium uppercase tracking-wider">Suggested Amount</p>
                </div>
                <p className="text-2xl md:text-3xl font-bold text-emerald-400">{formatINRFull(suggestedAmount)}</p>
                <p className="text-xs text-slate-400 mt-1">Based on {farmer.totalLand} acres & crop history</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                  <AlertTriangle className="w-4 h-4" />
                  <p className="text-xs font-medium uppercase tracking-wider">Risk Assessment</p>
                </div>
                <p className={`text-xl md:text-2xl font-bold ${statusColor}`}>{riskLevel}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">AI confidence score: 94%</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm flex-1">
            <CardContent className="p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <Percent className="w-4 h-4 text-blue-500" /> Score Breakdown
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Land Assets ({farmer.totalLand} acres)</span>
                    <span className="font-bold text-slate-900 dark:text-white">{landScore}/30</span>
                  </div>
                  <Progress value={landScore / 30 * 100} className="h-2 bg-slate-100 dark:bg-slate-800" indicatorClassName="bg-blue-500" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">Identity Verification (Aadhaar)</span>
                    <span className="font-bold text-slate-900 dark:text-white">{aadhaarScore}/25</span>
                  </div>
                  <Progress value={aadhaarScore / 25 * 100} className="h-2 bg-slate-100 dark:bg-slate-800" indicatorClassName="bg-emerald-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">Crop Diversity</span>
                      <span className="font-bold text-slate-900 dark:text-white">{cropScore}/25</span>
                    </div>
                    <Progress value={cropScore / 25 * 100} className="h-2 bg-slate-100 dark:bg-slate-800" indicatorClassName="bg-amber-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-slate-600 dark:text-slate-400 font-medium">Repayment History</span>
                      <span className="font-bold text-slate-900 dark:text-white">{historyScore}/20</span>
                    </div>
                    <Progress value={historyScore / 20 * 100} className="h-2 bg-slate-100 dark:bg-slate-800" indicatorClassName="bg-indigo-500" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recommended Loan Products */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-slate-400" />
          Pre-Approved Offers
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {loanProducts.map((loan, idx) => (
            <Card key={loan.id} className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group overflow-hidden relative">
              {idx === 0 && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-lg z-10">
                  Best Match
                </div>
              )}
              <CardContent className="p-0">
                <div className="p-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{loan.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{loan.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Interest Rate</p>
                      <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">{loan.interestRate}% <span className="text-xs text-slate-400 font-normal">p.a.</span></p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Max Amount</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{formatINR(loan.maxAmount)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Tenure</p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">{loan.tenure}</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-4 bg-slate-50/50 dark:bg-slate-900/20 flex items-center justify-between">
                  <ul className="flex flex-col gap-1.5 flex-1">
                    {loan.features.slice(0, 2).map((f, i) => (
                      <li key={i} className="text-xs flex items-center gap-2 text-slate-600 dark:text-slate-400">
                        <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="shrink-0 w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* EMI Calendar */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl border-slate-200/60 dark:border-slate-800/60 shadow-sm">
          <CardHeader className="p-4 md:p-6 border-b border-slate-100 dark:border-slate-800/50">
            <CardTitle className="text-base md:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" /> Harvest-Aligned Repayment
            </CardTitle>
            <p className="text-xs text-slate-500 mt-1">Smart EMI schedule that adapts to your crop cycles.</p>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            <div className="grid grid-cols-3 md:grid-cols-9 gap-2 md:gap-3">
              {emiCalendar.map((emi) => (
                <div key={emi.month} className={`p-3 rounded-xl text-center border transition-all ${emi.harvest ? "bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800/50 shadow-sm" : "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800"}`}>
                  <p className="font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider mb-1">{emi.month}</p>
                  <p className={`text-sm md:text-base font-bold ${emi.amount === 0 ? "text-slate-400" : emi.harvest ? "text-emerald-600 dark:text-emerald-400" : "text-slate-900 dark:text-white"}`}>
                    {emi.amount === 0 ? "—" : `₹${(emi.amount / 1000).toFixed(1)}k`}
                  </p>
                  <p className={`text-[9px] font-medium uppercase tracking-wider mt-1 ${emi.harvest ? "text-emerald-600 dark:text-emerald-400" : "text-slate-500"}`}>{emi.type}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
