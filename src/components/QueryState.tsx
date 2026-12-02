import { useTranslation } from "react-i18next";
import { Button } from "./Button";

/** Loading and failed branches for a whole page. */
export function PageLoading() {
  const { t } = useTranslation();
  return (
    <div aria-busy="true" className="flex min-h-[50vh] items-center justify-center text-muted">
      {t("common.loading")}
    </div>
  );
}

export function PageError({ onRetry }: { readonly onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <div role="alert" className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="m-0 text-lg font-semibold">{t("common.loadFailed")}</p>
      <Button variant="outline" onClick={onRetry}>
        {t("common.retry")}
      </Button>
    </div>
  );
}
