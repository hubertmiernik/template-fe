import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useTranslation } from "react-i18next";

export function AlertDemo() {
  const { t } = useTranslation();

  return (
    <div className="grid w-full max-w-xl items-start gap-4">
      <Alert>
        <CheckCircle2Icon className={"w-4 h-4"} />
        <AlertTitle>{t("demos.alert.success_message")}</AlertTitle>
        <AlertDescription>
          {t("demos.alert.alert_description")}
        </AlertDescription>
      </Alert>
      <Alert>
        <PopcornIcon className={"w-4 h-4"} />
        <AlertTitle>
          {t("demos.alert.alert_title_only")}
        </AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon className={"w-4 h-4"} />
        <AlertTitle>{t("demos.alert.payment_error")}</AlertTitle>
        <AlertDescription>
          <ul className="list-inside list-disc text-sm">
            <li>{t("demos.alert.check_card_details")}</li>
            <li>{t("demos.alert.ensure_sufficient_funds")}</li>
            <li>{t("demos.alert.verify_billing_address")}</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  );
}
