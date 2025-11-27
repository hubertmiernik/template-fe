import {
  usePasswordResetForm,
  PasswordResetFormFields,
} from "./hooks/usePasswordResetForm";
import InputForm from "@/components/forms/InputForm";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Link, useParams } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

const PasswordResetPage = () => {
  const { token } = useParams<{ token: string }>();
  const { t } = useTranslation();
  const { onSubmit, control, isLoading } = usePasswordResetForm(token ?? "");

  if (!token) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <div className="w-full max-w-md space-y-6 text-center border border-border rounded-lg p-8 bg-card shadow-sm">
          <Text type="title" weight="bold" as="h1">
            {t("auth.reset_password.invalid_title")}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {t("auth.reset_password.invalid_message")}
          </Text>
          <Button asChild className="w-full">
            <Link to={PATHS.REQUEST_PASSWORD_RESET}>{t("auth.reset_password.request_new_link")}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="w-full max-w-md space-y-6 border border-border rounded-lg p-8 bg-card shadow-sm">
        <div className="space-y-2 text-center">
          <Text type="title" weight="bold" as="h1">
            {t("auth.reset_password.title")}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {t("auth.reset_password.subtitle")}
          </Text>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <InputForm
            name={PasswordResetFormFields.NEW_PASSWORD}
            control={control}
            label={t("auth.reset_password.new_password_label")}
            type="password"
            placeholder={t("auth.reset_password.new_password_placeholder")}
            autoComplete="new-password"
            helperText={t("auth.reset_password.password_helper")}
          />

          <InputForm
            name={PasswordResetFormFields.CONFIRM_PASSWORD}
            control={control}
            label={t("auth.reset_password.confirm_password_label")}
            type="password"
            placeholder={t("auth.reset_password.confirm_password_placeholder")}
            autoComplete="new-password"
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? t("auth.reset_password.resetting") : t("auth.reset_password.reset_button")}
          </Button>

          <Text type="body" className="text-center text-muted-foreground">
            {t("auth.reset_password.remember_password")}{" "}
            <Link to={PATHS.LOGIN} className="text-primary hover:underline">
              {t("auth.reset_password.sign_in_link")}
            </Link>
          </Text>
        </form>
      </div>
    </div>
  );
};

export default PasswordResetPage;
