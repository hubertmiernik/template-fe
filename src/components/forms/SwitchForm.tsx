import { useController } from "react-hook-form";
import type {
  FieldPath,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export type SwitchFormProps<
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = UseControllerProps<TFieldValues, TFieldName> & {
  label?: string;
  description?: string;
  helperText?: string;
  className?: string;
};

const SwitchForm = <
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  rules,
  defaultValue,
  label,
  description,
  helperText,
  className,
}: SwitchFormProps<TFieldValues, TFieldName>) => {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  const { error } = fieldState;
  const { value, onChange } = field;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between space-x-2">
        <div className="flex flex-col space-y-1">
          {label && (
            <Label
              htmlFor={name}
              className={cn("cursor-pointer", error && "text-destructive")}
            >
              {label}
            </Label>
          )}
          {description && (
            <Text type="caption" className="text-muted-foreground">
              {description}
            </Text>
          )}
        </div>
        <Switch
          id={name}
          checked={value ?? false}
          onCheckedChange={onChange}
          className={className}
        />
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <Text type="caption" className="text-destructive">
              {error.message}
            </Text>
          </motion.div>
        )}
      </AnimatePresence>

      {helperText && (
        <Text type="caption" className="text-muted-foreground">
          {helperText}
        </Text>
      )}
    </div>
  );
};

export default SwitchForm;
