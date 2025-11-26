import {
  useResetPasswordForm,
  ResetPasswordFormFields,
} from "./hooks/useResetPasswordForm";
import InputForm from "@/components/forms/InputForm";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Link } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

const RequestPasswordResetPage = () => {
  const { onSubmit, control, isLoading, resetStatus } = useResetPasswordForm();
  const { t } = useTranslation();

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="w-full max-w-md space-y-6 border border-border rounded-lg p-8 bg-card shadow-sm">
        <div className="space-y-2 text-center">
          <Text type="title" weight="bold" as="h1">
            {t("auth.request_reset.title")}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {t("auth.request_reset.subtitle")}
          </Text>
        </div>

        {resetStatus.type === "success" ? (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-md">
              <Text type="body" className="text-green-800">
                {resetStatus.message}
              </Text>
            </div>
            <Button asChild className="w-full">
              <Link to={PATHS.LOGIN}>{t("auth.request_reset.back_to_login")}</Link>
            </Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            {resetStatus.type === "error" && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-md">
                <Text type="body" className="text-red-800">
                  {resetStatus.message}
                </Text>
              </div>
            )}

            <InputForm
              name={ResetPasswordFormFields.EMAIL}
              control={control}
              label={t("auth.request_reset.email_label")}
              type="email"
              placeholder={t("auth.request_reset.email_placeholder")}
              autoComplete="email"
            />

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? t("auth.request_reset.sending") : t("auth.request_reset.send_button")}
            </Button>

            <Text type="body" className="text-center text-muted-foreground">
              {t("auth.request_reset.remember_password")}{" "}
              <Link to={PATHS.LOGIN} className="text-primary hover:underline">
                {t("auth.request_reset.sign_in_link")}
              </Link>
            </Text>
          </form>
        )}
      </div>
    </div>
  );
};

export default RequestPasswordResetPage;
