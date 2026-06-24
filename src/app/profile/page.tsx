import { AppShell } from "@/components/app-shell";
import { MedicalCard, ProfileCard, SettingsCard } from "@/components/profile-cards";

export default function ProfilePage() {
  return (
    <AppShell title="Profile">
      <div className="grid gap-6 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-6">
          <ProfileCard />
          <MedicalCard />
        </div>
        <SettingsCard />
      </div>
    </AppShell>
  );
}
