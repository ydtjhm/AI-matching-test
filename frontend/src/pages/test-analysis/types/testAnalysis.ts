// 基础评分类型
export type OverallScore = { 
  value: number; 
  label: string; 
  updatedAt: string; 
};

// 维度评分类型
export type DimensionScore = { 
  id: string; 
  name: string; 
  value: number; 
  delta?: number; 
  levelLabel?: string; 
};

// 时间序列数据点
export type TimeSeriesPoint = { 
  ts: string; 
  dimensionId: string; 
  value: number; 
  name?: string;
};

// 分布桶类型
export type DistributionBucket = { 
  bucketLabel: string; 
  count: number; 
  percentileStart: number; 
  percentileEnd: number; 
  label?: string;
};

// 建议类型
export type Recommendation = { 
  id: string; 
  title: string; 
  reason: string; 
  actionLabel: string; 
  actionType: 'complete_test' | 'start_match' | 'consult'; 
  priority: number; 
};

// 明细项类型
export type DetailItem = {
  id: string;
  name: string;
  dimension: string;
  score: number;
  weight: number;
  updatedAt: string;
};

// 分布数据响应类型
export type DistributionResponse = {
  buckets: DistributionBucket[];
  userPercentile: number;
};

// 明细数据响应类型
export type DetailsResponse = {
  items: DetailItem[];
  total: number;
};

// 概览数据响应类型
export type OverviewResponse = {
  overallScore: number;
  dimensions: DimensionScore[];
  recommendation: string;
};

// API 错误类型
export type ApiError = {
  code: string;
  message: string;
  details?: any;
};

// 分页参数类型
export type PaginationParams = {
  page: number;
  pageSize: number;
};

// 趋势查询参数类型
export type TrendQueryParams = {
  dimensions?: string[];
  range?: '7d' | '30d' | '90d' | '180d';
  startDate?: string;
  endDate?: string;
};

// 分布查询参数类型
export type DistributionQueryParams = {
  group: 'peer' | 'age' | 'city' | 'education';
  dimension?: string;
};
