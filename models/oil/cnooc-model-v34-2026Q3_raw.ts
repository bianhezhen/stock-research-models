// CNOOC Investment OS Model v34 — Backfilled with 2026 Q3 / 9M Official HKEXnews Actuals (2026-11-28)
export type HalfYearRecord = {
  period: string; half: "H1" | "H2"; derived: boolean; brent: number; oilMmBbl: number; gasBcf: number;
  productionMmboe: number; realizedOil: number; realizedGas: number; salesRmbBn: number;
  reportedProfitRmbBn: number; adjustedProfitRmbBn: number; nonRecurringRmbBn: number;
  taxesOtherRmbBn: number; specialOilGainLevyRmbBn: number; allInCostPerBoe: number; source: string;
};

export type PnlRecord = HalfYearRecord & {
  marketingRevenueRmbBn: number; otherRevenueRmbBn: number; operatingExpensesRmbBn: number;
  explorationRmbBn: number; ddaRmbBn: number; impairmentAndEclRmbBn: number;
  crudePurchasesRmbBn: number; sgaRmbBn: number; otherExpensesRmbBn: number;
  operatingProfitRmbBn: number; belowLineNetRmbBn: number; profitBeforeTaxRmbBn: number;
  incomeTaxRmbBn: number; nciRmbBn: number;
};

