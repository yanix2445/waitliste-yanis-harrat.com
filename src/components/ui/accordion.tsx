"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { Plus } from "lucide-react";
import { cn } from "./class-names";

function Accordion({ className, ...props }: AccordionPrimitive.Root.Props) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        "border-b-[1.5px] border-dashed border-border first:border-t-[1.5px]",
        className,
      )}
      {...props}
    />
  );
}

type AccordionTriggerProps = AccordionPrimitive.Trigger.Props & {
  indexLabel?: string;
};

function AccordionTrigger({
  className,
  children,
  indexLabel,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header className="m-0 font-sans text-base leading-normal font-normal">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger -mx-3 grid min-h-20 w-[calc(100%+1.5rem)] cursor-pointer items-center gap-x-4 rounded-2xl px-3 py-7 text-left select-none [-webkit-tap-highlight-color:transparent] sm:gap-x-7 sm:py-8",
          indexLabel
            ? "grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:grid-cols-[3.25rem_minmax(0,1fr)_auto]"
            : "grid-cols-[minmax(0,1fr)_auto]",
          "outline-none focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "aria-disabled:pointer-events-none aria-disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {indexLabel && (
          <>
            <span
              aria-hidden="true"
              className="font-display text-[1.15rem] leading-none text-ink-3 tabular-nums transition-colors duration-200 ease-out-strong pointer-fine:group-hover/accordion-trigger:text-ink-2 group-data-panel-open/accordion-trigger:text-carpet-deep sm:text-[1.35rem]"
            >
              {indexLabel}
            </span>{" "}
          </>
        )}
        <span className="text-[clamp(1.125rem,1.02rem+0.42vw,1.4rem)] leading-[1.35] font-[650] tracking-[-0.012em] text-pretty text-ink transition-colors duration-150 pointer-fine:group-hover/accordion-trigger:text-carpet-deep">
          {children}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-border text-ink-2 max-sm:size-9",
            "transition-[transform,background-color,border-color,color] duration-200 ease-out-strong",
            "pointer-fine:group-hover/accordion-trigger:border-ink-2 pointer-fine:group-hover/accordion-trigger:bg-paper-2/70 pointer-fine:group-hover/accordion-trigger:text-ink",
            "group-data-panel-open/accordion-trigger:border-carpet-deep group-data-panel-open/accordion-trigger:bg-carpet/14 group-data-panel-open/accordion-trigger:text-carpet-deep",
            "motion-safe:group-active/accordion-trigger:scale-[0.92]",
          )}
        >
          <Plus
            strokeWidth={2.1}
            className="size-[18px] transition-transform duration-220 ease-out-strong motion-safe:group-data-panel-open/accordion-trigger:rotate-45 max-sm:size-4"
          />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

type AccordionContentProps = AccordionPrimitive.Panel.Props & {
  indented?: boolean;
};

function AccordionContent({
  className,
  children,
  indented = true,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-220 ease-out-strong data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-none"
      {...props}
    >
      <div
        className={cn(
          "pt-1 pb-8 text-[clamp(1rem,0.97rem+0.2vw,1.1rem)] leading-[1.65] text-pretty text-ink-2 sm:pb-10",
          indented && "pr-3 pl-13 sm:pr-16 sm:pl-20",
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
