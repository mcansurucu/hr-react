import { redirect } from "next/navigation";
import { FIRST_SETTINGS_HREF } from "@/features/settings";

export default function SettingsPage() {
  redirect(FIRST_SETTINGS_HREF);
}
