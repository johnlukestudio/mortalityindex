'use client';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

export function EChart({
  option,
  height = 320,
  onEvents,
}: {
  option: EChartsOption;
  height?: number | string;
  onEvents?: Record<string, (params: any) => void>;
}) {
  return (
    <div className="echart-container">
      <ReactECharts
        option={option}
        style={{ height, width: '100%' }}
        notMerge
        lazyUpdate
        theme="dark"
        onEvents={onEvents}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}
