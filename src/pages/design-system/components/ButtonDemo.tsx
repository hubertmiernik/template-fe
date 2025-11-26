import { Mail, Download, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";

export function ButtonDemo() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Variants */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.button.variants")}</Text>
        <div className="flex flex-wrap gap-2">
          <Button variant="default">{t("common.default")}</Button>
          <Button variant="secondary">{t("common.secondary")}</Button>
          <Button variant="destructive">{t("common.destructive")}</Button>
          <Button variant="outline">{t("common.outline")}</Button>
          <Button variant="ghost">{t("common.ghost")}</Button>
          <Button variant="link">{t("common.link")}</Button>
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.button.sizes")}</Text>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm">{t("common.small")}</Button>
          <Button size="default">{t("common.default")}</Button>
          <Button size="lg">{t("common.large")}</Button>
        </div>
      </div>

      {/* With Icons */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.button.with_icons")}</Text>
        <div className="flex flex-wrap gap-2">
          <Button>
            <Mail />
            {t("demos.button.login_with_email")}
          </Button>
          <Button variant="outline">
            <Download />
            {t("common.download")}
          </Button>
          <Button variant="secondary">
            {t("common.continue")}
            <ChevronRight />
          </Button>
        </div>
      </div>

      {/* Icon Buttons */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.button.icon_only")}</Text>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="icon-sm" variant="outline">
            <Mail />
          </Button>
          <Button size="icon">
            <Mail />
          </Button>
          <Button size="icon-lg">
            <Mail />
          </Button>
        </div>
      </div>

      {/* States */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.button.states")}</Text>
        <div className="flex flex-wrap gap-2">
          <Button>{t("common.active")}</Button>
          <Button disabled>{t("common.disabled")}</Button>
        </div>
      </div>
    </div>
  );
}
