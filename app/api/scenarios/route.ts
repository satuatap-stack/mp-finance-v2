import { NextResponse } from "next/server";
import { createSupabaseAdmin, getWorkspaceSlug } from "@/lib/supabase-admin";
import { DEFAULT_SCENARIOS } from "@/lib/workbook-data";
import type { PlatformKey, ScenarioInput } from "@/lib/types";

export const runtime = "nodejs";

export async function GET() {
  const supabase = createSupabaseAdmin();

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi." },
      { status: 501 }
    );
  }

  const workspaceSlug = getWorkspaceSlug();
  const { data, error } = await supabase
    .from("saved_scenarios")
    .select("platform, payload")
    .eq("workspace_slug", workspaceSlug);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const scenarios = {
    ...DEFAULT_SCENARIOS
  } satisfies Record<PlatformKey, ScenarioInput>;

  for (const row of data ?? []) {
    const platform = row.platform as PlatformKey;
    scenarios[platform] = row.payload as ScenarioInput;
  }

  return NextResponse.json({ scenarios });
}

export async function POST(request: Request) {
  const supabase = createSupabaseAdmin();

  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase belum dikonfigurasi." },
      { status: 501 }
    );
  }

  const body = (await request.json()) as {
    scenarios?: Record<PlatformKey, ScenarioInput>;
  };

  if (!body.scenarios) {
    return NextResponse.json(
      { error: "Payload scenarios wajib ada." },
      { status: 400 }
    );
  }

  const workspaceSlug = getWorkspaceSlug();
  const rows = Object.entries(body.scenarios).map(([platform, payload]) => ({
    workspace_slug: workspaceSlug,
    platform,
    name: `${platform}-default`,
    payload,
    updated_at: new Date().toISOString()
  }));

  const { error } = await supabase
    .from("saved_scenarios")
    .upsert(rows, {
      onConflict: "workspace_slug,platform"
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
