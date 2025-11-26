import { BadgeCheckIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useTranslation } from "react-i18next";

export function BadgeDemo() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex w-full flex-wrap gap-2">
        <Badge>{t("design_system.components.badge.title")}</Badge>
        <Badge variant="secondary">{t("common.secondary")}</Badge>
        <Badge variant="destructive">{t("common.destructive")}</Badge>
        <Badge variant="outline">{t("common.outline")}</Badge>
      </div>
      <div className="flex w-full flex-wrap gap-2">
        <Badge
          variant="secondary"
          className="bg-blue-500 text-white dark:bg-blue-600"
        >
          <BadgeCheckIcon className={"w-3 h-3 mr-1"} />
          {t("common.verified")}
        </Badge>
        <Badge className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums">
          8
        </Badge>
        <Badge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="destructive"
        >
          99
        </Badge>
        <Badge
          className="h-5 min-w-5 rounded-full px-1 font-mono tabular-nums"
          variant="outline"
        >
          20+
        </Badge>
      </div>
    </div>
  );
}
