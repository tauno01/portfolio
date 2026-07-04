import Image from "next/image";
import { ScreenshotPlaceholder } from "@/components/screenshot-placeholder";
import { cn } from "@/lib/utils";

type ProjectScreenshotProps = {
  label: string;
  description: string;
  src?: string;
  index?: number;
  className?: string;
};

export function ProjectScreenshot({
  label,
  description,
  src,
  index = 0,
  className,
}: ProjectScreenshotProps) {
  if (!src) {
    return (
      <ScreenshotPlaceholder
        label={label}
        description={description}
        index={index}
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border/60 bg-card/40",
        className
      )}
    >
      <div className="relative aspect-video bg-muted">
        <Image
          src={src}
          alt={label}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
      </div>
      <div className="border-t border-border/40 p-4">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
