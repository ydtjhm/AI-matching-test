import { useEffect, useState } from 'react';
import { fetchAnalysisOverview, fetchTrendData, fetchDistributionData, fetchDetails, fetchRecommendations } from '../services/testAnalysis.api';
import { 
  OverviewResponse, 
  TimeSeriesPoint, 
  DistributionResponse, 
  DetailsResponse, 
  Recommendation 
} from '../types/testAnalysis';

export function useTestAnalysis() {
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [trend, setTrend] = useState<TimeSeriesPoint[]>([]);
  const [distribution, setDistribution] = useState<DistributionResponse | null>(null);
  const [details, setDetails] = useState<DetailsResponse | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      fetchAnalysisOverview(),
      fetchTrendData(),
      fetchDistributionData(),
      fetchDetails(1, 10),
      fetchRecommendations(),
    ])
      .then(([overview, trendRes, distRes, detailsRes, recsRes]) => {
        if (!mounted) return;
        setData(overview);
        setTrend(trendRes);
        setDistribution(distRes);
        setDetails(detailsRes);
        setRecommendations(recsRes);
      })
      .catch((e) => {
        if (!mounted) return;
        setError(e?.message || '加载失败');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { data, trend, distribution, details, recommendations, loading, error };
}