// H2 additive fields are FY minus H1. H2 Brent is day-weighted and realised
// prices are sales-volume-weighted, so every row is a non-overlapping sample.
export const history: HalfYearRecord[] = [
  { period: "2022H1", half: "H1", derived: false, brent: 104.9, oilMmBbl: 240.5, gasBcf: 374.7, productionMmboe: 304.8, realizedOil: 103.85, realizedGas: 8.07, salesRmbBn: 176.681, reportedProfitRmbBn: 71.887, adjustedProfitRmbBn: 70.910, nonRecurringRmbBn: 0.977, taxesOtherRmbBn: 9.220, specialOilGainLevyRmbBn: 14.778, allInCostPerBoe: 30.32, source: "https://www.cnoocltd.com/english/investorrelations/reports/interimreport/202409/P020240925659845204909.pdf" },
  { period: "2022H2", half: "H2", derived: true, brent: 93.20, oilMmBbl: 249.43, gasBcf: 403.49, productionMmboe: 319.0, realizedOil: 89.54, realizedGas: 9.05, salesRmbBn: 176.275, reportedProfitRmbBn: 69.813, adjustedProfitRmbBn: 69.340, nonRecurringRmbBn: 0.473, taxesOtherRmbBn: 9.558, specialOilGainLevyRmbBn: 9.436, allInCostPerBoe: 30.46, source: "https://www.cnoocltd.com/english/investorrelations/reports/annualreport/202409/P020240925659649817016.pdf" },
  { period: "2023H1", half: "H1", derived: false, brent: 79.9, oilMmBbl: 260.4, gasBcf: 415.5, productionMmboe: 331.8, realizedOil: 73.57, realizedGas: 8.12, salesRmbBn: 151.686, reportedProfitRmbBn: 63.761, adjustedProfitRmbBn: 62.324, nonRecurringRmbBn: 1.437, taxesOtherRmbBn: 8.369, specialOilGainLevyRmbBn: 3.052, allInCostPerBoe: 28.17, source: "https://www.cnoocltd.com/english/investorrelations/reports/interimreport/202409/P020240925659865775287.pdf" },
  { period: "2023H2", half: "H2", derived: true, brent: 84.46, oilMmBbl: 269.09, gasBcf: 449.15, productionMmboe: 346.2, realizedOil: 82.25, realizedGas: 7.85, salesRmbBn: 176.181, reportedProfitRmbBn: 60.082, adjustedProfitRmbBn: 62.864, nonRecurringRmbBn: -2.782, taxesOtherRmbBn: 15.962, specialOilGainLevyRmbBn: 6.465, allInCostPerBoe: 29.46, source: "https://www.cnoocltd.com/english/investorrelations/reports/annualreport/202409/P020240925659674329475.pdf" },
  { period: "2024H1", half: "H1", derived: false, brent: 83.4, oilMmBbl: 283.4, gasBcf: 461.0, productionMmboe: 362.6, realizedOil: 80.32, realizedGas: 7.79, salesRmbBn: 185.112, reportedProfitRmbBn: 79.731, adjustedProfitRmbBn: 79.197, nonRecurringRmbBn: 0.534, taxesOtherRmbBn: 10.359, specialOilGainLevyRmbBn: 5.667, allInCostPerBoe: 27.75, source: "https://www.cnoocltd.com/english/investorrelations/resultspresentations/results/202409/P020240925658935867276.pdf" },
  { period: "2024H2", half: "H2", derived: true, brent: 76.44, oilMmBbl: 283.72, gasBcf: 468.42, productionMmboe: 364.2, realizedOil: 73.16, realizedGas: 7.65, salesRmbBn: 170.503, reportedProfitRmbBn: 58.205, adjustedProfitRmbBn: 54.200, nonRecurringRmbBn: 4.005, taxesOtherRmbBn: 9.917, specialOilGainLevyRmbBn: 2.630, allInCostPerBoe: 29.29, source: "https://www.cnoocltd.com/english/investorrelations/reports/annualreport/202504/P020250408585333246566.pdf" },
  { period: "2025H1", half: "H1", derived: false, brent: 70.8, oilMmBbl: 296.1, gasBcf: 516.2, productionMmboe: 384.6, realizedOil: 69.15, realizedGas: 7.90, salesRmbBn: 171.745, reportedProfitRmbBn: 69.533, adjustedProfitRmbBn: 69.353, nonRecurringRmbBn: 0.180, taxesOtherRmbBn: 9.903, specialOilGainLevyRmbBn: 1.607, allInCostPerBoe: 26.94, source: "https://www.cnoocltd.com/english/investorrelations/resultspresentations/results/202508/P020250828564429134072.pdf" },
  { period: "2025H2", half: "H2", derived: true, brent: 65.64, oilMmBbl: 303.6, gasBcf: 521.1, productionMmboe: 392.7, realizedOil: 63.87, realizedGas: 8.00, salesRmbBn: 163.907, reportedProfitRmbBn: 52.549, adjustedProfitRmbBn: 51.026, nonRecurringRmbBn: 1.523, taxesOtherRmbBn: 8.291, specialOilGainLevyRmbBn: 0.437, allInCostPerBoe: 28.84, source: "https://www.cnoocltd.com/english/investorrelations/reports/annualreport/material/e00883-2025AnnualResults-en.pdf" },
  { period: "2026H1", half: "H1", derived: false, brent: 87.6, oilMmBbl: 310.3, gasBcf: 517.3, productionMmboe: 398.7, realizedOil: 85.49, realizedGas: 8.00, salesRmbBn: 206.086, reportedProfitRmbBn: 85.818, adjustedProfitRmbBn: 85.733, nonRecurringRmbBn: 0.085, taxesOtherRmbBn: 12.680, specialOilGainLevyRmbBn: 9.734, allInCostPerBoe: 29.70, source: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0908/2026090800241_c.pdf" },
];

const pnlOnly = [
  { period:"2022H1", marketingRevenueRmbBn:21.527, otherRevenueRmbBn:4.147, operatingExpensesRmbBn:14.820, explorationRmbBn:7.405, ddaRmbBn:29.507, impairmentAndEclRmbBn:.103, crudePurchasesRmbBn:20.619, sgaRmbBn:4.378, otherExpensesRmbBn:4.461, operatingProfitRmbBn:97.064, belowLineNetRmbBn:.834, profitBeforeTaxRmbBn:97.898, incomeTaxRmbBn:26.015, nciRmbBn:-.004 },
  { period:"2022H2", marketingRevenueRmbBn:38.906, otherRevenueRmbBn:4.694, operatingExpensesRmbBn:16.746, explorationRmbBn:6.653, ddaRmbBn:33.345, impairmentAndEclRmbBn:.563, crudePurchasesRmbBn:36.764, sgaRmbBn:6.090, otherExpensesRmbBn:4.459, operatingProfitRmbBn:96.261, belowLineNetRmbBn:.611, profitBeforeTaxRmbBn:96.872, incomeTaxRmbBn:27.078, nciRmbBn:-.019 },
  { period:"2023H1", marketingRevenueRmbBn:35.564, otherRevenueRmbBn:4.814, operatingExpensesRmbBn:16.103, explorationRmbBn:3.901, ddaRmbBn:33.738, impairmentAndEclRmbBn:.300, crudePurchasesRmbBn:32.626, sgaRmbBn:4.990, otherExpensesRmbBn:4.712, operatingProfitRmbBn:84.273, belowLineNetRmbBn:2.349, profitBeforeTaxRmbBn:86.622, incomeTaxRmbBn:22.874, nciRmbBn:-.013 },
  { period:"2023H2", marketingRevenueRmbBn:43.744, otherRevenueRmbBn:4.620, operatingExpensesRmbBn:18.699, explorationRmbBn:9.815, ddaRmbBn:35.209, impairmentAndEclRmbBn:3.297, crudePurchasesRmbBn:41.324, sgaRmbBn:5.962, otherExpensesRmbBn:4.316, operatingProfitRmbBn:83.496, belowLineNetRmbBn:2.856, profitBeforeTaxRmbBn:86.352, incomeTaxRmbBn:26.010, nciRmbBn:.260 },
  { period:"2024H1", marketingRevenueRmbBn:36.629, otherRevenueRmbBn:5.029, operatingExpensesRmbBn:17.463, explorationRmbBn:4.708, ddaRmbBn:37.555, impairmentAndEclRmbBn:.034, crudePurchasesRmbBn:33.762, sgaRmbBn:5.221, otherExpensesRmbBn:6.459, operatingProfitRmbBn:105.542, belowLineNetRmbBn:.234, profitBeforeTaxRmbBn:105.776, incomeTaxRmbBn:26.031, nciRmbBn:.014 },
  { period:"2024H2", marketingRevenueRmbBn:18.513, otherRevenueRmbBn:4.720, operatingExpensesRmbBn:20.764, explorationRmbBn:9.152, ddaRmbBn:37.051, impairmentAndEclRmbBn:8.042, crudePurchasesRmbBn:16.273, sgaRmbBn:5.919, otherExpensesRmbBn:4.825, operatingProfitRmbBn:79.163, belowLineNetRmbBn:5.037, profitBeforeTaxRmbBn:84.200, incomeTaxRmbBn:25.963, nciRmbBn:.032 },
  { period:"2025H1", marketingRevenueRmbBn:31.058, otherRevenueRmbBn:4.805, operatingExpensesRmbBn:18.277, explorationRmbBn:5.233, ddaRmbBn:39.318, impairmentAndEclRmbBn:.059, crudePurchasesRmbBn:27.807, sgaRmbBn:5.329, otherExpensesRmbBn:4.973, operatingProfitRmbBn:95.102, belowLineNetRmbBn:-.443, profitBeforeTaxRmbBn:94.659, incomeTaxRmbBn:25.066, nciRmbBn:.060 },
  { period:"2025H2", marketingRevenueRmbBn:22.626, otherRevenueRmbBn:4.079, operatingExpensesRmbBn:21.996, explorationRmbBn:10.132, ddaRmbBn:40.453, impairmentAndEclRmbBn:3.759, crudePurchasesRmbBn:19.839, sgaRmbBn:6.710, otherExpensesRmbBn:4.504, operatingProfitRmbBn:74.491, belowLineNetRmbBn:.489, profitBeforeTaxRmbBn:74.980, incomeTaxRmbBn:22.425, nciRmbBn:.006 },
  { period:"2026H1", marketingRevenueRmbBn:31.456, otherRevenueRmbBn:5.118, operatingExpensesRmbBn:19.572, explorationRmbBn:7.855, ddaRmbBn:42.385, impairmentAndEclRmbBn:-.016, crudePurchasesRmbBn:27.056, sgaRmbBn:5.459, otherExpensesRmbBn:5.199, operatingProfitRmbBn:112.736, belowLineNetRmbBn:.777, profitBeforeTaxRmbBn:113.513, incomeTaxRmbBn:27.644, nciRmbBn:.051 },
];

export const pnlHistory: PnlRecord[] = history.map((record) => ({ ...record, ...pnlOnly.find((item) => item.period === record.period)! }));

export type QuarterRecord = {
  period:string; quarter:1|2|3|4; half:"H1"|"H2"; derived:boolean; note:string;
  brent:number; oilMmBbl:number; gasBcf:number; productionMmboe:number;
  realizedOil:number; realizedGas:number; revenueRmbBn:number; salesRmbBn:number;
  reportedProfitRmbBn:number; adjustedProfitRmbBn:number; nonRecurringRmbBn:number;
  allInCostPerBoe:number; source:string; netCashRmbBn?:number; provenance?:Record<QuarterMetric,EvidenceClass>;
};

export type EvidenceClass="Actual"|"Derived"|"Assumption";
export type QuarterMetric="brent"|"oilMmBbl"|"gasBcf"|"productionMmboe"|"realizedOil"|"realizedGas"|"revenueRmbBn"|"salesRmbBn"|"reportedProfitRmbBn"|"adjustedProfitRmbBn"|"nonRecurringRmbBn"|"allInCostPerBoe";

type NineMonthRecord = Omit<QuarterRecord,"period"|"quarter"|"half"|"derived"|"note"|"nonRecurringRmbBn"> & {year:number};

const q1Reported: QuarterRecord[] = [
  {period:"2022Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:97.90,oilMmBbl:119.6,gasBcf:184.0,productionMmboe:151.0,realizedOil:97.47,realizedGas:8.35,revenueRmbBn:90.898,salesRmbBn:82.380,reportedProfitRmbBn:34.301,adjustedProfitRmbBn:33.993,nonRecurringRmbBn:.308,allInCostPerBoe:30.59,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202409/P020240925670628965422.pdf"},
  {period:"2023Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:82.16,oilMmBbl:128.4,gasBcf:207.5,productionMmboe:163.9,realizedOil:74.17,realizedGas:8.33,revenueRmbBn:97.711,salesRmbBn:74.196,reportedProfitRmbBn:32.113,adjustedProfitRmbBn:31.460,nonRecurringRmbBn:.653,allInCostPerBoe:28.22,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202409/P020240925670655431060.pdf"},
  {period:"2024Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:81.76,oilMmBbl:140.7,gasBcf:229.5,productionMmboe:180.1,realizedOil:78.75,realizedGas:7.69,revenueRmbBn:111.468,salesRmbBn:89.977,reportedProfitRmbBn:39.719,adjustedProfitRmbBn:39.475,nonRecurringRmbBn:.244,allInCostPerBoe:27.59,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202411/P020241106675360119612.pdf"},
  {period:"2025Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:74.98,oilMmBbl:145.5,gasBcf:253.0,productionMmboe:188.8,realizedOil:72.65,realizedGas:7.78,revenueRmbBn:106.854,salesRmbBn:88.268,reportedProfitRmbBn:36.563,adjustedProfitRmbBn:37.027,nonRecurringRmbBn:-.464,allInCostPerBoe:27.03,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202504/P020250429668269963447.pdf"},
  {period:"2026Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:78.38,oilMmBbl:158.5,gasBcf:272.5,productionMmboe:205.1,realizedOil:75.92,realizedGas:7.69,revenueRmbBn:116.079,salesRmbBn:97.000,reportedProfitRmbBn:39.144,adjustedProfitRmbBn:39.038,nonRecurringRmbBn:.106,allInCostPerBoe:28.41,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202604/P020260428595119611358.pdf"},
];

const q3Reported: QuarterRecord[] = [
  {period:"2022Q3",quarter:3,half:"H2",derived:false,note:"季度指标直接披露；Brent及全成本由9M减H1推导",brent:0,oilMmBbl:122.1,gasBcf:201.0,productionMmboe:156.8,realizedOil:95.80,realizedGas:8.15,revenueRmbBn:108.790,salesRmbBn:89.206,reportedProfitRmbBn:36.881,adjustedProfitRmbBn:36.375,nonRecurringRmbBn:.506,allInCostPerBoe:0,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202409/P020240925670642273914.pdf"},
  {period:"2023Q3",quarter:3,half:"H2",derived:false,note:"季度指标直接披露；Brent及全成本由9M减H1推导",brent:0,oilMmBbl:129.3,gasBcf:223.8,productionMmboe:167.8,realizedOil:83.20,realizedGas:7.55,revenueRmbBn:114.753,salesRmbBn:86.710,reportedProfitRmbBn:33.884,adjustedProfitRmbBn:33.382,nonRecurringRmbBn:.502,allInCostPerBoe:0,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202411/P020241106674827168168.pdf"},
  {period:"2024Q3",quarter:3,half:"H2",derived:false,note:"季度指标直接披露；Brent及全成本由9M减H1推导",brent:0,oilMmBbl:139.1,gasBcf:235.5,productionMmboe:179.6,realizedOil:76.41,realizedGas:7.75,revenueRmbBn:99.254,salesRmbBn:86.320,reportedProfitRmbBn:36.928,adjustedProfitRmbBn:36.671,nonRecurringRmbBn:.257,allInCostPerBoe:0,source:"https://staticpacific.blob.core.windows.net/press-releases-attachments/3498962/HKEX-EPS_20241028_11416234_0.PDF"},
  {period:"2025Q3",quarter:3,half:"H2",derived:false,note:"季度指标直接披露；Brent及全成本由9M减H1推导",brent:0,oilMmBbl:149.0,gasBcf:261.3,productionMmboe:193.7,realizedOil:66.62,realizedGas:7.80,revenueRmbBn:104.895,salesRmbBn:83.737,reportedProfitRmbBn:32.438,adjustedProfitRmbBn:31.562,nonRecurringRmbBn:.876,allInCostPerBoe:0,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202510/P020251030572390661345.pdf"},
  {period:"2026Q3",quarter:3,half:"H2",derived:false,note:"季度报告直接披露；Brent及全成本由9M减H1推导",brent:0,oilMmBbl:154.0,gasBcf:237.9,productionMmboe:194.9,realizedOil:88.03,realizedGas:8.41,revenueRmbBn:112.914,salesRmbBn:99.268,reportedProfitRmbBn:33.300,adjustedProfitRmbBn:33.192,nonRecurringRmbBn:.108,allInCostPerBoe:0,source:"https://www.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000587_c.pdf"},
];

const nineMonth: NineMonthRecord[] = [
  {year:2022,brent:102.50,oilMmBbl:362.6,gasBcf:575.7,productionMmboe:461.5,realizedOil:101.40,realizedGas:8.14,revenueRmbBn:311.145,salesRmbBn:265.886,reportedProfitRmbBn:108.768,adjustedProfitRmbBn:107.285,allInCostPerBoe:30.29,source:q3Reported[0].source},
  {year:2023,brent:81.96,oilMmBbl:389.8,gasBcf:639.3,productionMmboe:499.7,realizedOil:76.84,realizedGas:7.92,revenueRmbBn:306.817,salesRmbBn:238.396,reportedProfitRmbBn:97.645,adjustedProfitRmbBn:95.706,allInCostPerBoe:28.37,source:q3Reported[1].source},
  {year:2024,brent:81.82,oilMmBbl:422.4,gasBcf:696.5,productionMmboe:542.1,realizedOil:79.03,realizedGas:7.78,revenueRmbBn:326.024,salesRmbBn:271.432,reportedProfitRmbBn:116.659,adjustedProfitRmbBn:115.868,allInCostPerBoe:28.14,source:q3Reported[2].source},
  {year:2025,brent:69.91,oilMmBbl:445.1,gasBcf:777.5,productionMmboe:578.3,realizedOil:68.29,realizedGas:7.86,revenueRmbBn:312.503,salesRmbBn:255.482,reportedProfitRmbBn:101.971,adjustedProfitRmbBn:100.915,allInCostPerBoe:27.35,source:q3Reported[3].source},
  {year:2026,brent:88.86,oilMmBbl:464.4,gasBcf:755.3,productionMmboe:593.7,realizedOil:86.32,realizedGas:8.13,revenueRmbBn:355.574,salesRmbBn:305.354,reportedProfitRmbBn:119.118,adjustedProfitRmbBn:118.925,allInCostPerBoe:30.57,source:q3Reported[4].source},
];

const qDays=(year:number,q:number)=>{const start=new Date(Date.UTC(year,(q-1)*3,1)),end=new Date(Date.UTC(year,q*3,1));return (end.getTime()-start.getTime())/86400000;};
const residualAverage=(totalAvg:number,totalWeight:number,firstAvg:number,firstWeight:number)=> (totalAvg*totalWeight-firstAvg*firstWeight)/(totalWeight-firstWeight);
const halfRevenue=(r:HalfYearRecord)=>{const p=pnlHistory.find(x=>x.period===r.period)!;return r.salesRmbBn+p.marketingRevenueRmbBn+p.otherRevenueRmbBn;};

// 2021 is shown in the historical chart and database, but is intentionally
// excluded from the 2022-onward sensitivity calibration. Q2 is H1 less Q1;
// Q4 is FY less 9M. Prices and unit costs are volume-weighted residuals.
const legacy2021Quarters: QuarterRecord[] = [
  {period:"2021Q1",quarter:1,half:"H1",derived:false,note:"季度报告直接披露",brent:61.32,oilMmBbl:111.3,gasBcf:154.7,productionMmboe:137.7,realizedOil:59.07,realizedGas:6.71,revenueRmbBn:52.386,salesRmbBn:48.335,reportedProfitRmbBn:14.806,adjustedProfitRmbBn:14.459,nonRecurringRmbBn:.347,allInCostPerBoe:28.25,source:"https://www.cnoocltd.com/english/investorrelations/resultspresentations/results/202409/P020240925658679449387.pdf"},
  {period:"2021Q2",quarter:2,half:"H1",derived:true,note:"H1减Q1；价格按销量反推",brent:69.06,oilMmBbl:111.3,gasBcf:168.4,productionMmboe:140.4,realizedOil:65.68,realizedGas:6.51,revenueRmbBn:57.847,salesRmbBn:52.290,reportedProfitRmbBn:18.523,adjustedProfitRmbBn:18.047,nonRecurringRmbBn:.476,allInCostPerBoe:29.70,source:"https://www.cnoocltd.com/english/investorrelations/reports/interimreport/202409/P020240925659813365300.pdf"},
  {period:"2021Q3",quarter:3,half:"H2",derived:false,note:"季度报告直接披露；Brent及全成本由9M数据重建",brent:73.03,oilMmBbl:114.4,gasBcf:171.5,productionMmboe:144.1,realizedOil:70.38,realizedGas:7.08,revenueRmbBn:63.622,salesRmbBn:58.029,reportedProfitRmbBn:19.508,adjustedProfitRmbBn:18.987,nonRecurringRmbBn:.521,allInCostPerBoe:31.68,source:"https://www.cnoocltd.com/english/investorrelations/reports/quarterlyreport/202409/P020240925670642273914.pdf"},
  {period:"2021Q4",quarter:4,half:"H2",derived:true,note:"全年减9M；价格按销量反推",brent:79.73,oilMmBbl:115.3,gasBcf:206.0,productionMmboe:150.7,realizedOil:76.08,realizedGas:7.38,revenueRmbBn:72.256,salesRmbBn:63.471,reportedProfitRmbBn:17.483,adjustedProfitRmbBn:16.678,nonRecurringRmbBn:.805,allInCostPerBoe:28.34,source:"https://www.cnoocltd.com/english/investorrelations/reports/annualreport/202409/P020240925659649817016.pdf"},
];

const derivedQuarters: QuarterRecord[]=[];
for(const q1 of q1Reported){
  const year=Number(q1.period.slice(0,4)), h1=history.find(r=>r.period===`${year}H1`)!;
  const q2Oil=h1.oilMmBbl-q1.oilMmBbl,q2Gas=h1.gasBcf-q1.gasBcf,q2Prod=h1.productionMmboe-q1.productionMmboe;
  const q2Reported=h1.reportedProfitRmbBn-q1.reportedProfitRmbBn,q2Adjusted=h1.adjustedProfitRmbBn-q1.adjustedProfitRmbBn;
  derivedQuarters.push({period:`${year}Q2`,quarter:2,half:"H1",derived:true,note:"H1减Q1；价格按销量反推",brent:residualAverage(h1.brent,qDays(year,1)+qDays(year,2),q1.brent,qDays(year,1)),oilMmBbl:q2Oil,gasBcf:q2Gas,productionMmboe:q2Prod,realizedOil:residualAverage(h1.realizedOil,h1.oilMmBbl,q1.realizedOil,q1.oilMmBbl),realizedGas:residualAverage(h1.realizedGas,h1.gasBcf,q1.realizedGas,q1.gasBcf),revenueRmbBn:halfRevenue(h1)-q1.revenueRmbBn,salesRmbBn:h1.salesRmbBn-q1.salesRmbBn,reportedProfitRmbBn:q2Reported,adjustedProfitRmbBn:q2Adjusted,nonRecurringRmbBn:q2Reported-q2Adjusted,allInCostPerBoe:residualAverage(h1.allInCostPerBoe,h1.productionMmboe,q1.allInCostPerBoe,q1.productionMmboe),source:h1.source});
  const q3=q3Reported.find(r=>r.period===`${year}Q3`),nm=nineMonth.find(r=>r.year===year);
  if(q3 && nm){
    q3.brent=residualAverage(nm.brent,qDays(year,1)+qDays(year,2)+qDays(year,3),h1.brent,qDays(year,1)+qDays(year,2));
    q3.allInCostPerBoe=residualAverage(nm.allInCostPerBoe,nm.productionMmboe,h1.allInCostPerBoe,h1.productionMmboe);
    const h2=history.find(r=>r.period===`${year}H2`);
    if(h2){
      const q4Oil=h2.oilMmBbl-q3.oilMmBbl,q4Gas=h2.gasBcf-q3.gasBcf,q4Prod=h2.productionMmboe-q3.productionMmboe;
      const q4Reported=h1.reportedProfitRmbBn+h2.reportedProfitRmbBn-nm.reportedProfitRmbBn,q4Adjusted=h1.adjustedProfitRmbBn+h2.adjustedProfitRmbBn-nm.adjustedProfitRmbBn;
      derivedQuarters.push({period:`${year}Q4`,quarter:4,half:"H2",derived:true,note:"全年减9M；价格按销量反推",brent:residualAverage(h2.brent,qDays(year,3)+qDays(year,4),q3.brent,qDays(year,3)),oilMmBbl:q4Oil,gasBcf:q4Gas,productionMmboe:q4Prod,realizedOil:residualAverage(h2.realizedOil,h2.oilMmBbl,q3.realizedOil,q3.oilMmBbl),realizedGas:residualAverage(h2.realizedGas,h2.gasBcf,q3.realizedGas,q3.gasBcf),revenueRmbBn:halfRevenue(h2)+halfRevenue(h1)-nm.revenueRmbBn,salesRmbBn:h2.salesRmbBn+h1.salesRmbBn-nm.salesRmbBn,reportedProfitRmbBn:q4Reported,adjustedProfitRmbBn:q4Adjusted,nonRecurringRmbBn:q4Reported-q4Adjusted,allInCostPerBoe:residualAverage(h2.allInCostPerBoe,h2.productionMmboe,q3.allInCostPerBoe,q3.productionMmboe),source:h2.source});
    }
  }
}

const quarterMetrics:QuarterMetric[]=["brent","oilMmBbl","gasBcf","productionMmboe","realizedOil","realizedGas","revenueRmbBn","salesRmbBn","reportedProfitRmbBn","adjustedProfitRmbBn","nonRecurringRmbBn","allInCostPerBoe"];
function quarterProvenance(r:QuarterRecord):Record<QuarterMetric,EvidenceClass>{
  const all=Object.fromEntries(quarterMetrics.map(k=>[k,r.derived?"Derived":"Actual"])) as Record<QuarterMetric,EvidenceClass>;
  all.nonRecurringRmbBn="Derived";
  if(r.quarter===3){all.brent="Derived";all.allInCostPerBoe="Derived";}
  return all;
}
// Period-end net cash is a balance-sheet stock, not a quarterly flow. The
// comparable series uses cash and cash equivalents plus time deposits within
// one year, less current/non-current borrowings and lease liabilities. It
// excludes financial assets held for trading because money-market funds and
// structured deposits are not separately disclosed in every quarter.
const quarterEndNetCashRmbBn:Record<string,number>={
  "2022Q1":-53.609,"2022Q2":31.582,"2022Q3":12.924,"2022Q4":-13.009,
  "2023Q1":9.683,"2023Q2":11.686,"2023Q3":30.904,"2023Q4":30.385,
  "2024Q1":62.940,"2024Q2":93.275,"2024Q3":93.899,"2024Q4":62.309,
  "2025Q1":97.013,"2025Q2":151.192,"2025Q3":170.926,"2025Q4":144.895,
  "2026Q1":176.983,"2026Q2":246.290,"2026Q3":262.801,
};
export const quarterlyHistory:QuarterRecord[]=[...legacy2021Quarters,...q1Reported,...q3Reported,...derivedQuarters].sort((a,b)=>a.period.localeCompare(b.period)).map(r=>({...r,netCashRmbBn:quarterEndNetCashRmbBn[r.period],provenance:quarterProvenance(r)}));
const modelQuarterlyHistory=quarterlyHistory.filter(r=>Number(r.period.slice(0,4))>=2022);

// EIA Europe Brent monthly spot averages, accessed through FRED MCOILBRENTEU.
// Historical monthly paths are shifted to each company's disclosed period
// average before calculating the path-dependent special oil gain levy.
export const monthlyBrentSource="https://fred.stlouisfed.org/series/MCOILBRENTEU";
const monthlyBrent:Record<string,number>={
  "2022-01":86.51,"2022-02":97.13,"2022-03":117.25,"2022-04":104.58,"2022-05":113.34,"2022-06":122.71,"2022-07":111.93,"2022-08":100.45,"2022-09":89.76,"2022-10":93.33,"2022-11":91.42,"2022-12":80.92,
  "2023-01":82.50,"2023-02":82.59,"2023-03":78.43,"2023-04":84.64,"2023-05":75.47,"2023-06":74.84,"2023-07":80.11,"2023-08":86.15,"2023-09":93.72,"2023-10":90.60,"2023-11":82.94,"2023-12":77.63,
  "2024-01":80.12,"2024-02":83.48,"2024-03":85.41,"2024-04":89.94,"2024-05":81.75,"2024-06":82.25,"2024-07":85.15,"2024-08":80.36,"2024-09":74.02,"2024-10":75.63,"2024-11":74.35,"2024-12":73.86,
  "2025-01":79.27,"2025-02":75.44,"2025-03":72.73,"2025-04":68.13,"2025-05":64.45,"2025-06":71.44,"2025-07":71.04,"2025-08":67.87,"2025-09":67.99,"2025-10":64.54,"2025-11":63.80,"2025-12":62.54,
  "2026-01":66.60,"2026-02":70.89,"2026-03":103.13,"2026-04":117.29,"2026-05":107.14,"2026-06":85.40,
};

export const assumptions = {
  sharesBn: 47.57, annualProductionMmboe: 790, h1ProductionMmboe: 398.7,
  annualOilMmBbl: (310.3 * 790) / 398.7, annualGasBcf: (517.3 * 790) / 398.7,
  realizedOilDiscount: 87.6 - 85.49, historicalOilDiscount: 2.79, realizedGasPrice: 8.00,
  baseBrent: 87.6, domesticProductionShare: 275.2 / 398.7,
  baseSalesRmbBn: (206.086 * 790) / 398.7, baseSpecialOilGainLevyRmbBn: (9.734 * 790) / 398.7,
  revenueRmbPerOilDollar: 6.7208098938, fixedPayout: 0.45,
};

// Actual figures newly confirmed in the full 2026 interim report. Core net
// cash follows the investor definition used in this report: cash, term
// deposits and publicly traded money-market funds, less borrowings and leases.
const latestInterimRaw = {
  sharesBn: 47.57, operatingCashFlowRmbBn: 141.631, cashCapexRmbBn: 53.375,
  managementCapexRmbBn: 61.993, investingCashFlowRmbBn: -54.733,
  cashRmbBn: 161.700, termDepositsRmbBn: 152.678, moneyMarketFundsRmbBn: 2.245,
  structuredDepositsRmbBn: 9.132, borrowingsRmbBn: 57.572, leasesRmbBn: 10.516,
  adjustedProfitRmbBn: 85.733, totalAssetsRmbBn: 1202.503,
  shareholdersEquityRmbBn: 856.054, gearingPct: 7.3, interimDividendHkd: 0.94,
};
export const latestInterimFinancials = {
  period: "2026H1", publishedAt: "2026-09-08",
  source: "https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0908/2026090800241_c.pdf",
  ...latestInterimRaw,
  freeCashFlowRmbBn: latestInterimRaw.operatingCashFlowRmbBn-latestInterimRaw.cashCapexRmbBn,
  coreNetCashRmbBn: latestInterimRaw.cashRmbBn+latestInterimRaw.termDepositsRmbBn+latestInterimRaw.moneyMarketFundsRmbBn-latestInterimRaw.borrowingsRmbBn-latestInterimRaw.leasesRmbBn,
  operatingCashFlowPerShareRmb: latestInterimRaw.operatingCashFlowRmbBn/latestInterimRaw.sharesBn,
  cashCapexPerShareRmb: latestInterimRaw.cashCapexRmbBn/latestInterimRaw.sharesBn,
  freeCashFlowPerShareRmb: (latestInterimRaw.operatingCashFlowRmbBn-latestInterimRaw.cashCapexRmbBn)/latestInterimRaw.sharesBn,
  coreNetCashPerShareRmb: (latestInterimRaw.cashRmbBn+latestInterimRaw.termDepositsRmbBn+latestInterimRaw.moneyMarketFundsRmbBn-latestInterimRaw.borrowingsRmbBn-latestInterimRaw.leasesRmbBn)/latestInterimRaw.sharesBn,
  cashConversion: latestInterimRaw.operatingCashFlowRmbBn/latestInterimRaw.adjustedProfitRmbBn,
  operatingCashFlowToCashCapex: latestInterimRaw.operatingCashFlowRmbBn/latestInterimRaw.cashCapexRmbBn,
};

// Actual 9M26 figures confirmed in the official HKEXnews 2026 Q3 report (2026-10-30).
// CAS and IFRS/HKFRS headline figures have zero difference per Section 1.2 (P.3).
export const latestNineMonthFinancials = {
  period: "2026 9M",
  publishedAt: "2026-10-30",
  source: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/1030/2026103000587_c.pdf",
  sharesBn: 47.57,
  productionMmboe: 593.7,
  q3ProductionMmboe: 194.9,
  realizedOilUsdBbl: 86.32,
  q3RealizedOilUsdBbl: 88.03,
  realizedGasUsdMcf: 8.13,
  q3RealizedGasUsdMcf: 8.41,
  allInCostPerBoe: 30.57,
  revenueRmbBn: 355.574,
  q3RevenueRmbBn: 112.914,
  oilGasSalesRmbBn: 305.354,
  q3OilGasSalesRmbBn: 99.268,
  reportedProfitRmbBn: 119.118,
  q3ReportedProfitRmbBn: 33.300,
  adjustedProfitRmbBn: 118.925,
  q3AdjustedProfitRmbBn: 33.192,
  operatingCashFlowRmbBn: 199.586,
  q3DerivedOperatingCashFlowRmbBn: 199.586 - 141.631, // Q3 CFO not separately disclosed; 9M minus H1 derived
  cashCapexRmbBn: 81.699,
  managementCapexRmbBn: 89.899,
  freeCashFlowRmbBn: 199.586 - 81.699,
  cashAndBankRmbBn: 329.505,
  borrowingsAndLeasesRmbBn: 4.014 + 4.308 + 50.839 + 7.543,
  netCashRmbBn: 329.505 - (4.014 + 4.308 + 50.839 + 7.543),
  totalAssetsRmbBn: 1211.146,
  shareholdersEquityRmbBn: 847.344,
};


export function specialOilGainLevyPerBbl(realizedOil: number) {
  if (realizedOil <= 65) return 0;
  if (realizedOil <= 70) return (realizedOil - 65) * 0.20;
  if (realizedOil <= 75) return (realizedOil - 65) * 0.25 - 0.25;
  if (realizedOil <= 80) return (realizedOil - 65) * 0.30 - 0.75;
  if (realizedOil <= 85) return (realizedOil - 65) * 0.35 - 1.50;
  return (realizedOil - 65) * 0.40 - 2.50;
}

type LineItemParams = {
  netMarketingPerBoe: number; otherRevenuePerBoe: number; opexPerBoe: number;
  taxesOtherRate: number; explorationPerBoe: number; ddaPerBoe: number;
  impairmentPerBoe: number; sgaPerBoe: number; otherExpensesPerBoe: number;
  belowLinePerBoe: number; incomeTaxRate: number; nciPerBoe: number;
};

const median = (values: number[]) => { const sorted = [...values].sort((a,b)=>a-b); const mid=Math.floor(sorted.length/2); return sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2; };

function lineItemParams(half: "H1" | "H2"): LineItemParams {
  const rows = pnlHistory.filter((r) => r.half === half);
  const perBoe = (pick: (r: PnlRecord) => number) => median(rows.map((r) => pick(r) / r.productionMmboe));
  return {
    netMarketingPerBoe: perBoe((r) => r.marketingRevenueRmbBn-r.crudePurchasesRmbBn),
    otherRevenuePerBoe: perBoe((r) => r.otherRevenueRmbBn), opexPerBoe: perBoe((r) => r.operatingExpensesRmbBn),
    taxesOtherRate: median(rows.map((r) => r.taxesOtherRmbBn/r.salesRmbBn)), explorationPerBoe: perBoe((r) => r.explorationRmbBn),
    ddaPerBoe: perBoe((r) => r.ddaRmbBn), impairmentPerBoe: perBoe((r) => r.impairmentAndEclRmbBn),
    sgaPerBoe: perBoe((r) => r.sgaRmbBn), otherExpensesPerBoe: perBoe((r) => r.otherExpensesRmbBn),
    belowLinePerBoe: perBoe((r) => r.belowLineNetRmbBn), incomeTaxRate: median(rows.map((r) => r.incomeTaxRmbBn/r.profitBeforeTaxRmbBn)),
    nciPerBoe: perBoe((r) => r.nciRmbBn),
  };
}

function predictHalf(sales:number, production:number, sog:number, p:LineItemParams) {
  const netMarketing=p.netMarketingPerBoe*production, otherRevenue=p.otherRevenuePerBoe*production;
  const operatingExpenses=p.opexPerBoe*production, taxesOther=p.taxesOtherRate*sales;
  const exploration=p.explorationPerBoe*production, dda=p.ddaPerBoe*production, impairment=p.impairmentPerBoe*production;
  const sga=p.sgaPerBoe*production, otherExpenses=p.otherExpensesPerBoe*production;
  const operatingProfit=sales+netMarketing+otherRevenue-operatingExpenses-taxesOther-exploration-dda-sog-impairment-sga-otherExpenses;
  const belowLine=p.belowLinePerBoe*production, profitBeforeTax=operatingProfit+belowLine;
  const incomeTax=profitBeforeTax*p.incomeTaxRate, nci=p.nciPerBoe*production, adjustedProfit=profitBeforeTax-incomeTax-nci;
  return { netMarketing, otherRevenue, operatingExpenses, taxesOther, exploration, dda, impairment, sga, otherExpenses, operatingProfit, belowLine, profitBeforeTax, incomeTax, nci, adjustedProfit };
}

const monthlyBrentShape=Array.from({length:12},(_,month)=>{
  const deviations=[2022,2023,2024,2025].map(year=>{
    const values=Array.from({length:12},(_,m)=>monthlyBrent[`${year}-${String(m+1).padStart(2,"0")}`]);
    return values[month]-values.reduce((s,x)=>s+x,0)/12;
  });
  return deviations.reduce((s,x)=>s+x,0)/deviations.length;
});
const centeredMonthlyBrentShape=monthlyBrentShape.map(x=>x-monthlyBrentShape.reduce((s,v)=>s+v,0)/12);
function rawMonthlySpecialOilGainLevy(brent:number) { const a=assumptions; return centeredMonthlyBrentShape.reduce((sum,shape)=>sum+specialOilGainLevyPerBbl(brent+shape-a.realizedOilDiscount)*(a.annualOilMmBbl/12)*a.domesticProductionShare*a.revenueRmbPerOilDollar/1000,0); }
const specialLevyCalibration=assumptions.baseSpecialOilGainLevyRmbBn/rawMonthlySpecialOilGainLevy(assumptions.baseBrent);

export function scenario(brent:number, stock:number, cnyHkd:number) {
  const p=Math.max(50,Math.min(120,brent)), a=assumptions;
  const salesRmbBn=a.baseSalesRmbBn+((p-a.baseBrent)*a.annualOilMmBbl*a.revenueRmbPerOilDollar)/1000;
  const realizedOil=p-a.realizedOilDiscount, specialOilGainLevyRmbBn=rawMonthlySpecialOilGainLevy(p)*specialLevyCalibration;
  const h1Share=a.h1ProductionMmboe/a.annualProductionMmboe;
  const h1=predictHalf(salesRmbBn*h1Share,a.h1ProductionMmboe,specialOilGainLevyRmbBn*h1Share,lineItemParams("H1"));
  const h2Production=a.annualProductionMmboe-a.h1ProductionMmboe;
  const h2=predictHalf(salesRmbBn*(1-h1Share),h2Production,specialOilGainLevyRmbBn*(1-h1Share),lineItemParams("H2"));
  const sum=(key:keyof typeof h1)=>h1[key]+h2[key], adjustedProfitRmbBn=sum("adjustedProfit");
  const epsRmb=adjustedProfitRmbBn/a.sharesBn, epsHkd=epsRmb*cnyHkd;
  const annualProfitRmb=epsRmb*10000, annualProfitHkd=annualProfitRmb*cnyHkd;
  const dailyProfitRmb=annualProfitRmb/365, dailyProfitHkd=annualProfitHkd/365, dailyDividendHkd=epsHkd*a.fixedPayout*10000/365;
  return { brent:p, realizedOil, realizedGas:a.realizedGasPrice, salesRmbBn,
    netMarketingMarginRmbBn:sum("netMarketing"), otherRevenueRmbBn:sum("otherRevenue"), operatingExpensesRmbBn:sum("operatingExpenses"),
    taxesOtherRmbBn:sum("taxesOther"), explorationRmbBn:sum("exploration"), ddaRmbBn:sum("dda"), impairmentRmbBn:sum("impairment"),
    sgaRmbBn:sum("sga"), otherExpensesRmbBn:sum("otherExpenses"), specialOilGainLevyRmbBn, operatingProfitRmbBn:sum("operatingProfit"),
    belowLineRmbBn:sum("belowLine"), profitBeforeTaxRmbBn:sum("profitBeforeTax"), incomeTaxRmbBn:sum("incomeTax"), adjustedProfitRmbBn,
    epsRmb, epsHkd, pe:stock/epsHkd, dividendYield:epsHkd*a.fixedPayout*100/stock, annualProfitRmb, annualProfitHkd,
    dailyProfitRmb, dailyProfitHkd, dailyDividendRmb:dailyDividendHkd/cnyHkd, dailyDividendHkd };
}

function estimatedQuarterSog(q:QuarterRecord){
  const half=history.find(r=>r.period===`${q.period.slice(0,4)}${q.half}`);
  if(!half) return rawHistoricalQuarterLevy(q)*historicalLevyCalibration;
  const peers=modelQuarterlyHistory.filter(r=>r.period.startsWith(q.period.slice(0,4))&&r.half===q.half);
  const raw=(r:QuarterRecord)=>specialOilGainLevyPerBbl(r.realizedOil)*r.oilMmBbl;
  const totalRaw=peers.reduce((s,r)=>s+raw(r),0),weight=totalRaw>0?raw(q)/totalRaw:q.oilMmBbl/peers.reduce((s,r)=>s+r.oilMmBbl,0);
  return half.specialOilGainLevyRmbBn*weight;
}
type CalibrationRow={period:string;quarter:1|2|3|4;actual:number;predicted:number};
function addQuarterSeasonality(rows:CalibrationRow[]){
  const offsets=([1,2,3,4] as const).map(q=>median(rows.filter(r=>r.quarter===q).map(r=>r.actual-r.predicted)));
  const meanOffset=offsets.reduce((s,x)=>s+x,0)/4, centered=offsets.map(x=>x-meanOffset);
  return rows.map(r=>({...r,predicted:r.predicted+centered[r.quarter-1]}));
}
function calibrationStats(rows:CalibrationRow[]){
  const errors=rows.map(r=>(r.predicted/r.actual-1)*100),mean=rows.reduce((s,r)=>s+r.actual,0)/rows.length;
  const ssRes=rows.reduce((s,r)=>s+(r.actual-r.predicted)**2,0),ssTot=rows.reduce((s,r)=>s+(r.actual-mean)**2,0);
  return {mape:errors.reduce((s,x)=>s+Math.abs(x),0)/errors.length,r2:1-ssRes/ssTot,maxError:Math.max(...errors.map(Math.abs))};
}

const modelOilDiscount=median(modelQuarterlyHistory.map(r=>r.brent-r.realizedOil));
const salesConversionByHalf={
  H1:median(modelQuarterlyHistory.filter(r=>r.half==="H1").map(r=>r.salesRmbBn*1000/(r.oilMmBbl*(r.brent-modelOilDiscount)+r.gasBcf*r.realizedGas))),
  H2:median(modelQuarterlyHistory.filter(r=>r.half==="H2").map(r=>r.salesRmbBn*1000/(r.oilMmBbl*(r.brent-modelOilDiscount)+r.gasBcf*r.realizedGas))),
};
function monthlyPathForQuarter(r:QuarterRecord){
  const year=Number(r.period.slice(0,4)),start=(r.quarter-1)*3+1;
  const values=[0,1,2].map(i=>monthlyBrent[`${year}-${String(start+i).padStart(2,"0")}`]);
  if(values.some(v=>typeof v!=="number"||!Number.isFinite(v))) return [r.brent,r.brent,r.brent];
  const mean=values.reduce((s,x)=>s+x,0)/values.length;
  return values.map(x=>x+r.brent-mean);
}
function rawHistoricalQuarterLevy(r:QuarterRecord){
  const a=assumptions;
  return monthlyPathForQuarter(r).reduce((sum,brent)=>sum+specialOilGainLevyPerBbl(brent-modelOilDiscount)*(r.oilMmBbl/3)*a.domesticProductionShare*a.revenueRmbPerOilDollar/1000,0);
}
const historicalLevyRatios=history.map(h=>{
  const rows=modelQuarterlyHistory.filter(r=>r.period.startsWith(h.period.slice(0,4))&&r.half===h.half);
  const raw=rows.reduce((s,r)=>s+rawHistoricalQuarterLevy(r),0);
  return raw>0?h.specialOilGainLevyRmbBn/raw:NaN;
}).filter(Number.isFinite);
const historicalLevyCalibration=median(historicalLevyRatios);
function fullChainQuarter(r:QuarterRecord){
  const realizedOil=r.brent-modelOilDiscount;
  const sales=(r.oilMmBbl*realizedOil+r.gasBcf*r.realizedGas)*salesConversionByHalf[r.half]/1000;
  const levy=rawHistoricalQuarterLevy(r)*historicalLevyCalibration;
  const predicted=predictHalf(sales,r.productionMmboe,levy,lineItemParams(r.half)).adjustedProfit;
  return {period:r.period,quarter:r.quarter,actual:r.adjustedProfitRmbBn,predicted,sales,actualSales:r.salesRmbBn,realizedOil,levy};
}

const baseQuarterBacktest=modelQuarterlyHistory.map((r)=>{ const predicted=predictHalf(r.salesRmbBn,r.productionMmboe,estimatedQuarterSog(r),lineItemParams(r.half)).adjustedProfit; return {period:r.period,quarter:r.quarter,actual:r.adjustedProfitRmbBn,predicted}; });
const bridgeRaw=baseQuarterBacktest;
const bridgeSeasonal=addQuarterSeasonality(bridgeRaw);
const fullChainRaw=modelQuarterlyHistory.map(fullChainQuarter);
const fullChainSeasonal=addQuarterSeasonality(fullChainRaw);
export const backtest=modelQuarterlyHistory.map((r,i)=>({
  period:r.period,actual:r.adjustedProfitRmbBn,
  bridgeRaw:bridgeRaw[i].predicted,bridgeSeasonal:bridgeSeasonal[i].predicted,
  fullChainRaw:fullChainRaw[i].predicted,fullChainSeasonal:fullChainSeasonal[i].predicted,
  bridgeRawErrorPct:(bridgeRaw[i].predicted/r.adjustedProfitRmbBn-1)*100,
  bridgeSeasonalErrorPct:(bridgeSeasonal[i].predicted/r.adjustedProfitRmbBn-1)*100,
  fullChainRawErrorPct:(fullChainRaw[i].predicted/r.adjustedProfitRmbBn-1)*100,
  fullChainSeasonalErrorPct:(fullChainSeasonal[i].predicted/r.adjustedProfitRmbBn-1)*100,
}));
const bridgeRawStats=calibrationStats(bridgeRaw),bridgeSeasonalStats=calibrationStats(bridgeSeasonal),fullChainRawStats=calibrationStats(fullChainRaw),fullChainSeasonalStats=calibrationStats(fullChainSeasonal);
const fullChainSalesMape=fullChainRaw.reduce((s,r)=>s+Math.abs(r.sales/r.actualSales-1),0)/fullChainRaw.length*100;
export const modelStats={
  sampleCount:quarterlyHistory.length,
  bridgeRawMape:bridgeRawStats.mape,bridgeRawR2:bridgeRawStats.r2,
  bridgeSeasonalMape:bridgeSeasonalStats.mape,bridgeSeasonalR2:bridgeSeasonalStats.r2,bridgeSeasonalMaxError:bridgeSeasonalStats.maxError,
  fullChainRawMape:fullChainRawStats.mape,fullChainRawR2:fullChainRawStats.r2,
  fullChainSeasonalMape:fullChainSeasonalStats.mape,fullChainSeasonalR2:fullChainSeasonalStats.r2,fullChainSeasonalMaxError:fullChainSeasonalStats.maxError,
  fullChainSalesMape,
};
