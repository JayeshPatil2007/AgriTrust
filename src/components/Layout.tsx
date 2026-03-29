import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { BottomNav } from "@/components/BottomNav";
import { useIsMobile } from "@/hooks/use-mobile";
import agriLogo from "@/assets/agritrust-logo.png";
import { ShieldCheck } from "lucide-react";

export function Layout() {
  const isMobile = useIsMobile();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-slate-50 dark:bg-slate-900">
        {!isMobile && <AppSidebar />}
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 bg-white dark:bg-slate-950 sticky top-0 z-20 shadow-sm">
            <div className="flex items-center gap-3">
              {!isMobile && <SidebarTrigger />}
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-md bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center border border-emerald-100 dark:border-emerald-800">
                  <img src={agriLogo} alt="AgriTrust" className="h-5 w-5 object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm md:text-base font-bold text-slate-900 dark:text-white leading-tight">AgriTrust Chain</span>
                  <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-wider">Govt. of India Initiative</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-800/50">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-300 hidden sm:inline-block">Verified Platform</span>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-6 overflow-auto pb-24 md:pb-6">
            <Outlet />
          </main>
        </div>
        {isMobile && <BottomNav />}
      </div>
    </SidebarProvider>
  );
}
