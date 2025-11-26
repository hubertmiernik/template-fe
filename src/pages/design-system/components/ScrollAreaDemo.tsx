import { ScrollArea } from "@/components/ui/scroll-area";
import ScrollContainer from "react-indiana-drag-scroll";
import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";

const tags = Array.from({ length: 50 }).map(
  (_, i, a) => `v1.2.0-beta.${a.length - i}`,
);

export function ScrollAreaDemo() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Text type="body" weight="medium" as="h4" className="mb-4">{t("demos.scroll_area.vertical_scroll")}</Text>
        <ScrollArea className="h-72 w-full max-w-sm rounded-md border">
          <div className="p-4">
            <Text type="body" weight="medium" as="h4" className="mb-4 leading-none">{t("demos.scroll_area.tags")}</Text>
            {tags.map((tag) => (
              <div key={tag}>
                <div className="text-sm py-2 border-b last:border-b-0">
                  {tag}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div>
        <Text type="body" weight="medium" as="h4" className="mb-4">{t("demos.scroll_area.horizontal_scroll")}</Text>
        <ScrollArea className="w-full max-w-sm whitespace-nowrap rounded-md border">
          <div className="flex w-max space-x-4 p-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <figure key={i} className="shrink-0">
                <div className="overflow-hidden rounded-md">
                  <div className="h-[150px] w-[200px] bg-muted flex items-center justify-center">
                    <Text as="span" className="text-muted-foreground">{t("demos.scroll_area.image", { number: i + 1 })}</Text>
                  </div>
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  {t("demos.scroll_area.photo", { number: i + 1 })}
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollArea>
      </div>

      <div>
        <Text type="body" weight="medium" as="h4" className="mb-4">
          {t("demos.scroll_area.horizontal_drag_scroll")}
        </Text>
        <ScrollContainer className="w-full max-w-sm rounded-md border overflow-x-auto cursor-grab active:cursor-grabbing">
          <div className="flex w-max space-x-4 p-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <figure key={i} className="shrink-0">
                <div className="overflow-hidden rounded-md">
                  <div className="h-[150px] w-[200px] bg-muted flex items-center justify-center">
                    <Text as="span" className="text-muted-foreground">{t("demos.scroll_area.card", { number: i + 1 })}</Text>
                  </div>
                </div>
                <figcaption className="pt-2 text-xs text-muted-foreground">
                  {t("demos.scroll_area.drag_me", { number: i + 1 })}
                </figcaption>
              </figure>
            ))}
          </div>
        </ScrollContainer>
        <Text type="caption" className="mt-2 text-muted-foreground">
          {t("demos.scroll_area.drag_instruction")}
        </Text>
      </div>
    </div>
  );
}
