"use client";

import type { ReactNode } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import {
  DEFAULT_SCENARIOS
} from "@/lib/workbook-data";
import {
  readStorage,
  STORAGE_KEYS,
  writeStorage
} from "@/lib/storage";
import type {
  CashbookEntry,
  PlatformKey,
  ScenarioInput,
  SyncState
} from "@/lib/types";

type WorkspaceContextValue = {
  scenarios: Record<PlatformKey, ScenarioInput>;
  ledger: CashbookEntry[];
  syncState: SyncState;
  remoteEnabled: boolean;
  updateScenario: (platform: PlatformKey, patch: Partial<ScenarioInput>) => void;
  resetScenario: (platform: PlatformKey) => void;
  setLedger: (entries: CashbookEntry[]) => void;
  addLedgerEntry: (entry: CashbookEntry) => void;
  removeLedgerEntry: (id: string) => void;
  pullRemote: () => Promise<void>;
  pushRemote: () => Promise<void>;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function deepCloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_SCENARIOS)) as Record<
    PlatformKey,
    ScenarioInput
  >;
}

export function WorkspaceProvider({
  children
}: {
  children: ReactNode;
}) {
  const remoteEnabled = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);

  const [scenarios, setScenarios] = useState<Record<PlatformKey, ScenarioInput>>(
    () => deepCloneDefaults()
  );
  const [ledger, setLedgerState] = useState<CashbookEntry[]>([]);
  const [syncState, setSyncState] = useState<SyncState>(() => ({
    status: remoteEnabled ? "idle" : "disabled",
    message: remoteEnabled
      ? "Supabase tersedia. Anda bisa tarik / kirim data."
      : "Supabase belum dihubungkan. Data disimpan di browser."
  }));

  useEffect(() => {
    const storedScenarios = readStorage<Record<PlatformKey, ScenarioInput>>(
      STORAGE_KEYS.scenarios,
      deepCloneDefaults()
    );
    const storedLedger = readStorage<CashbookEntry[]>(STORAGE_KEYS.cashbook, []);
    setScenarios(storedScenarios);
    setLedgerState(storedLedger);
  }, []);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.scenarios, scenarios);
  }, [scenarios]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cashbook, ledger);
  }, [ledger]);

  const updateScenario = (platform: PlatformKey, patch: Partial<ScenarioInput>) =>
    setScenarios((current) => ({
      ...current,
      [platform]: {
        ...current[platform],
        ...patch
      }
    }));

  const resetScenario = (platform: PlatformKey) =>
    setScenarios((current) => ({
      ...current,
      [platform]: JSON.parse(
        JSON.stringify(DEFAULT_SCENARIOS[platform])
      ) as ScenarioInput
    }));

  const setLedger = (entries: CashbookEntry[]) => setLedgerState(entries);

  const addLedgerEntry = (entry: CashbookEntry) =>
    setLedgerState((current) => [entry, ...current]);

  const removeLedgerEntry = (id: string) =>
    setLedgerState((current) => current.filter((entry) => entry.id !== id));

  async function pullRemote() {
    if (!remoteEnabled) {
      setSyncState({
        status: "disabled",
        message: "Supabase belum dikonfigurasi."
      });
      return;
    }

    setSyncState({
      status: "syncing",
      message: "Mengambil data dari Supabase..."
    });

    try {
      const [scenariosResponse, ledgerResponse] = await Promise.all([
        fetch("/api/scenarios", { cache: "no-store" }),
        fetch("/api/ledger", { cache: "no-store" })
      ]);

      if (!scenariosResponse.ok || !ledgerResponse.ok) {
        throw new Error("Gagal mengambil data remote.");
      }

      const scenariosPayload = (await scenariosResponse.json()) as {
        scenarios: Record<PlatformKey, ScenarioInput>;
      };
      const ledgerPayload = (await ledgerResponse.json()) as {
        entries: CashbookEntry[];
      };

      if (scenariosPayload.scenarios) {
        setScenarios(scenariosPayload.scenarios);
      }

      if (Array.isArray(ledgerPayload.entries)) {
        setLedgerState(ledgerPayload.entries);
      }

      const timestamp = new Date().toLocaleString("id-ID");
      setSyncState({
        status: "ready",
        message: "Data Supabase berhasil ditarik.",
        lastSyncedAt: timestamp
      });
    } catch (error) {
      setSyncState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Gagal mengambil data dari Supabase."
      });
    }
  }

  async function pushRemote() {
    if (!remoteEnabled) {
      setSyncState({
        status: "disabled",
        message: "Supabase belum dikonfigurasi."
      });
      return;
    }

    setSyncState({
      status: "syncing",
      message: "Mengirim perubahan ke Supabase..."
    });

    try {
      const [scenarioResponse, ledgerResponse] = await Promise.all([
        fetch("/api/scenarios", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ scenarios })
        }),
        fetch("/api/ledger", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ entries: ledger })
        })
      ]);

      if (!scenarioResponse.ok || !ledgerResponse.ok) {
        throw new Error("Gagal menyimpan data remote.");
      }

      const timestamp = new Date().toLocaleString("id-ID");
      setSyncState({
        status: "ready",
        message: "Perubahan berhasil dikirim ke Supabase.",
        lastSyncedAt: timestamp
      });
    } catch (error) {
      setSyncState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Gagal mengirim perubahan ke Supabase."
      });
    }
  }

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      scenarios,
      ledger,
      syncState,
      remoteEnabled,
      updateScenario,
      resetScenario,
      setLedger,
      addLedgerEntry,
      removeLedgerEntry,
      pullRemote,
      pushRemote
    }),
    [ledger, remoteEnabled, scenarios, syncState]
  );

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error("useWorkspace harus dipakai di dalam WorkspaceProvider.");
  }

  return context;
}
