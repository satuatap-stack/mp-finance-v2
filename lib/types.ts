export type PlatformKey = "shopee" | "tiktok";

export type ScenarioInput = {
  listPricePerUnit: number;
  qtySold: number;
  sellerDiscountTotal: number;
  platformDiscountTotal: number;
  buyerShippingPaid: number;
  salesTaxIncluded: number;
  refundReturnDeduction: number;
  otherBalanceDeduction: number;
  cogsPerUnit: number;
  packagingCostPerOrder: number;
  pickPackWarehousePerOrder: number;
  shippingSubsidySeller: number;
  otherDirectCostPerOrder: number;
  adminFeeRate: number;
  servicePromoFeeRate: number;
  paymentFeeRate: number;
  preOrderFeeRate: number;
  orderProcessingFee: number;
  affiliateCommissionRate: number;
  adSpendAllocated: number;
  liveHostCreatorFeeAllocated: number;
  otherMarketingCostAllocated: number;
  impressions: number;
  clicks: number;
  pdpViews: number;
  addsToCart: number;
  checkoutsInitiated: number;
  purchasesAttributed: number;
};

export type ScenarioResult = ScenarioInput & {
  grossListSales: number;
  sellerRevenueBasis: number;
  customerProductPayment: number;
  customerCheckoutTotal: number;
  gmvStyleExclTax: number;
  adsGrossRevenueProxy: number;
  feeBase: number;
  adminCommissionFee: number;
  servicePromoFee: number;
  paymentFee: number;
  preOrderFee: number;
  totalMarketplaceFees: number;
  marketplaceSettlement: number;
  directOperatingCost: number;
  nonAdMarketingCost: number;
  operatingProfitBeforeAds: number;
  netProfitAfterAds: number;
  netMargin: number;
  takeRate: number;
  payoutRate: number;
  averageOrderValue: number;
  ctr: number;
  cpc: number;
  cpm: number;
  pdpRate: number;
  atcRate: number;
  checkoutRate: number;
  cvrClickToPurchase: number;
  cvrPdpToPurchase: number;
  cpa: number;
  roasSellerRevenue: number;
  roasAdsGrossRevenue: number;
  acos: number;
  mer: number;
  breakEvenAcos: number;
  breakEvenRoas: number;
  maxCpa: number;
  maxCpc: number;
};

export type ComparisonMetricRow = {
  key: string;
  label: string;
  shopeeValue: number;
  tiktokValue: number;
  delta: number;
  winner: string;
  note: string;
  format: "currency" | "percent" | "ratio" | "number";
};

export type ComparisonResult = {
  rows: ComparisonMetricRow[];
  recommendation: string;
};

export type CashbookEntry = {
  id: string;
  txnDate: string;
  platform: PlatformKey;
  orderRef: string;
  skuNote: string;
  qty: number;
  listPricePerUnit: number;
  sellerDiscount: number;
  platformDiscount: number;
  feeMarketplace: number;
  adSpend: number;
  affiliate: number;
  hpp: number;
  packingOps: number;
  refund: number;
};

export type CashbookComputedRow = CashbookEntry & {
  revenueBasis: number;
  netProfit: number;
  margin: number;
};

export type CashbookSummary = {
  qty: number;
  listPricePerUnit: number;
  sellerDiscount: number;
  platformDiscount: number;
  revenueBasis: number;
  feeMarketplace: number;
  adSpend: number;
  affiliate: number;
  hpp: number;
  packingOps: number;
  refund: number;
  netProfit: number;
  margin: number;
};

export type SyncState = {
  status: "idle" | "ready" | "syncing" | "error" | "disabled";
  message: string;
  lastSyncedAt?: string;
};
