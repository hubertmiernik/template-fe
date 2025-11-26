import { useTranslation } from "react-i18next";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PLFlag from "@/components/LanguageSwitcher/flags/PL";
import ENFlag from "@/components/LanguageSwitcher/flags/EN";
import { cn } from "@/lib/utils";

type LanguageSwitcherProps = {
  className?: string;
};

const languages = [
  {
    code: "en",
    name: "English",
    flag: ENFlag,
  },
  {
    code: "pl",
    name: "Polski",
    flag: PLFlag,
  },
];

const LanguageSwitcher = ({ className }: LanguageSwitcherProps) => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
  };

  const currentLanguage = languages.find((lang) => lang.code === i18n.language);
  const CurrentFlag = currentLanguage?.flag || ENFlag;

  return (
    <Select value={i18n.language} onValueChange={changeLanguage}>
      <SelectTrigger
        className={cn(
          "w-[60px] h-10 border-gray-200 bg-white hover:bg-gray-50 transition-colors duration-200 focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 gap-1",
          className,
        )}
      >
        <SelectValue>
          <div className="flex items-center justify-center">
            <CurrentFlag className="w-6 h-4 rounded-sm shadow-sm" />
          </div>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => {
          const FlagComponent = lang.flag;
          return (
            <SelectItem
              key={lang.code}
              value={lang.code}
              className="cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FlagComponent className="w-6 h-4 rounded-sm shadow-sm" />
                <span className="font-medium text-sm">{lang.name}</span>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};

export default LanguageSwitcher;
