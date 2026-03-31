"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/",
    label: "Dashboard",
    hint: "Simulator, KPI, perbandingan",
    icon: "◫"
  },
  {
    href: "/cashbook",
    label: "Buku Kas",
    hint: "Transaksi, laba, margin",
    icon: "≣"
  },
  {
    href: "/reference",
    label: "Referensi",
    hint: "Kamus metrik, COA, sumber",
    icon: "◎"
  }
];

export function AppShell({
  children
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="app-frame">
      <aside className="sidebar">
        <div className="sidebar__brand">
          <div className="brand-badge">
            <span className="brand-mark">MF</span>
            Finance OS
          </div>

          <div className="sidebar__title">
            <strong>Marketplace Control Center</strong>
            <span>
              Versi aplikasi dari workbook Shopee + TikTok Shop, dibuat ringkas,
              padat, dan siap deploy.
            </span>
          </div>
        </div>

        <div className="sidebar__meta">
          <div>
            <strong>Tujuan utama</strong>
            <div className="small-muted">
              Harga, fee, settlement, iklan, dan laba bisa dicek dalam satu
              alur.
            </div>
          </div>
          <div>
            <strong>Layout</strong>
            <div className="small-muted">
              Font kecil tapi nyaman, area kerja padat, dan ruang kosong
              dimanfaatkan.
            </div>
          </div>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "nav-link--active" : ""}`}
              >
                <span aria-hidden>{item.icon}</span>
                <span className="nav-link__copy">
                  <span className="nav-link__label">{item.label}</span>
                  <span className="nav-link__hint">{item.hint}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="sidebar__footer">
          Workbook asal dipecah menjadi 3 area kerja inti:
          <br />
          simulator platform, buku kas, dan referensi operasional.
        </div>
      </aside>

      <div className="main-area">{children}</div>
    </div>
  );
}
