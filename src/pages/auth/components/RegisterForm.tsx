import { useRegisterForm, RegisterFormFields } from "../hooks/useRegisterForm";
import InputForm from "@/components/forms/InputForm";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Link } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import { useTranslation } from "react-i18next";

const RegisterForm = () => {
  const { onSubmit, control, isLoading, showVerificationNotice } =
    useRegisterForm();
  const { t } = useTranslation();

  if (showVerificationNotice) {
    return (
      <div className="w-full max-w-md space-y-6 text-center border border-border rounded-lg p-8 bg-card shadow-sm">
        <div className="space-y-2">
          <Text type="title" weight="bold" as="h1">
            {t("auth.register.verification_title")}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {t("auth.register.verification_message")}
          </Text>
        </div>
        <Button asChild className="w-full">
          <Link to={PATHS.LOGIN}>{t("auth.register.go_to_login")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md space-y-6 border border-border rounded-lg p-8 bg-card shadow-sm">
      <div className="space-y-2 text-center">
        <Text type="title" weight="bold" as="h1">
          {t("auth.register.title")}
        </Text>
        <Text type="body" className="text-muted-foreground">
          {t("auth.register.subtitle")}
        </Text>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <InputForm
          name={RegisterFormFields.EMAIL}
          control={control}
          label={t("auth.register.email_label")}
          type="email"
          placeholder={t("auth.register.email_placeholder")}
          autoComplete="email"
        />

        <InputForm
          name={RegisterFormFields.PASSWORD}
          control={control}
          label={t("auth.register.password_label")}
          type="password"
          placeholder={t("auth.register.password_placeholder")}
          autoComplete="new-password"
          helperText={t("auth.register.password_helper")}
        />

        <InputForm
          name={RegisterFormFields.CONFIRM_PASSWORD}
          control={control}
          label={t("auth.register.confirm_password_label")}
          type="password"
          placeholder={t("auth.register.confirm_password_placeholder")}
          autoComplete="new-password"
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? t("auth.register.creating_account") : t("auth.register.sign_up_button")}
        </Button>

        <Text type="body" className="text-center text-muted-foreground">
          {t("auth.register.have_account")}{" "}
          <Link to={PATHS.LOGIN} className="text-primary hover:underline">
            {t("auth.register.sign_in_link")}
          </Link>
        </Text>
      </form>
    </div>
  );
};

export default RegisterForm;
