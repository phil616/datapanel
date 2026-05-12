import { LineChart } from "echarts/charts";
import {
  DataZoomComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  type DataZoomComponentOption,
  type GridComponentOption,
  type LegendComponentOption,
  type TooltipComponentOption,
} from "echarts/components";
import * as echarts from "echarts/core";
import { CanvasRenderer } from "echarts/renderers";
import { ZoomIn } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";
import { Surface } from "../common";
import { useConsoleStore } from "../../store/consoleStore";

echarts.use([LineChart, GridComponent, TooltipComponent, LegendComponent, DataZoomComponent, CanvasRenderer]);

type ChartOption = echarts.ComposeOption<
  GridComponentOption | TooltipComponentOption | LegendComponentOption | DataZoomComponentOption
>;

export function MetricsPanel() {
  const chartRef = useRef<HTMLDivElement>(null);
  const series = useConsoleStore((state) => state.series);
  const liveMode = useConsoleStore((state) => state.liveMode);
  const setLiveMode = useConsoleStore((state) => state.setLiveMode);
  const themeMode = useConsoleStore((state) => state.themeMode);
  const isDark = themeMode === "dark";

  const option = useMemo<ChartOption>(() => ({
    backgroundColor: "transparent",
    animation: false,
    tooltip: {
      trigger: "axis",
      backgroundColor: isDark ? "#18181b" : "#ffffff",
      borderColor: isDark ? "#3f3f46" : "#d4d4d8",
    },
    legend: { top: 0, right: 8, textStyle: { color: isDark ? "#a1a1aa" : "#52525b", fontSize: 11 } },
    grid: { left: 42, right: 18, top: 32, bottom: 36 },
    dataZoom: [{ type: "inside" }, { height: 18, bottom: 8, borderColor: "#27272a" }],
    xAxis: {
      type: "category",
      data: series.map((point) => new Date(point.timestamp).toLocaleTimeString()),
      axisLine: { lineStyle: { color: isDark ? "#3f3f46" : "#d4d4d8" } },
      axisLabel: { color: isDark ? "#71717a" : "#71717a", fontSize: 10 },
    },
    yAxis: [
      {
        type: "value",
        axisLabel: { color: "#71717a", fontSize: 10 },
        splitLine: { lineStyle: { color: isDark ? "#27272a" : "#e4e4e7" } },
      },
    ],
    series: [
      {
        name: "P99 latency",
        type: "line",
        showSymbol: false,
        data: series.map((point) => point.latency),
        lineStyle: { color: "#fb923c", width: 1.5 },
      },
      {
        name: "Throughput",
        type: "line",
        showSymbol: false,
        data: series.map((point) => Math.round(point.throughput / 10)),
        lineStyle: { color: "#38bdf8", width: 1.5 },
      },
      {
        name: "Saturation",
        type: "line",
        showSymbol: false,
        data: series.map((point) => point.saturation),
        lineStyle: { color: "#a3e635", width: 1.5 },
      },
    ],
  }), [isDark, series]);

  useEffect(() => {
    if (!chartRef.current) {
      return;
    }

    const chart = echarts.init(chartRef.current);
    const resize = () => chart.resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      chart.dispose();
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current ? echarts.getInstanceByDom(chartRef.current) : undefined;
    chart?.setOption(option, true);
  }, [option]);

  return (
    <Surface
      title="Realtime Metrics"
      className="min-h-[310px]"
      action={
        <div className="flex items-center gap-2 text-[12px]">
          <ZoomIn size={14} className="text-zinc-500" />
          <label className="flex items-center gap-1 text-zinc-400">
            <input
              type="checkbox"
              checked={liveMode}
              onChange={(event) => setLiveMode(event.target.checked)}
            />
            Live
          </label>
        </div>
      }
    >
      <div ref={chartRef} className="h-[270px] w-full" aria-label="Realtime metrics chart" />
    </Surface>
  );
}
