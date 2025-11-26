import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";

export function TextDemo() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* Types */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.text.types")}</Text>
        <div className="space-y-2">
          <Text type="heading" as="h1">
            Heading - {t("demos.text.quick_brown_fox")}
          </Text>
          <Text type="title" as="h2">
            Title - {t("demos.text.quick_brown_fox")}
          </Text>
          <Text type="subtitle" as="h3">
            Subtitle - {t("demos.text.quick_brown_fox")}
          </Text>
          <Text type="lead">Lead - {t("demos.text.quick_brown_fox")}</Text>
          <Text type="body">Body - {t("demos.text.quick_brown_fox")}</Text>
          <Text type="caption">
            Caption - {t("demos.text.quick_brown_fox")}
          </Text>
        </div>
      </div>

      {/* Weights */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.text.weights")}</Text>
        <div className="space-y-2">
          <Text weight="light">Light weight text</Text>
          <Text weight="normal">Normal weight text</Text>
          <Text weight="medium">Medium weight text</Text>
          <Text weight="semibold">Semibold weight text</Text>
          <Text weight="bold">Bold weight text</Text>
        </div>
      </div>

      {/* Italic */}
      <div className="space-y-3">
        <Text type="body" weight="medium" as="h4" className="text-muted-foreground">{t("demos.text.styles")}</Text>
        <div className="space-y-2">
          <Text>Regular text</Text>
          <Text italic>Italic text</Text>
          <Text weight="bold" italic>
            Bold italic text
          </Text>
        </div>
      </div>
    </div>
  );
}
