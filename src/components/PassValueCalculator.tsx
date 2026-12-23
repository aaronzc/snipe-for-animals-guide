"use client";

import { useMemo, useState } from "react";

export type CalcPass = { name: string; price: number };
export type CalcGate = { area: string; range: number };

export type PassCalculatorLabels = {
  rangeLabel: string;
  passesLegend: string;
  incomeLabel: string;
  addPass: string;
  empty: string;
  effectiveRange: string;
  nextGate: string;
  remaining: string;
  areasUnlocked: string;
  income: string;
  cost: string;
  none: string;
  allUnlocked: string;
  note: string;
};

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}

function clean(value: string): number {
  const n = Number(value.replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function fmt(n: number): string {
  const rounded = n >= 100 ? Math.round(n) : Math.round(n * 100) / 100;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(rounded);
}

/** Doubles the stat the pass is named after; nothing else. */
function effectFor(pass: CalcPass): "range" | "income" | null {
  if (/\brange\b/i.test(pass.name)) return "range";
  if (/\b(money|cash)\b/i.test(pass.name)) return "income";
  return null;
}

export function PassValueCalculator({
  passes,
  gates,
  labels,
}: {
  passes: CalcPass[];
  gates: CalcGate[];
  labels: PassCalculatorLabels;
}) {
  const [rangeInput, setRangeInput] = useState("");
  const [incomeInput, setIncomeInput] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const ordered = useMemo(
    () => [...gates].sort((a, b) => a.range - b.range),
    [gates],
  );

  const range = clean(rangeInput);
  const income = clean(incomeInput);
  const touchesRange = picked.some((name) => {
    const pass = passes.find((p) => p.name === name);
    return pass ? effectFor(pass) === "range" : false;
  });
  const touchesIncome = picked.some((name) => {
    const pass = passes.find((p) => p.name === name);
    return pass ? effectFor(pass) === "income" : false;
  });

  const effectiveRange = range * (touchesRange ? 2 : 1);
  const effectiveIncome = income * (touchesIncome ? 2 : 1);
  const nextGate = ordered.find((gate) => gate.range > effectiveRange) ?? null;
  const unlocked = ordered.filter((gate) => gate.range <= effectiveRange).length;
  const cost = passes
    .filter((pass) => picked.includes(pass.name))
    .reduce((sum, pass) => sum + pass.price, 0);
  const empty = rangeInput.trim() === "" && incomeInput.trim() === "";

  function toggle(name: string) {
    setPicked((current) =>
      current.includes(name)
        ? current.filter((value) => value !== name)
        : [...current, name],
    );
  }

  return (
    <div className="calc-box mt-4">
      <div className="calc-box__grid">
        <label className="calc-field">
          <span>{labels.rangeLabel}</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            step="any"
            value={rangeInput}
            onChange={(e) => setRangeInput(e.target.value)}
          />
        </label>
        <label className="calc-field">
          <span>{labels.incomeLabel}</span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={incomeInput}
            onChange={(e) => setIncomeInput(e.target.value)}
          />
        </label>
      </div>

      <fieldset className="calc-passes mt-4">
        <legend className="sr-only">{labels.passesLegend}</legend>
        {passes.map((pass) => (
          <label key={pass.name} className="calc-check">
            <input
              type="checkbox"
              checked={picked.includes(pass.name)}
              onChange={() => toggle(pass.name)}
            />
            <span>{fill(labels.addPass, { name: pass.name, price: pass.price })}</span>
          </label>
        ))}
      </fieldset>

      {empty ? <p className="mt-4 text-ink-muted">{labels.empty}</p> : null}

      <dl className="stat-strip mt-4" aria-live="polite">
        <div>
          <dt>{labels.effectiveRange}</dt>
          <dd>{fmt(effectiveRange)}</dd>
        </div>
        <div>
          <dt>{labels.nextGate}</dt>
          <dd>
            {nextGate
              ? `${nextGate.area} — ${fmt(nextGate.range)}`
              : labels.allUnlocked}
          </dd>
        </div>
        <div>
          <dt>{labels.remaining}</dt>
          <dd>{nextGate ? fmt(nextGate.range - effectiveRange) : labels.none}</dd>
        </div>
        <div>
          <dt>{labels.areasUnlocked}</dt>
          <dd>
            {unlocked} / {ordered.length}
          </dd>
        </div>
        <div>
          <dt>{labels.income}</dt>
          <dd>{fmt(effectiveIncome)}</dd>
        </div>
        <div>
          <dt>{labels.cost}</dt>
          <dd>{cost > 0 ? `R$${fmt(cost)}` : labels.none}</dd>
        </div>
      </dl>

      <p className="mt-3 text-sm text-ink-muted">{labels.note}</p>
    </div>
  );
}
