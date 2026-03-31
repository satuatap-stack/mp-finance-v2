"use client";

import { useMemo, useState } from "react";
import { calculateCashbookRow, summarizeCashbook } from "@/lib/calculations";
import { formatMetric } from "@/lib/format";
import { useWorkspace } from "@/components/workspace-provider";
import type { CashbookEntry, PlatformKey } from "@/lib/types";

function makeDraft(): CashbookEntry {
  return {
    id: "",
    txnDate: new Date().toISOString().slice(0, 10),
    platform: "shopee",
    orderRef: "",
    skuNote: "",
    qty: 1,
    listPricePerUnit: 100000,
    sellerDiscount: 10000,
    platformDiscount: 5000,
    feeMarketplace: 0,
    adSpend: 0,
    affiliate: 0,
    hpp: 50000,
    packingOps: 5000,
    refund: 0
  };
}

function downloadCsv(entries: CashbookEntry[]) {
  const header = [
    "Tanggal",
    "Platform",
    "Order ID / Batch",
    "SKU / Catatan",
    "Qty",
    "Harga Asli/Unit",
    "Diskon Seller",
    "Diskon Platform",
    "Revenue Basis",
    "Fee Marketplace",
    "Ad Spend",
    "Affiliate",
    "HPP",
    "Packing+Ops",
    "Refund",
    "Laba Bersih",
    "Margin"
  ];

  const rows = entries.map((entry) => {
    const row = calculateCashbookRow(entry);
    return [
      row.txnDate,
      row.platform,
      row.orderRef,
      row.skuNote,
      row.qty,
      row.listPricePerUnit,
      row.sellerDiscount,
      row.platformDiscount,
      row.revenueBasis,
      row.feeMarketplace,
      row.adSpend,
      row.affiliate,
      row.hpp,
      row.packingOps,
      row.refund,
      row.netProfit,
      row.margin
    ];
  });

  const csv = [header, ...rows]
    .map((line) =>
      line
        .map((cell) => `"${String(cell ?? "").replaceAll('"', '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "buku-kas-marketplace.csv";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function CashbookClient() {
  const { ledger, addLedgerEntry, removeLedgerEntry, setLedger } = useWorkspace();
  const [draft, setDraft] = useState<CashbookEntry>(() => makeDraft());

  const computedDraft = useMemo(() => calculateCashbookRow(draft), [draft]);
  const sortedEntries = useMemo(
    () =>
      [...ledger].sort((left, right) =>
        right.txnDate.localeCompare(left.txnDate)
      ),
    [ledger]
  );
  const summary = useMemo(() => summarizeCashbook(sortedEntries), [sortedEntries]);

  const updateDraft = (
    key: keyof CashbookEntry,
    value: CashbookEntry[keyof CashbookEntry]
  ) => {
    setDraft((current) => ({
      ...current,
      [key]: value
    }));
  };

  const addEntry = () => {
    addLedgerEntry({
      ...draft,
      id: crypto.randomUUID()
    });
    setDraft(makeDraft());
  };

  const loadSample = (platform: PlatformKey) => {
    setDraft((current) => ({
      ...current,
      platform,
      feeMarketplace: platform === "shopee" ? 11150 : 6650,
      adSpend: 15000,
      affiliate: 0,
      refund: 0
    }));
  };

  const clearAll = () => {
    setLedger([]);
  };

  return (
    <div className="page-stack">
      <section className="summary-grid">
        <div className="panel kpi-card kpi-card--brand">
          <div className="kpi-card__label">Revenue basis total</div>
          <div className="kpi-card__value">
            {formatMetric(summary.revenueBasis, "currency")}
          </div>
          <div className="kpi-card__meta">
            Menjumlah sheet Buku_Kas versi aplikasi.
          </div>
        </div>
        <div className="panel kpi-card">
          <div className="kpi-card__label">Net profit total</div>
          <div className="kpi-card__value">
            {formatMetric(summary.netProfit, "currency")}
          </div>
          <div className="kpi-card__meta">
            Setelah fee marketplace, ad spend, affiliate, HPP, packing, refund.
          </div>
        </div>
        <div className="panel kpi-card">
          <div className="kpi-card__label">Margin total</div>
          <div className="kpi-card__value">
            {formatMetric(summary.margin, "percent")}
          </div>
          <div className="kpi-card__meta">
            Margin bersih terhadap revenue basis total.
          </div>
        </div>
        <div className="panel kpi-card">
          <div className="kpi-card__label">Baris transaksi</div>
          <div className="kpi-card__value">
            {formatMetric(sortedEntries.length, "number")}
          </div>
          <div className="kpi-card__meta">
            Bisa diisi per order, per hari, atau per SKU agar tetap ringan.
          </div>
        </div>
      </section>

      <div className="inline-grid inline-grid--ledger">
        <section className="panel">
          <div className="panel__header">
            <div className="panel__title">Input transaksi</div>
            <div className="panel__subtitle">
              Struktur mengikuti sheet Buku_Kas. Revenue basis, laba bersih, dan
              margin dihitung otomatis.
            </div>
          </div>
          <div className="panel__body">
            <div className="form-grid form-grid--two">
              <label className="field-card">
                <span className="field-card__label">Tanggal</span>
                <input
                  type="date"
                  value={draft.txnDate}
                  onChange={(event) => updateDraft("txnDate", event.target.value)}
                />
              </label>

              <label className="field-card">
                <span className="field-card__label">Platform</span>
                <select
                  value={draft.platform}
                  onChange={(event) =>
                    updateDraft("platform", event.target.value as PlatformKey)
                  }
                >
                  <option value="shopee">Shopee</option>
                  <option value="tiktok">TikTok Shop</option>
                </select>
              </label>

              <label className="field-card">
                <span className="field-card__label">Order ID / Batch</span>
                <input
                  value={draft.orderRef}
                  onChange={(event) => updateDraft("orderRef", event.target.value)}
                  placeholder="ORD-001 / batch live 31-03"
                />
              </label>

              <label className="field-card">
                <span className="field-card__label">SKU / Catatan</span>
                <input
                  value={draft.skuNote}
                  onChange={(event) => updateDraft("skuNote", event.target.value)}
                  placeholder="SKU-123 / ringkas produk"
                />
              </label>

              {[
                ["qty", "Qty"],
                ["listPricePerUnit", "Harga Asli/Unit"],
                ["sellerDiscount", "Diskon Seller"],
                ["platformDiscount", "Diskon Platform"],
                ["feeMarketplace", "Fee Marketplace"],
                ["adSpend", "Ad Spend"],
                ["affiliate", "Affiliate"],
                ["hpp", "HPP"],
                ["packingOps", "Packing+Ops"],
                ["refund", "Refund"]
              ].map(([key, label]) => (
                <label key={key} className="field-card">
                  <span className="field-card__label">{label}</span>
                  <input
                    type="number"
                    value={draft[key as keyof CashbookEntry] as number}
                    onChange={(event) =>
                      updateDraft(
                        key as keyof CashbookEntry,
                        Number(event.target.value || 0)
                      )
                    }
                  />
                </label>
              ))}
            </div>

            <div className="toolbar-row" style={{ marginTop: "0.9rem", gap: "0.6rem" }}>
              <button type="button" className="button button--primary" onClick={addEntry}>
                Tambah ke buku kas
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => loadSample("shopee")}
              >
                Isi contoh Shopee
              </button>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => loadSample("tiktok")}
              >
                Isi contoh TikTok Shop
              </button>
            </div>

            <div className="metrics-grid" style={{ marginTop: "0.9rem" }}>
              <div className="metric-box">
                <div className="metric-box__title">
                  <span>Preview hitungan baris</span>
                </div>
                <div className="metric-list">
                  <div className="metric-row">
                    <div className="metric-row__label">Revenue basis</div>
                    <div className="metric-row__value">
                      {formatMetric(computedDraft.revenueBasis, "currency")}
                    </div>
                    <div className="metric-row__hint">
                      Qty × Harga Asli - Diskon Seller
                    </div>
                  </div>
                  <div className="metric-row">
                    <div className="metric-row__label">Laba bersih</div>
                    <div
                      className={`metric-row__value ${
                        computedDraft.netProfit < 0
                          ? "metric-row__value--negative"
                          : "metric-row__value--positive"
                      }`}
                    >
                      {formatMetric(computedDraft.netProfit, "currency")}
                    </div>
                    <div className="metric-row__hint">
                      Revenue basis - fee - ads - affiliate - HPP - packing - refund
                    </div>
                  </div>
                  <div className="metric-row">
                    <div className="metric-row__label">Margin</div>
                    <div className="metric-row__value">
                      {formatMetric(computedDraft.margin, "percent")}
                    </div>
                    <div className="metric-row__hint">
                      Net profit ÷ revenue basis
                    </div>
                  </div>
                </div>
              </div>

              <div className="metric-box">
                <div className="metric-box__title">
                  <span>Tips operasional</span>
                </div>
                <div className="note-grid">
                  <div className="note-item">
                    <strong>Input fleksibel</strong>
                    <span>
                      Kalau order sangat banyak, isi per hari per platform atau per
                      SKU agar tetap cepat.
                    </span>
                  </div>
                  <div className="note-item">
                    <strong>Fokus minimal</strong>
                    <span>
                      Fee marketplace, HPP, packing/ops, refund, dan ads harus
                      selalu masuk agar margin tidak bias.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel__header">
            <div className="panel__title">Ringkasan total</div>
            <div className="panel__subtitle">
              Menyamakan total baris seperti row TOTAL pada workbook.
            </div>
          </div>
          <div className="panel__body">
            <div className="metric-list">
              {[
                ["Qty", summary.qty, "number"],
                ["Revenue Basis", summary.revenueBasis, "currency"],
                ["Fee Marketplace", summary.feeMarketplace, "currency"],
                ["Ad Spend", summary.adSpend, "currency"],
                ["Affiliate", summary.affiliate, "currency"],
                ["HPP", summary.hpp, "currency"],
                ["Packing+Ops", summary.packingOps, "currency"],
                ["Refund", summary.refund, "currency"],
                ["Laba Bersih", summary.netProfit, "currency"],
                ["Margin", summary.margin, "percent"]
              ].map(([label, value, format]) => (
                <div key={label} className="metric-row">
                  <div className="metric-row__label">{label}</div>
                  <div className="metric-row__value">
                    {formatMetric(value as number, format as "currency" | "percent" | "number" | "ratio")}
                  </div>
                </div>
              ))}
            </div>

            <div className="toolbar-row" style={{ marginTop: "0.9rem", gap: "0.6rem" }}>
              <button
                type="button"
                className="button button--secondary"
                onClick={() => downloadCsv(sortedEntries)}
                disabled={sortedEntries.length === 0}
              >
                Export CSV
              </button>
              <button
                type="button"
                className="button button--danger"
                onClick={clearAll}
                disabled={sortedEntries.length === 0}
              >
                Kosongkan buku kas
              </button>
            </div>
          </div>
        </section>
      </div>

      <section className="panel">
        <div className="panel__header">
          <div className="panel__title">Tabel buku kas</div>
          <div className="panel__subtitle">
            Baris paling atas adalah transaksi terbaru. Semua hitungan mengikuti
            logika workbook.
          </div>
        </div>

        <div className="panel__body">
          {sortedEntries.length === 0 ? (
            <div className="empty-state">
              <strong>Belum ada transaksi.</strong>
              <span>Tambahkan baris pertama untuk mulai memantau margin harian.</span>
            </div>
          ) : (
            <div className="table-scroll table-scroll--tall">
              <table>
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Platform</th>
                    <th>Order ID / Batch</th>
                    <th>SKU / Catatan</th>
                    <th>Qty</th>
                    <th>Harga Asli/Unit</th>
                    <th>Diskon Seller</th>
                    <th>Diskon Platform</th>
                    <th>Revenue Basis</th>
                    <th>Fee Marketplace</th>
                    <th>Ad Spend</th>
                    <th>Affiliate</th>
                    <th>HPP</th>
                    <th>Packing+Ops</th>
                    <th>Refund</th>
                    <th>Laba Bersih</th>
                    <th>Margin</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedEntries.map((entry) => {
                    const row = calculateCashbookRow(entry);
                    return (
                      <tr key={entry.id}>
                        <td>{row.txnDate}</td>
                        <td>{row.platform === "shopee" ? "Shopee" : "TikTok Shop"}</td>
                        <td>{row.orderRef || "-"}</td>
                        <td>{row.skuNote || "-"}</td>
                        <td>{formatMetric(row.qty, "number")}</td>
                        <td>{formatMetric(row.listPricePerUnit, "currency")}</td>
                        <td>{formatMetric(row.sellerDiscount, "currency")}</td>
                        <td>{formatMetric(row.platformDiscount, "currency")}</td>
                        <td>{formatMetric(row.revenueBasis, "currency")}</td>
                        <td>{formatMetric(row.feeMarketplace, "currency")}</td>
                        <td>{formatMetric(row.adSpend, "currency")}</td>
                        <td>{formatMetric(row.affiliate, "currency")}</td>
                        <td>{formatMetric(row.hpp, "currency")}</td>
                        <td>{formatMetric(row.packingOps, "currency")}</td>
                        <td>{formatMetric(row.refund, "currency")}</td>
                        <td
                          className={
                            row.netProfit < 0 ? "delta delta--negative" : "delta delta--positive"
                          }
                        >
                          {formatMetric(row.netProfit, "currency")}
                        </td>
                        <td>{formatMetric(row.margin, "percent")}</td>
                        <td>
                          <button
                            type="button"
                            className="button button--secondary"
                            onClick={() => removeLedgerEntry(entry.id)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    );
                  })}

                  <tr className="total-row">
                    <td colSpan={4}>TOTAL</td>
                    <td>{formatMetric(summary.qty, "number")}</td>
                    <td>{formatMetric(summary.listPricePerUnit, "currency")}</td>
                    <td>{formatMetric(summary.sellerDiscount, "currency")}</td>
                    <td>{formatMetric(summary.platformDiscount, "currency")}</td>
                    <td>{formatMetric(summary.revenueBasis, "currency")}</td>
                    <td>{formatMetric(summary.feeMarketplace, "currency")}</td>
                    <td>{formatMetric(summary.adSpend, "currency")}</td>
                    <td>{formatMetric(summary.affiliate, "currency")}</td>
                    <td>{formatMetric(summary.hpp, "currency")}</td>
                    <td>{formatMetric(summary.packingOps, "currency")}</td>
                    <td>{formatMetric(summary.refund, "currency")}</td>
                    <td>{formatMetric(summary.netProfit, "currency")}</td>
                    <td>{formatMetric(summary.margin, "percent")}</td>
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
