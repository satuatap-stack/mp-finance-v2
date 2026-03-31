"use client";

import { useMemo, useState } from "react";
import {
  CHART_OF_ACCOUNTS,
  GLOSSARY,
  JOURNAL_EXAMPLE,
  PUBLIC_SOURCES,
  QUICK_GUIDE
} from "@/lib/workbook-data";

function matchQuery(record: Record<string, unknown>, query: string) {
  const haystack = Object.values(record)
    .map((value) => String(value ?? "").toLowerCase())
    .join(" ");

  return haystack.includes(query.toLowerCase());
}

export function ReferenceCenter() {
  const [query, setQuery] = useState("");

  const glossary = useMemo(
    () => GLOSSARY.filter((item) => matchQuery(item as Record<string, unknown>, query)),
    [query]
  );
  const coa = useMemo(
    () =>
      CHART_OF_ACCOUNTS.filter((item) =>
        matchQuery(item as Record<string, unknown>, query)
      ),
    [query]
  );
  const journal = useMemo(
    () =>
      JOURNAL_EXAMPLE.filter((item) =>
        matchQuery(item as Record<string, unknown>, query)
      ),
    [query]
  );
  const sources = useMemo(
    () =>
      PUBLIC_SOURCES.filter((item) =>
        matchQuery(item as Record<string, unknown>, query)
      ),
    [query]
  );

  return (
    <div className="page-stack">
      <section className="panel">
        <div className="panel__body">
          <div className="toolbar-row">
            <div>
              <div className="panel__title">Petunjuk cepat dari workbook</div>
              <div className="panel__subtitle">
                Bagian ini memindahkan README, Kamus_Metrik, COA, Jurnal_Contoh,
                dan Sumber ke tampilan aplikasi.
              </div>
            </div>
            <input
              className="search-input"
              placeholder="Cari istilah, akun, atau sumber..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <div className="two-up" style={{ marginTop: "0.95rem" }}>
            <div className="form-section">
              <div className="form-section__title">
                <span>Petunjuk cepat</span>
                <span className="small-muted">README</span>
              </div>
              <div className="note-grid">
                {QUICK_GUIDE.map((row, index) => (
                  <div key={`${row[0]}-${index}`} className="note-item">
                    <strong>{row[0] || "Catatan"}</strong>
                    <span>{row[2] || row[1]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-section">
              <div className="form-section__title">
                <span>Arah logika workbook</span>
                <span className="small-muted">Ringkas</span>
              </div>
              <div className="callout">
                <strong>Urutan evaluasi</strong>
                Harga jual → diskon seller/platform → customer payment / GMV →
                fee marketplace → settlement → biaya langsung → marketing → laba.
              </div>
              <div className="callout">
                <strong>KPI scale iklan</strong>
                Fokus pada contribution before ads, break-even ACOS, break-even
                ROAS, max CPA, dan max CPC.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="reference-grid">
        <section className="panel">
          <div className="panel__header">
            <div className="panel__title">Kamus metrik</div>
            <div className="panel__subtitle">
              Daftar istilah yang memengaruhi harga, settlement, dan profit.
            </div>
          </div>
          <div className="panel__body">
            <div className="table-scroll table-scroll--tall">
              <table>
                <thead>
                  <tr>
                    <th>Kelompok</th>
                    <th>Istilah</th>
                    <th>Arti singkat</th>
                    <th>Rumus / cara baca</th>
                    <th>Kenapa penting</th>
                  </tr>
                </thead>
                <tbody>
                  {glossary.map((item) => (
                    <tr key={item.term}>
                      <td>{item.group}</td>
                      <td>{item.term}</td>
                      <td>{item.meaning}</td>
                      <td>{item.formula}</td>
                      <td>{item.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <div className="page-stack">
          <section className="panel">
            <div className="panel__header">
              <div className="panel__title">Chart of accounts</div>
              <div className="panel__subtitle">
                Struktur akun sederhana untuk cash basis atau accrual ringan.
              </div>
            </div>
            <div className="panel__body">
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Kode</th>
                      <th>Nama akun</th>
                      <th>Kelompok</th>
                      <th>Fungsi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coa.map((item) => (
                      <tr key={item.code}>
                        <td>{item.code}</td>
                        <td>{item.name}</td>
                        <td>{item.group}</td>
                        <td>{item.function}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel__header">
              <div className="panel__title">Jurnal contoh</div>
              <div className="panel__subtitle">
                Template sederhana untuk seller marketplace.
              </div>
            </div>
            <div className="panel__body">
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Akun</th>
                      <th>Ref</th>
                      <th>Debit (Rp)</th>
                      <th>Kredit (Rp)</th>
                      <th>Keterangan</th>
                      <th>Tahap</th>
                    </tr>
                  </thead>
                  <tbody>
                    {journal.map((item, index) => (
                      <tr key={`${item.account}-${index}`}>
                        <td>{item.date}</td>
                        <td>{item.account}</td>
                        <td>{item.ref || "-"}</td>
                        <td>{item.debit || "-"}</td>
                        <td>{item.credit || "-"}</td>
                        <td>{item.description}</td>
                        <td>{item.stage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="panel">
            <div className="panel__header">
              <div className="panel__title">Sumber publik</div>
              <div className="panel__subtitle">
                Disalin dari sheet Sumber. Seller Center tetap menjadi sumber
                final untuk rate yang dipakai.
              </div>
            </div>
            <div className="panel__body">
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Platform</th>
                      <th>Topik</th>
                      <th>URL</th>
                      <th>Catatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sources.map((item) => (
                      <tr key={item.no}>
                        <td>{item.no}</td>
                        <td>{item.platform}</td>
                        <td>{item.topic}</td>
                        <td>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: "var(--accent)" }}
                          >
                            {item.url}
                          </a>
                        </td>
                        <td>{item.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
