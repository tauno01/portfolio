import { cn } from "@/lib/utils";

type ArchitectureDiagramProps = {
  steps: { label: string }[];
  className?: string;
};

export function ArchitectureDiagram({
  steps,
  className,
}: ArchitectureDiagramProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-0 rounded-xl border border-border/60 bg-card/30 p-8",
        className
      )}
    >
      {steps.map((step, index) => (
        <div key={step.label} className="flex flex-col items-center">
          <div className="rounded-lg border border-border/60 bg-background px-6 py-3 text-sm font-medium text-foreground">
            {step.label}
          </div>
          {index < steps.length - 1 && (
            <div className="flex flex-col items-center py-2">
              <div className="h-6 w-px bg-border" />
              <div className="text-xs text-muted-foreground">↓</div>
              <div className="h-6 w-px bg-border" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
