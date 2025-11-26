import { useController } from "react-hook-form";
import type {
  FieldPath,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import type { TextareaProps } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

export type TextareaFormProps<
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = UseControllerProps<TFieldValues, TFieldName> &
  Omit<TextareaProps, "error"> & {
    label?: string;
    helperText?: string;
    optional?: boolean;
  };

const TextareaForm = <
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  control,
  rules,
  defaultValue,
  label,
  helperText,
  optional,
  className,
  ...textareaProps
}: TextareaFormProps<TFieldValues, TFieldName>) => {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  const { error } = fieldState;
  const { value, onChange, onBlur } = field;

  return (
    <div className="space-y-1">
      {label && (
        <Label
          htmlFor={name}
          className={cn(error && "text-destructive")}
        >
          {label}
          {optional && (
            <Text type="caption" className="text-muted-foreground ml-1" as="span">
              (opcjonalne)
            </Text>
          )}
        </Label>
      )}

      <Textarea
        id={name}
        value={value ?? ""}
        onChange={onChange}
        onBlur={onBlur}
        error={!!error}
        className={className}
        {...textareaProps}
      />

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

export default TextareaForm;
