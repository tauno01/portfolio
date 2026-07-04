import { cn } from "@/lib/utils";

type ScreenshotPlaceholderProps = {
  label: string;
  description: string;
  className?: string;
  index?: number;
};

const gradients = [
  "from-violet-500/20 via-background to-blue-500/10",
  "from-emerald-500/20 via-background to-cyan-500/10",
  "from-orange-500/20 via-background to-amber-500/10",
  "from-pink-500/20 via-background to-rose-500/10",
  "from-indigo-500/20 via-background to-purple-500/10",
];

export function ScreenshotPlaceholder({
  label,
  description,
  className,
  index = 0,
}: ScreenshotPlaceholderProps) {
  const gradient = gradients[index % gradients.length];

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-xl border border-border/60 bg-card/40",
        className
      )}
    >
      <div
        className={cn(
          "flex aspect-video flex-col items-center justify-center bg-gradient-to-br p-6",
          gradient
        )}
      >
        <div className="rounded-lg border border-border/40 bg-background/60 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm">
          Screenshot placeholder
        </div>
      </div>
      <div className="border-t border-border/40 p-4">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
