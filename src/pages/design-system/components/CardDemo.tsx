import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTranslation } from "react-i18next";

export function CardDemo() {
  const { t } = useTranslation();

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{t("demos.card.login_title")}</CardTitle>
        <CardDescription>
          {t("demos.card.login_description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">{t("common.email")}</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">{t("common.password")}</Label>
                <a
                  href="/forgot-password"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  {t("demos.card.forgot_password")}
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          {t("common.login")}
        </Button>
        <Button variant="outline" className="w-full">
          {t("demos.card.login_with_google")}
        </Button>
      </CardFooter>
    </Card>
  );
}
