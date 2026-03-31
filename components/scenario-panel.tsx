"use client";

import { useMemo } from "react";
import { calculateScenario } from "@/lib/calculations";
import {
  FINANCIAL_METRICS,
  KPI_METRICS,
  PLATFORM_META,
  SCENARIO_FIELD_GROUPS
} from "@/lib/workbook-data";
import { formatInputValue, formatMetric, parseInputValue } from "@/lib/format";
import type { PlatformKey, ScenarioInput } from "@/lib/types";

function valueTone(key: string, value: number) {
  if (["netProfitAfterAds", "operatingProfitBeforeAds", "marketplaceSettlement"].includes(key)) {
    if (value < 0) return "metric-row__value metric-row__value--negative";
    if (value > 0) return "metric-row__value metric-row__value--positive";
  }

  if (key === "takeRate" && value > 0.25) {
    return "metric-row__value metric-row__value--warn";
  }

  if (key === "acos" && value > 0.35) {
    return "metric-row__value metric-row__value--warn";
  }

  if (key === "breakEvenAcos" && value < 0) {
    return "metric-row__value metric-row__value--negative";
  }

  return "metric-row__value";
}

export function ScenarioPanel({
  platform,
  scenario,
  onChange,
  onReset
}: {
  platform: PlatformKey;
  scenario: ScenarioInput;
  onChange: (patch: Partial<ScenarioInput>) => void;
  onReset: () => void;
}) {
  const meta = PLATFORM_META[platform];
  const result = useMemo(() => calculateScenario(scenario), [scenario]);

  return (
    <section className="panel">
      <div className="panel__body scenario-card">
        <div className="scenario-card__head">
          <div className="scenario-card__title">
            <strong>{meta.title}</strong>
            <span>{meta.subtitle}</span>
          </div>

          <div className="panel__tools">
            <span
              className={`section-tag ${
                platform === "shopee" ? "" : "section-tag--success"
              }`}
            >
              {meta.label}
            </span>
            <button type="button" className="button button--secondary" onClick={onReset}>
              Reset default
            </button>
          </div>
        </div>

        <div className="scenario-card__sections">
          {SCENARIO_FIELD_GROUPS.map((group) => (
            <div key={group.key} className="form-section">
              <div className="form-section__title">
                <span>{group.title}</span>
                <span className="small-muted">
                  Input mengikuti struktur workbook
                </span>
              </div>

              <div className="form-grid form-grid--two">
                {group.items.map((item) => {
                  const value = scenario[item.key as keyof ScenarioInput];

                  return (
                    <label key={item.key} className="field-card field-card--input">
                      <span className="field-card__label">{item.label}</span>
                      <span className="field-card__row">
                        <input
                          type="number"
                          inputMode="decimal"
                          step={item.kind === "percent" ? "0.1" : "1"}
                          value={formatInputValue(value, item.kind)}
                          onChange={(event) =>
                            onChange({
                              [item.key]: parseInputValue(
                                event.target.value,
                                item.kind
                              )
                            } as Partial<ScenarioInput>)
                          }
                        />
                        <span className="field-card__unit">{item.unit}</span>
                      </span>
                      <span className="field-card__hint">{item.hint}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="metrics-grid">
          <div className="metric-box">
            <div className="metric-box__title">
              <span>Output keuangan</span>
              <span className="small-muted">
                Settlement, fee, profit, margin
              </span>
            </div>
            <div className="metric-list">
              {FINANCIAL_METRICS.map((metric) => {
                const rawValue = Number(
                  result[metric.key as keyof typeof result]
                );

                return (
                  <div key={metric.key} className="metric-row">
                    <div className="metric-row__label">{metric.label}</div>
                    <div className={valueTone(metric.key, rawValue)}>
                      {formatMetric(rawValue, metric.format)}
                    </div>
                    <div className="metric-row__hint">{metric.hint}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="metric-box">
            <div className="metric-box__title">
              <span>Output iklan / KPI</span>
              <span className="small-muted">
                Funnel, efisiensi, break-even
              </span>
            </div>
            <div className="metric-list">
              {KPI_METRICS.map((metric) => {
                const rawValue = Number(
                  result[metric.key as keyof typeof result]
                );

                return (
                  <div key={metric.key} className="metric-row">
                    <div className="metric-row__label">{metric.label}</div>
                    <div className={valueTone(metric.key, rawValue)}>
                      {formatMetric(rawValue, metric.format)}
                    </div>
                    <div className="metric-row__hint">{metric.hint}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="note-grid">
          <div className="form-section">
            <div className="form-section__title">
              <span>{meta.noteTitle}</span>
              <span className="small-muted">Disalin dari workbook</span>
            </div>
            <div className="note-grid">
              {meta.notes.map((note, index) => (
                <div key={note} className="note-item">
                  <strong>Catatan {index + 1}</strong>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
