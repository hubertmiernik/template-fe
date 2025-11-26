import { useLoginForm, LoginFormFields } from "../hooks/useLoginForm";
import InputForm from "@/components/forms/InputForm";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Link } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import { useTranslation } from "react-i18next";

const LoginForm = () => {
  const { onSubmit, control, isLoading } = useLoginForm();
  const { t } = useTranslation();

  return (
    <div className="w-full max-w-md space-y-6 border border-border rounded-lg p-8 bg-card shadow-sm">
      <div className="space-y-2 text-center">
        <Text type="title" weight="bold" as="h1">
          {t("auth.login.title")}
        </Text>
        <Text type="body" className="text-muted-foreground">
          {t("auth.login.subtitle")}
        </Text>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <InputForm
          name={LoginFormFields.EMAIL}
          control={control}
          label={t("auth.login.email_label")}
          type="email"
          placeholder={t("auth.login.email_placeholder")}
          autoComplete="email"
        />

        <InputForm
          name={LoginFormFields.PASSWORD}
          control={control}
          label={t("auth.login.password_label")}
          type="password"
          placeholder={t("auth.login.password_placeholder")}
          autoComplete="current-password"
        />

        <div className="flex justify-end">
          <Link
            to={PATHS.REQUEST_PASSWORD_RESET}
            className="text-sm text-primary hover:underline"
          >
            {t("auth.login.forgot_password")}
          </Link>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? t("auth.login.signing_in") : t("auth.login.sign_in_button")}
        </Button>

        <Text type="body" className="text-center text-muted-foreground">
          {t("auth.login.no_account")}{" "}
          <Link to={PATHS.REGISTER} className="text-primary hover:underline">
            {t("auth.login.sign_up_link")}
          </Link>
        </Text>
      </form>
    </div>
  );
};

export default LoginForm;
