import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";

export function LabelDemo() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      {/* With Input */}
      <div className="space-y-2">
        <Label htmlFor="email-input">{t("demos.label.email_address")}</Label>
        <Input id="email-input" type="email" placeholder="you@example.com" />
      </div>

      {/* With Checkbox */}
      <div className="flex items-center space-x-2">
        <Checkbox id="terms-label" />
        <Label htmlFor="terms-label">{t("demos.label.accept_terms")}</Label>
      </div>

      {/* Required field */}
      <div className="space-y-2">
        <Label htmlFor="required-input">
          {t("common.username")} <Text as="span" className="text-destructive">*</Text>
        </Label>
        <Input id="required-input" type="text" placeholder={t("demos.label.enter_username")} />
      </div>
    </div>
  );
}
