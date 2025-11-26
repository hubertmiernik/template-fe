import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { useTranslation } from "react-i18next";
import { AlertDemo } from "./components/AlertDemo";
import { AlertDialogDemo } from "./components/AlertDialogDemo";
import { BadgeDemo } from "./components/BadgeDemo";
import { BreadcrumbDemo } from "./components/BreadcrumbDemo";
import { ButtonDemo } from "./components/ButtonDemo";
import { CalendarDemo } from "./components/CalendarDemo";
import { CardDemo } from "./components/CardDemo";
import { CheckboxDemo } from "./components/CheckboxDemo";
import { ComboboxDemo } from "./components/ComboboxDemo";
import { CommandDialogDemo } from "./components/CommandDialogDemo";
import { ContextMenuDemo } from "./components/ContextMenuDemo";
import { DialogDemo } from "./components/DialogDemo";
import { DrawerDemo } from "./components/DrawerDemo";
import { DropdownMenuDemo } from "./components/DropdownMenuDemo";
import { InputDemo } from "./components/InputDemo";
import { LabelDemo } from "./components/LabelDemo";
import { NavigationMenuDemo } from "./components/NavigationMenuDemo";
import { PopoverDemo } from "./components/PopoverDemo";
import { SelectDemo } from "./components/SelectDemo";
import { SheetDemo } from "./components/SheedDemo";
import { SkeletonDemo } from "./components/SkeletonDemo";
import { SliderDemo } from "./components/SliderDemo";
import { SonnerTypes } from "./components/SonnerTypesDemo";
import { SortableDemo } from "./components/SortableDemo";
import { SwitchDemo } from "./components/SwitchDemo";
import { TabsDemo } from "./components/TabsDemo";
import { TextDemo } from "./components/TextDemo";
import { TextareaDemo } from "./components/TextareaDemo";
import { ToggleDemo } from "./components/ToggleDemo";
import { TooltipDemo } from "./components/TooltipDemo";
import { PaginationDemo } from "@/pages/design-system/components/PaginationDemo";
import { TableDemo } from "@/pages/design-system/components/TableDemo";
import { GridStackDemo } from "@/pages/design-system/components/GridStackDemo";
import { ScrollAreaDemo } from "@/pages/design-system/components/ScrollAreaDemo";

interface ComponentSectionProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

function ComponentSection({
  title,
  description,
  children,
}: ComponentSectionProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="space-y-1">
          <Text type="subtitle" weight="semibold" as="h3">
            {title}
          </Text>
          <Text type="body" className="text-muted-foreground">
            {description}
          </Text>
        </div>
        <div className="pt-2">{children}</div>
      </div>
    </Card>
  );
}

const DesignSystemPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10">
          <Text type="heading" weight="bold" as="h1" className="mb-2">
            {t("design_system.page.title")}
          </Text>
          <Text type="lead" className="text-muted-foreground">
            {t("design_system.page.description")}
          </Text>
        </div>

        {/* Component Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {/* TYPOGRAPHY */}
          <ComponentSection
            title={t("design_system.components.text.title")}
            description={t("design_system.components.text.description")}
          >
            <TextDemo />
          </ComponentSection>

          {/* BUTTONS & ACTIONS */}
          <ComponentSection
            title={t("design_system.components.button.title")}
            description={t("design_system.components.button.description")}
          >
            <ButtonDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.toggle.title")}
            description={t("design_system.components.toggle.description")}
          >
            <ToggleDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.badge.title")}
            description={t("design_system.components.badge.description")}
          >
            <BadgeDemo />
          </ComponentSection>

          {/* FORM INPUTS */}
          <ComponentSection
            title={t("design_system.components.input.title")}
            description={t("design_system.components.input.description")}
          >
            <InputDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.textarea.title")}
            description={t("design_system.components.textarea.description")}
          >
            <TextareaDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.checkbox.title")}
            description={t("design_system.components.checkbox.description")}
          >
            <CheckboxDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.switch.title")}
            description={t("design_system.components.switch.description")}
          >
            <SwitchDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.select.title")}
            description={t("design_system.components.select.description")}
          >
            <SelectDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.combobox.title")}
            description={t("design_system.components.combobox.description")}
          >
            <ComboboxDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.label.title")}
            description={t("design_system.components.label.description")}
          >
            <LabelDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.slider.title")}
            description={t("design_system.components.slider.description")}
          >
            <SliderDemo />
          </ComponentSection>

          <div className="md:col-span-2">
            <ComponentSection
              title={t("design_system.components.calendar.title")}
              description={t("design_system.components.calendar.description")}
            >
              <CalendarDemo />
            </ComponentSection>
          </div>

          {/* FEEDBACK & OVERLAYS */}
          <ComponentSection
            title={t("design_system.components.alert.title")}
            description={t("design_system.components.alert.description")}
          >
            <AlertDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.alert_dialog.title")}
            description={t("design_system.components.alert_dialog.description")}
          >
            <AlertDialogDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.dialog.title")}
            description={t("design_system.components.dialog.description")}
          >
            <DialogDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.drawer.title")}
            description={t("design_system.components.drawer.description")}
          >
            <DrawerDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.sheet.title")}
            description={t("design_system.components.sheet.description")}
          >
            <SheetDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.popover.title")}
            description={t("design_system.components.popover.description")}
          >
            <PopoverDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.tooltip.title")}
            description={t("design_system.components.tooltip.description")}
          >
            <TooltipDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.toast.title")}
            description={t("design_system.components.toast.description")}
          >
            <SonnerTypes />
          </ComponentSection>

          {/* NAVIGATION */}
          <ComponentSection
            title={t("design_system.components.breadcrumb.title")}
            description={t("design_system.components.breadcrumb.description")}
          >
            <BreadcrumbDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.navigation_menu.title")}
            description={t(
              "design_system.components.navigation_menu.description",
            )}
          >
            <NavigationMenuDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.tabs.title")}
            description={t("design_system.components.tabs.description")}
          >
            <TabsDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.dropdown_menu.title")}
            description={t(
              "design_system.components.dropdown_menu.description",
            )}
          >
            <DropdownMenuDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.context_menu.title")}
            description={t("design_system.components.context_menu.description")}
          >
            <ContextMenuDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.command.title")}
            description={t("design_system.components.command.description")}
          >
            <CommandDialogDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.pagination.title")}
            description={t("design_system.components.pagination.description")}
          >
            <PaginationDemo />
          </ComponentSection>
          <ComponentSection
            title={t("design_system.components.skeleton.title")}
            description={t("design_system.components.skeleton.description")}
          >
            <SkeletonDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.scroll_area.title")}
            description={t("design_system.components.scroll_area.description")}
          >
            <ScrollAreaDemo />
          </ComponentSection>

          <ComponentSection
            title={t("design_system.components.card.title")}
            description={t("design_system.components.card.description")}
          >
            <CardDemo />
          </ComponentSection>

          <div className="md:col-span-2">
            <ComponentSection
              title={t("design_system.components.sortable.title")}
              description={t("design_system.components.sortable.description")}
            >
              <SortableDemo />
            </ComponentSection>
          </div>

          <div className="md:col-span-2">
            <ComponentSection
              title={t("design_system.components.table.title")}
              description={t("design_system.components.table.description")}
            >
              <TableDemo />
            </ComponentSection>
          </div>

          <div className="md:col-span-2">
            <ComponentSection
              title={t("design_system.components.gridstack.title")}
              description={t("design_system.components.gridstack.description")}
            >
              <GridStackDemo />
            </ComponentSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignSystemPage;
