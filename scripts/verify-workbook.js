function calculateScenario(input) {
  const safeDivide = (n, d) => (d > 0 ? n / d : 0);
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
  const roasSellerRevenue = safeDivide(feeBase, input.adSpendAllocated);
  const acos = safeDivide(input.adSpendAllocated, feeBase);
  const breakEvenAcos = safeDivide(operatingProfitBeforeAds, feeBase);
  const breakEvenRoas =
    operatingProfitBeforeAds > 0 ? feeBase / operatingProfitBeforeAds : 0;
  const maxCpa = safeDivide(operatingProfitBeforeAds, input.purchasesAttributed);
  const maxCpc = safeDivide(operatingProfitBeforeAds, input.clicks);

  return {
    grossListSales,
    sellerRevenueBasis,
    totalMarketplaceFees,
    marketplaceSettlement,
    operatingProfitBeforeAds,
    netProfitAfterAds,
    netMargin,
    takeRate,
    payoutRate,
    roasSellerRevenue,
    acos,
    breakEvenAcos,
    breakEvenRoas,
    maxCpa,
    maxCpc,
    adsGrossRevenueProxy
  };
}

const defaults = {
  shopee: {
    listPricePerUnit: 100000,
    qtySold: 1,
    sellerDiscountTotal: 10000,
    platformDiscountTotal: 5000,
    buyerShippingPaid: 10000,
    salesTaxIncluded: 0,
    refundReturnDeduction: 0,
    otherBalanceDeduction: 0,
    cogsPerUnit: 50000,
    packagingCostPerOrder: 3000,
    pickPackWarehousePerOrder: 2000,
    shippingSubsidySeller: 0,
    otherDirectCostPerOrder: 0,
    adminFeeRate: 0.08,
    servicePromoFeeRate: 0.03,
    paymentFeeRate: 0,
    preOrderFeeRate: 0,
    orderProcessingFee: 1250,
    affiliateCommissionRate: 0,
    adSpendAllocated: 15000,
    liveHostCreatorFeeAllocated: 0,
    otherMarketingCostAllocated: 0,
    impressions: 5000,
    clicks: 150,
    pdpViews: 120,
    addsToCart: 25,
    checkoutsInitiated: 10,
    purchasesAttributed: 3
  },
  tiktok: {
    listPricePerUnit: 100000,
    qtySold: 1,
    sellerDiscountTotal: 10000,
    platformDiscountTotal: 5000,
    buyerShippingPaid: 10000,
    salesTaxIncluded: 0,
    refundReturnDeduction: 0,
    otherBalanceDeduction: 0,
    cogsPerUnit: 50000,
    packagingCostPerOrder: 3000,
    pickPackWarehousePerOrder: 2000,
    shippingSubsidySeller: 0,
    otherDirectCostPerOrder: 0,
    adminFeeRate: 0.06,
    servicePromoFeeRate: 0,
    paymentFeeRate: 0,
    preOrderFeeRate: 0,
    orderProcessingFee: 1250,
    affiliateCommissionRate: 0,
    adSpendAllocated: 15000,
    liveHostCreatorFeeAllocated: 0,
    otherMarketingCostAllocated: 0,
    impressions: 5000,
    clicks: 150,
    pdpViews: 120,
    addsToCart: 25,
    checkoutsInitiated: 10,
    purchasesAttributed: 3
  }
};

const expected = {
  shopee: {
    sellerRevenueBasis: 90000,
    totalMarketplaceFees: 11150,
    marketplaceSettlement: 78850,
    operatingProfitBeforeAds: 23850,
    netProfitAfterAds: 8850,
    netMargin: 0.09833333333333333,
    takeRate: 0.1238888888888889,
    payoutRate: 0.8761111111111111,
    roasSellerRevenue: 6,
    acos: 0.16666666666666666,
    breakEvenAcos: 0.265,
    breakEvenRoas: 3.7735849056603774,
    maxCpa: 7950,
    maxCpc: 159
  },
  tiktok: {
    sellerRevenueBasis: 90000,
    totalMarketplaceFees: 6650,
    marketplaceSettlement: 83350,
    operatingProfitBeforeAds: 28350,
    netProfitAfterAds: 13350,
    netMargin: 0.14833333333333334,
    takeRate: 0.07388888888888889,
    payoutRate: 0.9261111111111111,
    roasSellerRevenue: 6,
    acos: 0.16666666666666666,
    breakEvenAcos: 0.315,
    breakEvenRoas: 3.1746031746031744,
    maxCpa: 9450,
    maxCpc: 189
  }
};

function approxEqual(a, b) {
  return Math.abs(a - b) < 1e-9;
}

for (const platform of Object.keys(defaults)) {
  const result = calculateScenario(defaults[platform]);
  for (const [key, value] of Object.entries(expected[platform])) {
    if (!approxEqual(result[key], value)) {
      throw new Error(`${platform}.${key} mismatch: got ${result[key]}, expected ${value}`);
    }
  }
}

console.log("Workbook parity checks passed.");
