import type { ReactNode } from "react";

/**
 * Figur sebelum / sesudah. Seluruhnya HTML + CSS (radio), jadi bisa dipakai
 * lewat keyboard dan tidak menambah JavaScript sama sekali.
 */
export function Compare({
  id,
  bad,
  good,
  badText,
  goodText,
}: {
  id: string;
  bad: ReactNode;
  good: ReactNode;
  badText: string;
  goodText: string;
}) {
  return (
    <figure className="compare" id={`figur-${id}`}>
      <div className="stage dots grid min-h-[360px] place-items-center overflow-hidden rounded-2xl border bg-canvas p-4 sm:p-6" aria-hidden="true">
        <div className="v-bad grid w-full place-items-center">{bad}</div>
        <div className="v-good grid w-full place-items-center">{good}</div>
      </div>
      <fieldset className="relative mt-3 grid grid-cols-2 rounded-xl bg-track p-1">
        <legend className="sr-only">Bandingkan contoh</legend>
        <span className="thumb absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-lg bg-bad" aria-hidden="true" />
        {[
          ["bad", "Kurang pas"],
          ["good", "Lebih pas"],
        ].map(([value, label]) => (
          <label
            key={value}
            className="relative flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg text-[15px] font-semibold"
          >
            <input
              type="radio"
              name={`cmp-${id}`}
              value={value}
              defaultChecked={value === "bad"}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
            {label}
          </label>
        ))}
      </fieldset>
      <figcaption className="stage mt-3 grid text-[15px] leading-relaxed text-muted">
        <div className="v-bad">{badText}</div>
        <div className="v-good">{goodText}</div>
      </figcaption>
    </figure>
  );
}
