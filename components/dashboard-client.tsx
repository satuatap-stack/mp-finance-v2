"use client";

import { useMemo } from "react";
import { buildComparison, calculateScenario } from "@/lib/calculations";
import { formatMetric, formatSignedMetric } from "@/lib/format";
import { useWorkspace } from "@/components/workspace-provider";
import { ScenarioPanel } from "@/components/scenario-panel";

function ComparisonTable() {
  const { scenarios } = useWorkspace();

  const shopee = useMemo(
    () => calculateScenario(scenarios.shopee),
    [scenarios.shopee]
  );
  const tiktok = useMemo(
    () => calculateScenario(scenarios.tiktok),
    [scenarios.tiktok]
  );
  const comparison = useMemo(
    () => buildComparison(shopee, tiktok),
    [shopee, tiktok]
  );

  return (
    <section className="panel">
      <div className="panel__header">
        <div className="panel__title">Perbandingan skenario</div>
        <div className="panel__subtitle">
          Tabel ini meniru sheet Perbandingan pada workbook dan menekankan metrik
          yang paling relevan untuk scale.
        </div>
      </div>

      <div className="panel__body">
        <div className="toolbar-row">
          <div className="callout">
            <strong>Rekomendasi workbook</strong>
            {comparison.recommendation}
          </div>

          <div className="legend-row">
            <span className="legend-chip">Lebih tinggi belum tentu lebih baik</span>
            <span className="legend-chip">Baca delta bersama catatan</span>
            <span className="legend-chip">Net profit tetap prioritas</span>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Shopee</th>
                <th>TikTok Shop</th>
                <th>Selisih (TTS - SHP)</th>
                <th>Lebih baik</th>
                <th>Catatan</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => {
                const deltaClass =
                  row.delta > 0
                    ? "delta delta--positive"
                    : row.delta < 0
                      ? "delta delta--negative"
                      : "delta delta--neutral";

                return (
                  <tr key={row.key}>
                    <td className="stack-text">
                      <span className="stack-text__main">{row.label}</span>
                    </td>
                    <td className="mono">{formatMetric(row.shopeeValue, row.format)}</td>
                    <td className="mono">{formatMetric(row.tiktokValue, row.format)}</td>
                    <td className={deltaClass}>
                      {formatSignedMetric(row.delta, row.format)}
                    </td>
                    <td>{row.winner}</td>
                    <td className="stack-text__sub">{row.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function SummaryCards() {
  const { scenarios, syncState } = useWorkspace();
  const shopee = useMemo(
    () => calculateScenario(scenarios.shopee),
    [scenarios.shopee]
  );
  const tiktok = useMemo(
    () => calculateScenario(scenarios.tiktok),
    [scenarios.tiktok]
  );

  const bestPlatform =
    tiktok.netProfitAfterAds > shopee.netProfitAfterAds
      ? "TikTok Shop"
      : tiktok.netProfitAfterAds < shopee.netProfitAfterAds
        ? "Shopee"
        : "Setara";

  const bestProfit = Math.max(
    shopee.netProfitAfterAds,
    tiktok.netProfitAfterAds
  );

  const profitGap = tiktok.netProfitAfterAds - shopee.netProfitAfterAds;
  const settlementGap = tiktok.marketplaceSettlement - shopee.marketplaceSettlement;
  const roasGap = tiktok.breakEvenRoas - shopee.breakEvenRoas;

  return (
    <section className="summary-grid">
      <div className="panel kpi-card kpi-card--brand">
        <div className="kpi-card__label">Rekomendasi utama</div>
        <div className="kpi-card__value">{bestPlatform}</div>
        <div className="kpi-card__meta">
          Basis utama: net profit after ads tertinggi pada skenario yang aktif.
        </div>
      </div>

      <div className="panel kpi-card">
        <div className="kpi-card__label">Net profit terbaik</div>
        <div className="kpi-card__value">
          {formatMetric(bestProfit, "currency")}
        </div>
        <div className="kpi-card__meta">
          Profit gap TTS - SHP: {formatSignedMetric(profitGap, "currency")}
        </div>
      </div>

      <div className="panel kpi-card">
        <div className="kpi-card__label">Delta settlement</div>
        <div className="kpi-card__value">
          {formatSignedMetric(settlementGap, "currency")}
        </div>
        <div className="kpi-card__meta">
          Selisih dana cair marketplace setelah fee dan deduction.
        </div>
      </div>

      <div className="panel kpi-card">
        <div className="kpi-card__label">Status sinkronisasi</div>
        <div className="kpi-card__value">
          {syncState.lastSyncedAt || "Browser mode"}
        </div>
        <div className="kpi-card__meta">
          Delta break-even ROAS TTS - SHP: {formatSignedMetric(roasGap, "ratio")}
        </div>
      </div>
    </section>
  );
}

export function DashboardClient() {
  const { scenarios, updateScenario, resetScenario } = useWorkspace();

  return (
    <div className="page-stack">
      <SummaryCards />

      <div className="two-up">
        <ScenarioPanel
          platform="shopee"
          scenario={scenarios.shopee}
          onChange={(patch) => updateScenario("shopee", patch)}
          onReset={() => resetScenario("shopee")}
        />
        <ScenarioPanel
          platform="tiktok"
          scenario={scenarios.tiktok}
          onChange={(patch) => updateScenario("tiktok", patch)}
          onReset={() => resetScenario("tiktok")}
        />
      </div>

      <ComparisonTable />
    </div>
  );
}
