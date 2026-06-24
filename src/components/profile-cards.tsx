import { Bell, HeartPulse, Shield, UserRound } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

export function ProfileCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-white">VR</div>
        <div>
          <p className="text-xl font-bold">Vishal Rai</p>
          <p className="text-sm text-muted-foreground">vishal@example.com</p>
          <p className="mt-2 text-sm font-medium text-secondary">Premium care plan</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function MedicalCard() {
  const rows = [
    ["Blood Group", "O+"],
    ["Height", "178 cm"],
    ["Weight", "72 kg"],
    ["Allergies", "Penicillin"]
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><HeartPulse className="h-5 w-5 text-danger" /> Medical Information</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-muted p-4">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="font-semibold">{value}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function SettingsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Settings</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {[
          { icon: Shield, title: "Account Settings", value: "Password, sessions, privacy" },
          { icon: Bell, title: "Notification Preferences", value: "Email and assessment reminders" },
          { icon: UserRound, title: "Emergency Contact", value: "Aarav Rai · +91 90000 00000" }
        ].map((item) => (
          <div key={item.title} className="flex items-center justify-between rounded-2xl border p-4">
            <div className="flex items-center gap-3">
              <item.icon className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-2xl border p-4">
          <div>
            <p className="font-semibold">Dark Mode</p>
            <p className="text-sm text-muted-foreground">Switch between light and dark UI.</p>
          </div>
          <ThemeToggle />
        </div>
      </CardContent>
    </Card>
  );
}
