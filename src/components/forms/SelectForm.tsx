import { useController } from "react-hook-form";
import type {
  FieldPath,
  FieldValues,
  UseControllerProps,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import useIsMobile from "@/hooks/useIsMobile";
import { motion, AnimatePresence } from "motion/react";

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectFormProps<
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = UseControllerProps<TFieldValues, TFieldName> & {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  className?: string;
  helperText?: string;
  optional?: boolean;
};

const SelectForm = <
  TFieldValues extends FieldValues = FieldValues,
  TFieldName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  label,
  name,
  control,
  rules,
  defaultValue,
  placeholder = "Wybierz...",
  options,
  className,
  helperText,
  optional,
}: SelectFormProps<TFieldValues, TFieldName>) => {
  const { field, fieldState } = useController({
    name,
    control,
    rules,
    defaultValue,
  });

  const { error } = fieldState;
  const { value, onChange } = field;
  const isMobile = useIsMobile();

  return (
    <div className="space-y-1">
      {label && (
        <Label htmlFor={name} className={cn(error && "text-destructive")}>
          {label}
          {optional && (
            <Text type="caption" className="text-muted-foreground ml-1" as="span">
              (opcjonalne)
            </Text>
          )}
        </Label>
      )}

      {isMobile ? (
        <div className="relative">
          <select
            id={name}
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(
              "cursor-pointer flex h-9 w-full appearance-none items-center justify-between rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
              !value ? "text-muted-foreground" : "text-foreground",
              error && "border-destructive focus:ring-destructive",
              className
            )}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
        </div>
      ) : (
        <Select value={value ?? ""} onValueChange={onChange}>
          <SelectTrigger
            id={name}
            className={cn(error && "border-destructive focus:ring-destructive", className)}
          >
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}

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

export default SelectForm;
