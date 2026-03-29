import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, LogOut, User, Phone, MapPin, Bell, Moon, Globe, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import agriLogo from "@/assets/agritrust-logo.png";

interface ProfileData {
  full_name?: string;
  phone?: string;
}

export default function Settings() {
  const { user, signOut } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);

  useEffect(() => {
    if (user) {
      supabase.from("profiles").select("*").eq("id", user.id).single().then(({ data }) => {
        if (data) setProfile(data);
      });
    }
  }, [user]);

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully");
  };

  const settingsItems = [
    { icon: Bell, label: "Notifications", value: "Enabled", action: true },
    { icon: Globe, label: "Language", value: "English", action: false },
    { icon: Moon, label: "Dark Mode", value: "", action: true },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
          <SettingsIcon className="h-5 w-5 text-primary" />
          Settings
        </h1>
      </div>

      {/* Profile Summary */}
      <Card>
        <CardContent className="p-3 flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <User className="h-6 w-6 text-primary" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">{profile?.full_name || "Farmer"}</p>
            <p className="text-xs text-muted-foreground">{profile?.phone || user?.email}</p>
          </div>
          <Badge variant="outline" className="text-[10px]">Active</Badge>
        </CardContent>
      </Card>

      {/* Settings List */}
      <div className="space-y-1.5">
        {settingsItems.map((item) => (
          <Card key={item.label}>
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{item.label}</span>
              </div>
              {item.action ? (
                <Switch />
              ) : (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  {item.value}
                  <ChevronRight className="h-3 w-3" />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* App Info */}
      <Card>
        <CardContent className="p-3 flex items-center gap-3">
          <img src={agriLogo} alt="AgriTrust" className="h-8 w-8" />
          <div>
            <p className="text-xs font-semibold text-foreground">AgriTrust Chain</p>
            <p className="text-[10px] text-muted-foreground">Version 1.0.0 • Smart Farming Finance</p>
          </div>
        </CardContent>
      </Card>

      {/* Logout */}
      <Button variant="destructive" className="w-full h-11" onClick={handleLogout}>
        <LogOut className="h-4 w-4 mr-2" />
        Log Out
      </Button>
    </div>
  );
}
