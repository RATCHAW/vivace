import type { Copy } from "@/i18n/dictionaries";

export function MaintenanceBanner({ copy }: { copy: Copy["maintenance"] }) {
  return (
    <p className="bg-muted text-foreground border-border text-body-sm border-b px-6 py-2 text-center">
      {copy.banner}
    </p>
  );
}
