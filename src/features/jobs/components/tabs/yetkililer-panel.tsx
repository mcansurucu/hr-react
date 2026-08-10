import { UserPlus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { JobDetail } from "../../types";

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase("tr");
}

/**
 * Yetkililer tab (wiki 6.1.3): users granted post-level view access. This is a
 * visibility list only — operational rights come from the user's role.
 */
export async function YetkililerPanel({ job }: { job: JobDetail }) {
  const t = await getTranslations("jobs");
  return (
    <Card className="theme-1:ring-primary/10">
      <CardHeader className="border-border/60 flex-row items-center justify-between border-b">
        <div>
          <CardTitle>{t("authorized.title")}</CardTitle>
          <p className="text-muted-foreground text-xs">
            {t("authorized.hint")}
          </p>
        </div>
        <Button variant="outline" size="sm">
          <UserPlus className="size-3.5" aria-hidden="true" />
          {t("authorized.add")}
        </Button>
      </CardHeader>
      <CardContent className="pt-2">
        <ul className="divide-border divide-y">
          {job.authorizedUsers.map((user) => (
            <li key={user.id} className="flex items-center gap-2.5 py-3">
              <span
                className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-medium"
                aria-hidden="true"
              >
                {initials(user.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="text-muted-foreground truncate text-xs">
                  {user.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
