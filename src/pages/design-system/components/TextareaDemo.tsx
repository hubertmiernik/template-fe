import * as React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";

export function TextareaDemo() {
  const { t } = useTranslation();
  const [value, setValue] = React.useState("");
  const maxLength = 200;

  return (
    <div className="space-y-4 max-w-md">
      {/* Default */}
      <div className="space-y-2">
        <Label htmlFor="message">{t("common.message")}</Label>
        <Textarea
          id="message"
          placeholder={t("demos.placeholders.type_message")}
          rows={4}
        />
      </div>

      {/* With character count */}
      <div className="space-y-2">
        <Label htmlFor="bio">{t("demos.textarea.bio_with_count")}</Label>
        <Textarea
          id="bio"
          placeholder={t("demos.textarea.tell_about_yourself")}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          maxLength={maxLength}
          rows={4}
        />
        <Text type="caption" className="text-muted-foreground text-right">
          {t("demos.textarea.character_count", { current: value.length, max: maxLength })}
        </Text>
      </div>

      {/* Disabled */}
      <div className="space-y-2">
        <Label htmlFor="disabled-textarea">{t("common.disabled")}</Label>
        <Textarea
          id="disabled-textarea"
          placeholder={t("demos.textarea.disabled_placeholder")}
          disabled
          rows={3}
        />
      </div>
    </div>
  );
}
