import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Wheat, Edit2, Save, Phone } from "lucide-react";
import { toast } from "sonner";

interface ProfileData {
  full_name?: string;
  avatar_url?: string;
  phone?: string;
  state?: string;
  district?: string;
  taluk?: string;
  total_land?: number;
  crops?: string[];
}

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ full_name: "", state: "", district: "", taluk: "" });

  useEffect(() => {
    if (user) {
      supabase.from("profiles").select("*").eq("id", user.id).single().then(({ data }) => {
        if (data) {
          setProfile(data);
          setForm({
            full_name: data.full_name || "",
            state: data.state || "",
            district: data.district || "",
            taluk: data.taluk || "",
          });
        }
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    const { error } = await supabase.from("profiles").update(form).eq("id", user.id);
    if (error) {
      toast.error("Failed to update profile");
    } else {
      setProfile({ ...profile, ...form });
      setEditing(false);
      toast.success("Profile updated!");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-foreground flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          My Profile
        </h1>
        <Button
          variant={editing ? "default" : "outline"}
          size="sm"
          className="h-8 text-xs"
          onClick={() => editing ? handleSave() : setEditing(true)}
        >
          {editing ? <><Save className="h-3 w-3 mr-1" /> Save</> : <><Edit2 className="h-3 w-3 mr-1" /> Edit</>}
        </Button>
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center py-4">
        <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-3 overflow-hidden">
          {profile?.avatar_url ? (
            <img src={profile.avatar_url} alt="Avatar" className="h-full w-full object-cover" />
          ) : (
            <User className="h-10 w-10 text-primary" />
          )}
        </div>
        <h2 className="text-base font-semibold text-foreground">{profile?.full_name || "Farmer"}</h2>
        <p className="text-xs text-muted-foreground">{profile?.phone || user?.email}</p>
        <Badge variant="outline" className="mt-1 text-[10px]">Farmer Profile</Badge>
      </div>

      {/* Profile Details */}
      <Card>
        <CardContent className="p-3 space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] text-muted-foreground font-medium uppercase">Full Name</label>
            {editing ? (
              <Input value={form.full_name} onChange={(e) => setForm(f => ({ ...f, full_name: e.target.value }))} className="h-9 text-sm" />
            ) : (
              <p className="text-sm font-medium text-foreground">{profile?.full_name || "—"}</p>
            )}
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-muted-foreground font-medium uppercase">Phone</label>
            <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
              <Phone className="h-3 w-3 text-muted-foreground" />
              {profile?.phone || "—"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[10px] text-muted-foreground font-medium uppercase">State</label>
              {editing ? (
                <Input value={form.state} onChange={(e) => setForm(f => ({ ...f, state: e.target.value }))} className="h-9 text-sm" placeholder="e.g. Punjab" />
              ) : (
                <p className="text-sm font-medium text-foreground">{profile?.state || "—"}</p>
              )}
            </div>
            <div className="space-y-1">
              <label className="text-[10px] text-muted-foreground font-medium uppercase">District</label>
              {editing ? (
                <Input value={form.district} onChange={(e) => setForm(f => ({ ...f, district: e.target.value }))} className="h-9 text-sm" placeholder="e.g. Ludhiana" />
              ) : (
                <p className="text-sm font-medium text-foreground">{profile?.district || "—"}</p>
              )}
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-muted-foreground font-medium uppercase">Taluk</label>
            {editing ? (
              <Input value={form.taluk} onChange={(e) => setForm(f => ({ ...f, taluk: e.target.value }))} className="h-9 text-sm" placeholder="e.g. Ludhiana" />
            ) : (
              <p className="text-sm font-medium text-foreground">{profile?.taluk || "—"}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <Card><CardContent className="p-2.5 text-center">
          <p className="text-lg font-bold text-foreground">{profile?.total_land || 0}</p>
          <p className="text-[10px] text-muted-foreground">Acres</p>
        </CardContent></Card>
        <Card><CardContent className="p-2.5 text-center">
          <p className="text-lg font-bold text-foreground">{(profile?.crops || []).length}</p>
          <p className="text-[10px] text-muted-foreground">Crops</p>
        </CardContent></Card>
        <Card><CardContent className="p-2.5 text-center">
          <p className="text-lg font-bold text-primary">Active</p>
          <p className="text-[10px] text-muted-foreground">Status</p>
        </CardContent></Card>
      </div>
    </div>
  );
}
