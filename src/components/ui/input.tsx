import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./class-names";

const inputVariants = cva(
  [
    "w-full min-w-0 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default:
          "h-8 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm",
        ticket:
          "h-auto min-h-14 rounded-full border-2 border-input bg-background px-5 text-[1.0625rem] font-medium transition-[border-color,background-color,box-shadow,opacity] duration-200 ease-out-strong placeholder:text-ink-3 hover:border-muted-foreground focus-visible:border-ring focus-visible:bg-card-hi focus-visible:ring-4 focus-visible:ring-primary/40 aria-invalid:border-destructive aria-invalid:bg-error-bg aria-invalid:pr-12 aria-invalid:ring-0 aria-invalid:focus-visible:ring-4 aria-invalid:focus-visible:ring-primary/40",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Input({
  className,
  type,
  variant = "default",
  ...props
}: React.ComponentProps<"input"> & VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Input, inputVariants };
