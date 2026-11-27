import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cn } from "./class-names";

export function Button({ className, ...props }: ButtonPrimitive.Props) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-primary bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground select-none",
        "transition-[color,background-color,border-color,box-shadow,translate] outline-none",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        "disabled:pointer-events-none disabled:opacity-50",
        "motion-safe:active:not-aria-[haspopup]:translate-y-px",
        className,
      )}
      {...props}
    />
  );
}
