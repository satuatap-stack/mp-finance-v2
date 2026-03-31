"use client";

import type { ReactNode } from "react";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import {
  WorkspaceProvider,
  useWorkspace
} from "@/components/workspace-provider";

function ShellContent({
  children
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const { syncState, pullRemote, pushRemote, remoteEnabled } = useWorkspace();

  const title = useMemo(() => {
    if (pathname === "/cashbook") {
      return {
        title: "Buku Kas / Transaksi Harian",
        subtitle:
          "Input per order, per hari, atau per SKU lalu lihat laba dan margin terakumulasi."
      };
    }

    if (pathname === "/reference") {
      return {
        title: "Referensi Operasional",
        subtitle:
          "Kamus metrik, chart of accounts, jurnal contoh, dan sumber publik dari workbook."
      };
    }

    return {
      title: "Dashboard Simulasi Marketplace",
      subtitle:
        "Bandingkan profit Shopee vs TikTok Shop, lihat settlement, take rate, ROAS, ACOS, dan titik impas."
    };
  }, [pathname]);

  const syncClass =
    syncState.status === "ready"
      ? "status-pill status-pill--ready"
      : syncState.status === "error"
        ? "status-pill status-pill--error"
        : syncState.status === "syncing"
          ? "status-pill status-pill--syncing"
          : "status-pill";

  return (
    <AppShell>
      <header className="topbar">
        <div className="topbar__inner">
          <div className="topbar__title">{title.title}</div>
          <div className="topbar__subtitle">{title.subtitle}</div>
        </div>

        <div className="topbar__actions">
          <span className={syncClass}>{syncState.message}</span>
          {remoteEnabled ? (
            <>
              <button type="button" className="button button--secondary" onClick={pullRemote}>
                Tarik Supabase
              </button>
              <button type="button" className="button button--primary" onClick={pushRemote}>
                Kirim ke Supabase
              </button>
            </>
          ) : null}
        </div>
      </header>

      <main className="shell-scroll">{children}</main>
    </AppShell>
  );
}

export function RootShell({
  children
}: {
  children: ReactNode;
}) {
  return (
    <WorkspaceProvider>
      <ShellContent>{children}</ShellContent>
    </WorkspaceProvider>
  );
}
