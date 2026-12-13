import { NEIGHBORHOODS } from "@/data/neighborhoods";
import { cn } from "@/lib/cn";
import { validateZipInput } from "@/lib/validation";

export function AreaChecker({
  zip,
  onZip,
  id = "zip",
  error,
}: {
  zip: string;
  onZip: (zip: string) => void;
  id?: string;
  error?: string;
}) {
  const result = validateZipInput(zip);
  const describedBy = error ? `${id}-error` : `${id}-result`;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold leading-snug text-ink">
        Service-area ZIP
      </label>
      <input
        id={id}
        name="postal-code"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={5}
        value={zip}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(event) => onZip(event.target.value.replace(/[^\d]/g, "").slice(0, 5))}
        className="mt-2.5 min-h-11 w-full rounded-xl border border-line bg-canvas px-4 text-ink outline-none focus-visible:border-brand"
        placeholder="37215"
      />
      <p
        id={`${id}-result`}
        data-testid={id === "zip" ? "zip-result" : `${id}-result`}
        role="status"
        className={cn(
          "mt-3 text-sm leading-relaxed",
          result.status === "inside" ? "text-brand" : "text-muted",
        )}
      >
        {result.message}
      </p>
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm leading-relaxed text-danger">
          {error}
        </p>
      ) : null}
      <div
        className="mt-5 flex flex-wrap gap-2.5"
        role="group"
        aria-label="Nashville neighborhoods"
      >
        {NEIGHBORHOODS.map((area) => {
          const selected = zip === area.zip;
          return (
            <button
              key={area.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onZip(area.zip)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium leading-snug",
                selected
                  ? "border-brand bg-brand text-on-brand"
                  : "border-line bg-surface text-ink hover:border-brand",
              )}
            >
              {area.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
