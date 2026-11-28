import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./class-names";

const buttonVariants = cva(
  [
    "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap select-none",
    "transition-[color,background-color,border-color,box-shadow,transform,translate] duration-160 ease-out-strong outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
    "motion-safe:not-disabled:not-aria-disabled:active:not-aria-[haspopup]:scale-[0.96]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        cta: [
          "relative rounded-full border-0 bg-primary font-bold tracking-[-0.01em] text-primary-foreground forced-colors:border forced-colors:border-[ButtonText]",
          "[box-shadow:var(--cta-shadow)] duration-200 ease-out-strong [-webkit-tap-highlight-color:transparent]",
          "before:pointer-events-none before:absolute before:inset-x-4 before:top-1 before:h-[42%] before:rounded-full before:bg-linear-to-b before:from-(--cta-sheen) before:to-transparent before:transition-transform before:duration-200",
          "motion-safe:pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-carpet-hi pointer-fine:hover:[box-shadow:var(--cta-shadow-hover)] motion-safe:pointer-fine:hover:before:-translate-y-px",
          "motion-safe:not-disabled:not-aria-disabled:active:translate-y-0 motion-safe:not-disabled:not-aria-disabled:active:scale-[0.97] focus-visible:ring-0 focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring",
        ],
        outline:
          "border-[1.5px] border-border-strong bg-card/78 text-foreground backdrop-blur-md hover:border-foreground hover:bg-card-hi aria-expanded:border-foreground aria-expanded:bg-card-hi",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive:
          "bg-destructive/15 text-destructive hover:bg-destructive/25 focus-visible:border-destructive/40 focus-visible:ring-destructive/25",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        pill: "h-auto min-h-11 gap-2 rounded-full px-[18px] text-[0.9375rem] font-semibold max-[480px]:px-4",
        cta: "h-auto min-h-14 min-w-0 gap-2 px-4 py-2 text-center text-[1.0625rem] leading-tight whitespace-normal",
        icon: "size-8",
        "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-11 rounded-full [&_svg:not([class*='size-'])]:size-[18px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
