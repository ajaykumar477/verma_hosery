import type { ReactNode } from "react";
import { PageEffects } from "@/components/layout/page-effects";

// Next.js re-creates a template on every page change, so each page fades in
export default function Template({ children }: { children: ReactNode }) {
  return <PageEffects>{children}</PageEffects>;
}
