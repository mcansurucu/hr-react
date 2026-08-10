"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useLocale, useTranslations } from "next-intl";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { setUserLocale } from "@/i18n/locale-actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// TODO: source the signed-in user from the session/RBAC layer once auth is wired.
const CURRENT_USER = {
  name: "Halil İbrahim Çakıroğlu",
  role: "İK Yöneticisi",
  initials: "HÇ",
  avatarUrl: "/avatar.jpg",
};

const THEME_OPTIONS = ["light", "dark", "theme-1", "theme-2"] as const;

/**
 * Profil Menüsü (wiki 4.1 — Üst Bar). Opens from the header avatar and hosts
 * the current user's account actions: profile photo, password, language, theme,
 * and sign-out. There is no separate internal-user profile page — these actions
 * live here. Remaining actions are presentational until auth/backend is wired.
 *
 * The language switch is live (wiki 17): it persists the choice to the
 * NEXT_LOCALE cookie via a Server Action, then refreshes so Server Components
 * re-render in the new language. Once auth lands, the same action will also
 * write the user's profile preference.
 *
 * Theme is persisted by next-themes (localStorage) and sets a class on `<html>`
 * (`light` / `.dark` / `.theme-1` / `.theme-2`), which swaps the CSS variable tokens in
 * globals.css.
 */
export function UserMenu() {
  const t = useTranslations("userMenu");
  const locale = useLocale();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [isPending, startTransition] = useTransition();

  function onLanguageChange(value: string) {
    startTransition(async () => {
      await setUserLocale(value as Locale);
      router.refresh();
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("accountMenu")}
        className="ring-offset-background focus-visible:ring-ring hover:ring-ring/40 aria-expanded:ring-ring/40 rounded-full transition-shadow outline-none hover:ring-2 hover:ring-offset-2 focus-visible:ring-2 focus-visible:ring-offset-2 aria-expanded:ring-2 aria-expanded:ring-offset-2"
      >
        <Avatar className="size-10">
          <AvatarImage src={CURRENT_USER.avatarUrl} alt={CURRENT_USER.name} />
          <AvatarFallback className="bg-primary/10 text-primary text-sm">
            {CURRENT_USER.initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-60">
        <div className="px-2 py-1.5">
          <p className="truncate text-sm font-medium">{CURRENT_USER.name}</p>
          <p className="text-muted-foreground truncate text-xs">
            {CURRENT_USER.role}
          </p>
        </div>
        <DropdownMenuSeparator />

        <DropdownMenuItem>{t("profilePhoto")}</DropdownMenuItem>
        <DropdownMenuItem>{t("changePassword")}</DropdownMenuItem>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>{t("language")}</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={locale}
              onValueChange={onLanguageChange}
            >
              {locales.map((lang) => (
                <DropdownMenuRadioItem
                  key={lang}
                  value={lang}
                  disabled={isPending}
                >
                  {localeNames[lang]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSub>
          <DropdownMenuSubTrigger>{t("theme")}</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              value={theme ?? "light"}
              onValueChange={setTheme}
            >
              {THEME_OPTIONS.map((option) => (
                <DropdownMenuRadioItem key={option} value={option}>
                  {t(`themeOptions.${option}`)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuSub>

        <DropdownMenuSeparator />

        <DropdownMenuItem variant="destructive">
          {t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
