import { useFarmer } from "@/contexts/FarmerContext";
import { useProfile } from "@/hooks/useProfile";
import { useAuth } from "@/contexts/AuthContext";
import { QRCodeSVG } from "qrcode.react";
import { MapPin, Phone, Fingerprint, User, ShieldCheck, CheckCircle2 } from "lucide-react";
import agriLogo from "@/assets/agritrust-logo.png";

export default function FarmerQR() {
  const { user } = useAuth();
  const { farmer, aadhaarVerified } = useFarmer();
  const { profile } = useProfile();

  const displayName = profile?.full_name || farmer.name;
  const district = profile?.district || farmer.district;
  const state = profile?.state || farmer.state;
  const phone = profile?.phone || "N/A";
  const avatarUrl = profile?.avatar_url;

  const aadhaarMasked = user?.email?.replace("@agritrust.demo", "") || "";
  const maskedDisplay = aadhaarMasked.length === 12
    ? `${aadhaarMasked.slice(0, 4)} xxxx ${aadhaarMasked.slice(8)}`
    : "xxxx xxxx xxxx";

  const idNumber = aadhaarMasked.length === 12
    ? `${aadhaarMasked.slice(0, 4)} ${aadhaarMasked.slice(4, 8)} ${aadhaarMasked.slice(8)}`
    : "XXXX XXXX XXXX";

  const qrData = JSON.stringify({
    name: displayName,
    district,
    state,
    id: aadhaarMasked,
    verified: aadhaarVerified,
    timestamp: new Date().toISOString(),
  });

  return (
    <div className="flex flex-col items-center gap-6 py-6 px-4 min-h-[calc(100vh-5rem)] bg-slate-50/50 dark:bg-slate-900/50">
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Digital Farmer ID</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Official Government Verified Identity</p>
      </div>

      {/* Card Container */}
      <div className="w-full max-w-[380px] mx-auto rounded-2xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-slate-200/60 dark:border-slate-700/60 relative bg-white dark:bg-slate-800"
        style={{
          backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAiPjwvcmVjdD4KPHBhdGggZD0iTTAgMEw0IDRaTTAgNEw0IDBaIiBzdHJva2U9IiNlMmU4ZjAiIHN0cm9rZS13aWR0aD0iMC41IiBzdHJva2Utb3BhY2l0eT0iMC41Ij48L3BhdGg+Cjwvc3ZnPg==')",
        }}
      >
        {/* Top Header Ribbon */}
        <div className="h-14 w-full bg-gradient-to-r from-emerald-700 to-emerald-600 flex items-center justify-between px-4 relative overflow-hidden">
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
          
          <div className="flex items-center gap-2 relative z-10">
            <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm border border-white/20">
              <img src={agriLogo} alt="Logo" className="h-5 w-5 object-contain brightness-0 invert" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest leading-none">Government of India</span>
              <span className="text-[8px] text-emerald-200/80 uppercase tracking-wider mt-0.5">Ministry of Agriculture</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 relative z-10">
            <div className="w-6 h-4 rounded-sm overflow-hidden flex flex-col shadow-sm border border-white/10">
              <div className="flex-1 bg-[#FF9933]" />
              <div className="flex-1 bg-white" />
              <div className="flex-1 bg-[#138808]" />
            </div>
          </div>
        </div>

        {/* Hologram/Security Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-200 opacity-80" />

        {/* Main Content Area */}
        <div className="p-5 space-y-5 relative">
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
            <ShieldCheck className="w-48 h-48" />
          </div>

          {/* Profile Section */}
          <div className="flex gap-4 relative z-10">
            {/* Photo Column */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-28 rounded-xl border-2 border-emerald-100 dark:border-emerald-900/50 overflow-hidden bg-slate-50 dark:bg-slate-900 shadow-inner relative">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="Farmer" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-300">
                    <User className="h-12 w-12" />
                  </div>
                )}
                {/* Security overlay on photo */}
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-transparent pointer-events-none mix-blend-overlay" />
              </div>
              
              {aadhaarVerified && (
                <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  <CheckCircle2 className="w-3 h-3" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">Verified</span>
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="flex-1 flex flex-col justify-center space-y-3">
              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Name</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white leading-none">{displayName}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">State</p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{state || "N/A"}</p>
                </div>
                <div>
                  <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">District</p>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">{district || "N/A"}</p>
                </div>
              </div>

              <div>
                <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Contact</p>
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300 font-mono">{phone}</p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-700 to-transparent" />

          {/* Bottom Section: ID & QR */}
          <div className="flex items-center justify-between relative z-10">
            <div className="space-y-3 flex-1">
              {/* Smart Chip Graphic */}
              <div className="w-10 h-8 rounded-md bg-gradient-to-br from-yellow-100 to-yellow-300 border border-yellow-400/50 shadow-sm relative overflow-hidden">
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #000 2px, #000 3px)" }} />
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 2px, #000 2px, #000 3px)" }} />
              </div>

              <div>
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Farmer ID Number</p>
                <p className="text-base font-bold font-mono text-slate-900 dark:text-white tracking-[0.15em]">{idNumber}</p>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center gap-1.5 shrink-0">
              <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
                <QRCodeSVG value={qrData} size={72} level="H" />
              </div>
              <span className="text-[8px] font-medium text-slate-400 uppercase tracking-widest">Scan to Verify</span>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="h-8 w-full bg-slate-50 dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center">
          <p className="text-[9px] text-slate-400 font-medium tracking-wide">AgriTrust Chain • Secure Identity Platform</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 w-full max-w-[380px]">
        <button className="flex-1 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors">
          Download PDF
        </button>
        <button className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-sm transition-colors">
          Share ID
        </button>
      </div>
    </div>
  );
}
