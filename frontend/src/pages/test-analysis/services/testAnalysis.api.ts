// 占位API：后续接入真实后端，当前返回模拟数据
export async function fetchAnalysisOverview() {
  return Promise.resolve({
    overallScore: 87,
    dimensions: [
      { id: 'personality', name: '性格匹配度', value: 92, delta: 8, levelLabel: '完美匹配' },
      { id: 'values', name: '价值观契合', value: 85, delta: 3, levelLabel: '高度契合' },
      { id: 'communication', name: '沟通模式', value: 88, delta: 12, levelLabel: '高度匹配' },
      { id: 'lifestyle', name: '生活方式', value: 79, delta: -2, levelLabel: '良好匹配' },
      { id: 'relationship', name: '关系期待', value: 91, delta: 15, levelLabel: '完美匹配' }
    ],
    recommendation: '你在性格匹配和关系期待方面表现卓越，具备建立深度情感连接的基础。建议在生活方式协调上多下功夫，这将让你们的日常相处更加和谐。'
  });
}

export async function fetchTrendData() {
  // 模拟最近7次测评的恋爱契合度维度时间序列
  const baseTs = Date.now();
  const points = Array.from({ length: 7 }).flatMap((_, idx) => {
    const ts = new Date(baseTs - (6 - idx) * 24 * 60 * 60 * 1000).toISOString();
    return [
      { ts, dimensionId: 'personality', value: 85 + idx * 1.2, name: '性格匹配度' },
      { ts, dimensionId: 'values', value: 82 + Math.max(0, idx - 1) * 0.8, name: '价值观契合' },
      { ts, dimensionId: 'communication', value: 80 + (idx % 3) * 2.5, name: '沟通模式' },
      { ts, dimensionId: 'lifestyle', value: 75 + idx * 0.6, name: '生活方式' },
      { ts, dimensionId: 'relationship', value: 88 + idx * 0.4, name: '关系期待' },
    ];
  });
  return Promise.resolve(points);
}

export async function fetchDistributionData() {
  // 模拟恋爱契合度分布桶（与同龄人对比）
  const buckets = [
    { bucketLabel: '0-20', count: 3, percentileStart: 0, percentileEnd: 20, label: '需要提升' },
    { bucketLabel: '20-40', count: 8, percentileStart: 20, percentileEnd: 40, label: '基础匹配' },
    { bucketLabel: '40-60', count: 18, percentileStart: 40, percentileEnd: 60, label: '良好匹配' },
    { bucketLabel: '60-80', count: 35, percentileStart: 60, percentileEnd: 80, label: '高度匹配' },
    { bucketLabel: '80-100', count: 36, percentileStart: 80, percentileEnd: 100, label: '完美匹配' },
  ];
  const userPercentile = 87; // 用户处于87%分位，属于高度匹配
  return Promise.resolve({ buckets, userPercentile });
}

export async function fetchDetails(page = 1, pageSize = 10) {
  // 模拟恋爱契合度测评明细
  const all = [
    { id: 'item-1', name: '社交活跃度', dimension: '性格匹配度', score: 95, weight: 0.25, updatedAt: '2024-12-19' },
    { id: 'item-2', name: '情感表达方式', dimension: '性格匹配度', score: 88, weight: 0.20, updatedAt: '2024-12-19' },
    { id: 'item-3', name: '冲突处理风格', dimension: '性格匹配度', score: 92, weight: 0.15, updatedAt: '2024-12-19' },
    { id: 'item-4', name: '家庭观念', dimension: '价值观契合', score: 90, weight: 0.30, updatedAt: '2024-12-19' },
    { id: 'item-5', name: '事业与生活平衡', dimension: '价值观契合', score: 82, weight: 0.25, updatedAt: '2024-12-19' },
    { id: 'item-6', name: '金钱观念', dimension: '价值观契合', score: 85, weight: 0.20, updatedAt: '2024-12-19' },
    { id: 'item-7', name: '沟通偏好', dimension: '沟通模式', score: 91, weight: 0.35, updatedAt: '2024-12-19' },
    { id: 'item-8', name: '倾听能力', dimension: '沟通模式', score: 86, weight: 0.30, updatedAt: '2024-12-19' },
    { id: 'item-9', name: '表达需求方式', dimension: '沟通模式', score: 88, weight: 0.25, updatedAt: '2024-12-19' },
    { id: 'item-10', name: '作息习惯', dimension: '生活方式', score: 75, weight: 0.20, updatedAt: '2024-12-19' },
    { id: 'item-11', name: '休闲活动偏好', dimension: '生活方式', score: 82, weight: 0.25, updatedAt: '2024-12-19' },
    { id: 'item-12', name: '健康管理', dimension: '生活方式', score: 78, weight: 0.15, updatedAt: '2024-12-19' },
    { id: 'item-13', name: '关系期待', dimension: '关系期待', score: 94, weight: 0.40, updatedAt: '2024-12-19' },
    { id: 'item-14', name: '未来规划', dimension: '关系期待', score: 89, weight: 0.35, updatedAt: '2024-12-19' },
    { id: 'item-15', name: '亲密关系需求', dimension: '关系期待', score: 91, weight: 0.25, updatedAt: '2024-12-19' },
  ];
  const start = (page - 1) * pageSize;
  const items = all.slice(start, start + pageSize);
  return Promise.resolve({ items, total: all.length });
}

export async function fetchRecommendations() {
  return Promise.resolve([
    {
      id: 'rec-1',
      title: '优化生活方式协调',
      reason: '你的生活方式匹配度相对较低（79分），建议在作息习惯和健康管理方面与潜在伴侣进行更多沟通，寻找共同的生活节奏。',
      actionLabel: '查看生活方式建议',
      actionType: 'complete_test' as const,
      priority: 1,
    },
    {
      id: 'rec-2',
      title: '开始智能匹配',
      reason: '你的整体契合度达到87分，性格匹配和关系期待表现卓越，非常适合开始寻找匹配对象。我们为你准备了高契合度的候选人。',
      actionLabel: '开始匹配',
      actionType: 'start_match' as const,
      priority: 2,
    },
    {
      id: 'rec-3',
      title: '提升沟通技巧',
      reason: '虽然你的沟通模式得分很高（88分），但倾听能力还有提升空间。建议学习主动倾听技巧，这将让你们的沟通更加深入。',
      actionLabel: '学习沟通技巧',
      actionType: 'consult' as const,
      priority: 3,
    },
    {
      id: 'rec-4',
      title: '制定关系发展计划',
      reason: '基于你的关系期待得分（91分），建议制定具体的关系发展计划，包括短期和长期目标，这将帮助你们建立更稳定的关系。',
      actionLabel: '制定计划',
      actionType: 'consult' as const,
      priority: 4,
    },
  ]);
}
