import { NextResponse } from "next/server";
import { createSupabaseAdmin, getWorkspaceSlug } from "@/lib/supabase-admin";
import type { CashbookEntry } from "@/lib/types";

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
    .from("cash_ledger_entries")
    .select("*")
    .eq("workspace_slug", workspaceSlug)
    .order("txn_date", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const entries = (data ?? []).map<CashbookEntry>((row: Record<string, any>) => ({
    id: row.id,
    txnDate: row.txn_date,
    platform: row.platform,
    orderRef: row.order_ref ?? "",
    skuNote: row.sku_note ?? "",
    qty: row.qty,
    listPricePerUnit: row.list_price_per_unit,
    sellerDiscount: row.seller_discount,
    platformDiscount: row.platform_discount,
    feeMarketplace: row.fee_marketplace,
    adSpend: row.ad_spend,
    affiliate: row.affiliate,
    hpp: row.hpp,
    packingOps: row.packing_ops,
    refund: row.refund
  }));

  return NextResponse.json({ entries });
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
    entries?: CashbookEntry[];
  };

  if (!Array.isArray(body.entries)) {
    return NextResponse.json(
      { error: "Payload entries wajib berupa array." },
      { status: 400 }
    );
  }

  const workspaceSlug = getWorkspaceSlug();
  const { error: deleteError } = await supabase
    .from("cash_ledger_entries")
    .delete()
    .eq("workspace_slug", workspaceSlug);

  if (deleteError) {
    return NextResponse.json({ error: deleteError.message }, { status: 500 });
  }

  if (body.entries.length === 0) {
    return NextResponse.json({ ok: true });
  }

  const rows = body.entries.map((entry) => ({
    id: entry.id,
    workspace_slug: workspaceSlug,
    txn_date: entry.txnDate,
    platform: entry.platform,
    order_ref: entry.orderRef,
    sku_note: entry.skuNote,
    qty: entry.qty,
    list_price_per_unit: entry.listPricePerUnit,
    seller_discount: entry.sellerDiscount,
    platform_discount: entry.platformDiscount,
    fee_marketplace: entry.feeMarketplace,
    ad_spend: entry.adSpend,
    affiliate: entry.affiliate,
    hpp: entry.hpp,
    packing_ops: entry.packingOps,
    refund: entry.refund
  }));

  const { error } = await supabase.from("cash_ledger_entries").insert(rows);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
