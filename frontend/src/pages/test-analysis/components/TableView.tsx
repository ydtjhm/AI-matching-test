import React, { useMemo, useState } from 'react';
import { DetailItem } from '../types/testAnalysis';

type TableViewProps = {
  items: DetailItem[];
  total: number;
};

export const TableView: React.FC<TableViewProps> = ({ items, total }) => {
  const [sortKey, setSortKey] = useState<'score' | 'weight' | 'updatedAt'>('score');
  const [asc, setAsc] = useState<boolean>(false);

  const sorted = useMemo(() => {
    const copy = [...items];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av < bv) return asc ? -1 : 1;
      if (av > bv) return asc ? 1 : -1;
      return 0;
    });
    return copy;
  }, [items, sortKey, asc]);

  function onSort(key: 'score' | 'weight' | 'updatedAt') {
    if (sortKey === key) {
      setAsc(!asc);
    } else {
      setSortKey(key);
      setAsc(false);
    }
  }

  function exportCSV() {
    const header = 'id,name,dimension,score,weight,updatedAt\n';
    const lines = items.map(i => `${i.id},${i.name},${i.dimension},${i.score},${i.weight},${i.updatedAt}`).join('\n');
    const csv = header + lines;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'analysis-details.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-md bg-purple-100 text-purple-700 grid place-items-center font-bold">
            📋
          </div>
          <h3 className="text-lg font-semibold text-gray-900">详细数据</h3>
          <span className="text-sm text-gray-600">（共 {total} 条）</span>
        </div>
        <button 
          onClick={exportCSV} 
          className="inline-flex items-center rounded-md bg-rose-600 px-4 py-2 text-white text-sm font-medium shadow hover:bg-rose-500 transition-colors"
        >
          导出CSV
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-3 pr-4 font-medium">题项</th>
              <th className="py-3 pr-4 font-medium">维度</th>
              <th className="py-3 pr-4 font-medium cursor-pointer hover:text-gray-700" onClick={() => onSort('score')}>
                分数 {sortKey === 'score' && (asc ? '↑' : '↓')}
              </th>
              <th className="py-3 pr-4 font-medium cursor-pointer hover:text-gray-700" onClick={() => onSort('weight')}>
                权重 {sortKey === 'weight' && (asc ? '↑' : '↓')}
              </th>
              <th className="py-3 pr-4 font-medium cursor-pointer hover:text-gray-700" onClick={() => onSort('updatedAt')}>
                更新时间 {sortKey === 'updatedAt' && (asc ? '↑' : '↓')}
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((i) => (
              <tr key={i.id} className="border-b hover:bg-gray-50">
                <td className="py-3 pr-4 text-gray-700">{i.name}</td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {i.dimension}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                    {i.score}
                  </span>
                </td>
                <td className="py-3 pr-4 text-gray-700">{i.weight.toFixed(1)}</td>
                <td className="py-3 pr-4 text-gray-700">{i.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
