import { useEffect } from "react";
import { useLazyGetVerifyEmailQuery } from "@/services/authApi/authApi";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { Link, useParams } from "react-router-dom";
import { PATHS } from "@/utils/consts";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

const VerifyEmailPage = () => {
  const { token } = useParams<{ token: string }>();
  const [verifyEmail, { data, isLoading, isError }] =
    useLazyGetVerifyEmailQuery();
  const { t } = useTranslation();

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  if (!token) {
    return (
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="absolute top-4 right-4">
          <LanguageSwitcher />
        </div>
        <div className="w-full max-w-md space-y-6 text-center border border-border rounded-lg p-8 bg-card shadow-sm">
          <Text type="title" weight="bold" as="h1">
            {t("auth.verify_email.invalid_title")}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {t("auth.verify_email.invalid_message")}
          </Text>
          <Button asChild className="w-full">
            <Link to={PATHS.REGISTER}>{t("auth.verify_email.sign_up_button")}</Link>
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
      <div className="w-full max-w-md space-y-6 text-center border border-border rounded-lg p-8 bg-card shadow-sm">
        {isLoading ? (
          <>
            <Text type="title" weight="bold" as="h1">
              {t("auth.verify_email.loading_title")}
            </Text>
            <Text type="body" className="text-muted-foreground">
              {t("auth.verify_email.loading_message")}
            </Text>
          </>
        ) : isError ? (
          <>
            <Text type="title" weight="bold" as="h1">
              {t("auth.verify_email.error_title")}
            </Text>
            <Text type="body" className="text-muted-foreground">
              {t("auth.verify_email.error_message")}
            </Text>
            <Button asChild className="w-full">
              <Link to={PATHS.REGISTER}>{t("auth.verify_email.sign_up_again")}</Link>
            </Button>
          </>
        ) : data?.success ? (
          <>
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <Text type="title" weight="bold" as="h1">
              {t("auth.verify_email.success_title")}
            </Text>
            <Text type="body" className="text-muted-foreground">
              {data.message || t("auth.verify_email.success_message")}
            </Text>
            <Button asChild className="w-full">
              <Link to={PATHS.LOGIN}>{t("auth.verify_email.sign_in_button")}</Link>
            </Button>
          </>
        ) : (
          <>
            <Text type="title" weight="bold" as="h1">
              {t("auth.verify_email.error_title")}
            </Text>
            <Text type="body" className="text-muted-foreground">
              {t("auth.verify_email.error_generic")}
            </Text>
            <Button asChild className="w-full">
              <Link to={PATHS.REGISTER}>{t("auth.verify_email.sign_up_again")}</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmailPage;
