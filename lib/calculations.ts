import type {
  CashbookComputedRow,
  CashbookEntry,
  CashbookSummary,
  ComparisonMetricRow,
  ComparisonResult,
  ScenarioInput,
  ScenarioResult
} from "@/lib/types";

const safeDivide = (numerator: number, denominator: number) =>
  denominator > 0 ? numerator / denominator : 0;

export function calculateScenario(input: ScenarioInput): ScenarioResult {
  const grossListSales = input.listPricePerUnit * input.qtySold;
  const sellerRevenueBasis = grossListSales - input.sellerDiscountTotal;
  const customerProductPayment =
    grossListSales - input.sellerDiscountTotal - input.platformDiscountTotal;
  const customerCheckoutTotal = customerProductPayment + input.buyerShippingPaid;
  const gmvStyleExclTax = customerCheckoutTotal - input.salesTaxIncluded;
  const adsGrossRevenueProxy = gmvStyleExclTax + input.platformDiscountTotal;
  const feeBase = Math.max(sellerRevenueBasis, 0);

  const adminCommissionFee = feeBase * input.adminFeeRate;
  const servicePromoFee = feeBase * input.servicePromoFeeRate;
  const paymentFee = feeBase * input.paymentFeeRate;
  const preOrderFee = feeBase * input.preOrderFeeRate;
  const totalMarketplaceFees =
    adminCommissionFee +
    servicePromoFee +
    paymentFee +
    preOrderFee +
    input.orderProcessingFee;

  const marketplaceSettlement =
    feeBase -
    totalMarketplaceFees -
    input.refundReturnDeduction -
    input.otherBalanceDeduction;

  const directOperatingCost =
    input.cogsPerUnit * input.qtySold +
    input.packagingCostPerOrder +
    input.pickPackWarehousePerOrder +
    input.shippingSubsidySeller +
    input.otherDirectCostPerOrder;

  const nonAdMarketingCost =
    feeBase * input.affiliateCommissionRate +
    input.liveHostCreatorFeeAllocated +
    input.otherMarketingCostAllocated;

  const operatingProfitBeforeAds =
    marketplaceSettlement - directOperatingCost - nonAdMarketingCost;

  const netProfitAfterAds = operatingProfitBeforeAds - input.adSpendAllocated;
  const netMargin = safeDivide(netProfitAfterAds, feeBase);
  const takeRate = safeDivide(totalMarketplaceFees, feeBase);
  const payoutRate = safeDivide(marketplaceSettlement, feeBase);
  const averageOrderValue =
    input.purchasesAttributed > 0
      ? feeBase / input.purchasesAttributed
      : feeBase;

  const ctr = safeDivide(input.clicks, input.impressions);
  const cpc = safeDivide(input.adSpendAllocated, input.clicks);
  const cpm = safeDivide(input.adSpendAllocated, input.impressions) * 1000;
  const pdpRate = safeDivide(input.pdpViews, input.clicks);
  const atcRate = safeDivide(input.addsToCart, input.pdpViews);
  const checkoutRate = safeDivide(input.checkoutsInitiated, input.addsToCart);
  const cvrClickToPurchase = safeDivide(input.purchasesAttributed, input.clicks);
  const cvrPdpToPurchase = safeDivide(
    input.purchasesAttributed,
    input.pdpViews
  );
  const cpa = safeDivide(input.adSpendAllocated, input.purchasesAttributed);
  const roasSellerRevenue = safeDivide(feeBase, input.adSpendAllocated);
  const roasAdsGrossRevenue = safeDivide(
    adsGrossRevenueProxy,
    input.adSpendAllocated
  );
  const acos = safeDivide(input.adSpendAllocated, feeBase);
  const mer = safeDivide(
    feeBase,
    input.adSpendAllocated + nonAdMarketingCost
  );
  const breakEvenAcos = safeDivide(operatingProfitBeforeAds, feeBase);
  const breakEvenRoas =
    operatingProfitBeforeAds > 0 ? feeBase / operatingProfitBeforeAds : 0;
  const maxCpa = safeDivide(
    operatingProfitBeforeAds,
    input.purchasesAttributed
  );
  const maxCpc = safeDivide(operatingProfitBeforeAds, input.clicks);

  return {
    ...input,
    grossListSales,
    sellerRevenueBasis,
    customerProductPayment,
    customerCheckoutTotal,
    gmvStyleExclTax,
    adsGrossRevenueProxy,
    feeBase,
    adminCommissionFee,
    servicePromoFee,
    paymentFee,
    preOrderFee,
    totalMarketplaceFees,
    marketplaceSettlement,
    directOperatingCost,
    nonAdMarketingCost,
    operatingProfitBeforeAds,
    netProfitAfterAds,
    netMargin,
    takeRate,
    payoutRate,
    averageOrderValue,
    ctr,
    cpc,
    cpm,
    pdpRate,
    atcRate,
    checkoutRate,
    cvrClickToPurchase,
    cvrPdpToPurchase,
    cpa,
    roasSellerRevenue,
    roasAdsGrossRevenue,
    acos,
    mer,
    breakEvenAcos,
    breakEvenRoas,
    maxCpa,
    maxCpc
  };
}

type ComparisonDefinition = {
  key: keyof ScenarioResult;
  label: string;
  note: string;
  format: ComparisonMetricRow["format"];
  winner: "higher" | "lower";
};

