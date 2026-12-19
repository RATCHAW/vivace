import { useTranslation } from "react-i18next";
import { MonoLabel } from "@/components/mono";
import { Wordmark } from "@/components/wordmark";

export function Maintenance() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-16 items-center border-b px-6 sm:px-8">
        <Wordmark />
      </header>
      <main className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col items-center justify-center px-6 py-24 text-center sm:px-8">
        <div className="flex max-w-[520px] flex-col gap-5">
          <MonoLabel>{t("maintenance.eyebrow")}</MonoLabel>
          <h1 className="font-heading text-display-lg text-balance">
            {t("maintenance.title")}
          </h1>
          <p className="text-body-lg text-muted-foreground text-balance">
            {t("maintenance.body")}
          </p>
        </div>
      </main>
    </div>
  );
}
