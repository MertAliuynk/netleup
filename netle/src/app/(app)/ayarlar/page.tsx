import type { Metadata } from "next";

import { SettingsView } from "./view";

export const metadata: Metadata = { title: "Ayarlar" };

export default function SettingsPage() {
  return <SettingsView />;
}