const comparisonDefinitions: ComparisonDefinition[] = [
  {
    key: "sellerRevenueBasis",
    label: "Seller revenue basis",
    note: "Lebih tinggi belum tentu lebih untung.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "marketplaceSettlement",
    label: "Marketplace settlement",
    note: "Kas yang paling cepat terasa.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "totalMarketplaceFees",
    label: "Total marketplace fees",
    note: "Bandingkan beban platform.",
    format: "currency",
    winner: "lower"
  },
  {
    key: "directOperatingCost",
    label: "Direct operating cost",
    note: "Sama jika fulfillment sama.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "nonAdMarketingCost",
    label: "Non-ad marketing cost",
    note: "Affiliate / creator cost.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "operatingProfitBeforeAds",
    label: "Operating profit before ads",
    note: "Sisa margin untuk iklan.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "netProfitAfterAds",
    label: "Net profit after ads",
    note: "Angka paling penting.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "netMargin",
    label: "Net margin",
    note: "Profit % terhadap fee base.",
    format: "percent",
    winner: "higher"
  },
  {
    key: "takeRate",
    label: "Take rate",
    note: "Semakin rendah umumnya semakin baik.",
    format: "percent",
    winner: "lower"
  },
  {
    key: "payoutRate",
    label: "Payout rate",
    note: "Semakin tinggi umumnya semakin baik.",
    format: "percent",
    winner: "higher"
  },
  {
    key: "roasSellerRevenue",
    label: "ROAS seller revenue",
    note: "Revenue per ad spend.",
    format: "ratio",
    winner: "higher"
  },
  {
    key: "acos",
    label: "ACOS",
    note: "Semakin rendah umumnya semakin baik.",
    format: "percent",
    winner: "lower"
  },
  {
    key: "breakEvenRoas",
    label: "Break-even ROAS",
    note: "Target minimum saat scale.",
    format: "ratio",
    winner: "lower"
  },
  {
    key: "maxCpa",
    label: "Max CPA",
    note: "Batas biaya order agar impas.",
    format: "currency",
    winner: "higher"
  },
  {
    key: "maxCpc",
    label: "Max CPC",
    note: "Batas biaya klik agar impas.",
    format: "currency",
    winner: "higher"
  }
];

function pickWinner(
  shopeeValue: number,
  tiktokValue: number,
  mode: "higher" | "lower"
) {
  if (shopeeValue === tiktokValue) return "Sama";

  if (mode === "higher") {
    return tiktokValue > shopeeValue ? "TikTok Shop" : "Shopee";
  }

  return tiktokValue < shopeeValue ? "TikTok Shop" : "Shopee";
}

export function buildComparison(
  shopee: ScenarioResult,
  tiktok: ScenarioResult
): ComparisonResult {
  const rows = comparisonDefinitions.map<ComparisonMetricRow>((definition) => {
    const shopeeValue = Number(shopee[definition.key]);
    const tiktokValue = Number(tiktok[definition.key]);

    return {
      key: definition.key,
      label: definition.label,
      shopeeValue,
      tiktokValue,
      delta: tiktokValue - shopeeValue,
      winner: pickWinner(shopeeValue, tiktokValue, definition.winner),
      note: definition.note,
      format: definition.format
    };
  });

  const recommendation =
    tiktok.netProfitAfterAds > shopee.netProfitAfterAds
      ? "Fokus scale TikTok Shop untuk skenario ini."
      : tiktok.netProfitAfterAds < shopee.netProfitAfterAds
        ? "Fokus scale Shopee untuk skenario ini."
        : "Dua platform setara untuk skenario ini.";

  return { rows, recommendation };
}

export function calculateCashbookRow(entry: CashbookEntry): CashbookComputedRow {
  const revenueBasis = entry.qty * entry.listPricePerUnit - entry.sellerDiscount;
  const netProfit =
    revenueBasis -
    entry.feeMarketplace -
    entry.adSpend -
    entry.affiliate -
    entry.hpp -
    entry.packingOps -
    entry.refund;

  return {
    ...entry,
    revenueBasis,
    netProfit,
    margin: safeDivide(netProfit, revenueBasis)
  };
}

export function summarizeCashbook(entries: CashbookEntry[]): CashbookSummary {
  const rows = entries.map(calculateCashbookRow);

  const total = rows.reduce<CashbookSummary>(
    (acc, row) => ({
      qty: acc.qty + row.qty,
      listPricePerUnit: acc.listPricePerUnit + row.listPricePerUnit,
      sellerDiscount: acc.sellerDiscount + row.sellerDiscount,
      platformDiscount: acc.platformDiscount + row.platformDiscount,
      revenueBasis: acc.revenueBasis + row.revenueBasis,
      feeMarketplace: acc.feeMarketplace + row.feeMarketplace,
      adSpend: acc.adSpend + row.adSpend,
      affiliate: acc.affiliate + row.affiliate,
      hpp: acc.hpp + row.hpp,
      packingOps: acc.packingOps + row.packingOps,
      refund: acc.refund + row.refund,
      netProfit: acc.netProfit + row.netProfit,
      margin: 0
    }),
    {
      qty: 0,
      listPricePerUnit: 0,
      sellerDiscount: 0,
      platformDiscount: 0,
      revenueBasis: 0,
      feeMarketplace: 0,
      adSpend: 0,
      affiliate: 0,
      hpp: 0,
      packingOps: 0,
      refund: 0,
      netProfit: 0,
      margin: 0
    }
  );

  total.margin = safeDivide(total.netProfit, total.revenueBasis);
  return total;
}
