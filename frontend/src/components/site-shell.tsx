import { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function SiteShell({
  children,
  contentClassName = "",
}: {
  children: ReactNode;
  contentClassName?: string;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className={`flex-1 ${contentClassName}`.trim()}>{children}</main>
      <SiteFooter />
    </div>
  );
}
