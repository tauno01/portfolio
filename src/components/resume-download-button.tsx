"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function ResumeDownloadButton() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap gap-3 print:hidden">
      <Button onClick={handlePrint} size="lg">
        <Download data-icon="inline-start" />
        Download PDF
      </Button>
      <Button
        render={<a href={`mailto:${siteConfig.email}`} />}
        variant="outline"
        size="lg"
      >
        Contact Me
      </Button>
    </div>
  );
}
