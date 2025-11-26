import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";

export function InputDemo() {
  const { t } = useTranslation();

  return (
    <div className="space-y-4 max-w-md">
      {/* Default */}
      <div className="space-y-2">
        <Label htmlFor="default">{t("common.default")}</Label>
        <Input id="default" type="text" placeholder="Enter text..." />
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor="email">{t("common.email")}</Label>
        <Input id="email" type="email" placeholder="email@example.com" />
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label htmlFor="password">{t("common.password")}</Label>
        <Input id="password" type="password" placeholder="Enter password" />
      </div>

      {/* Disabled */}
      <div className="space-y-2">
        <Label htmlFor="disabled">{t("common.disabled")}</Label>
        <Input id="disabled" type="text" placeholder="Disabled input" disabled />
      </div>

      {/* With Icon (using wrapper) */}
      <div className="space-y-2">
        <Label htmlFor="search">{t("demos.input.with_icon")}</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="search"
            type="text"
            placeholder={t("common.search")}
            className="pl-9"
          />
        </div>
      </div>

      {/* File */}
      <div className="space-y-2">
        <Label htmlFor="file">{t("demos.input.file")}</Label>
        <Input id="file" type="file" />
      </div>
    </div>
  );
}
