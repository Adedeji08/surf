import React from "react";
import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";

// Define the data structure for chart data points
interface ChartDataPoint {
  date: string;
  users: number;
  sessions: number;
  bandwidth: number;
  impressions: number;
}

interface DashboardChartProps {
  data: ChartDataPoint[];
  title?: string;
  height?: string | number;
}

const DashboardChart: React.FC<DashboardChartProps> = ({ 
  data, 
  title = "Summary statistics",
  height = 400 
}) => {
  // Extract data for the chart
  const categories = data.map(item => item.date);
  const usersData = data.map(item => item.users);
  const sessionsData = data.map(item => item.sessions);
  const bandwidthData = data.map(item => item.bandwidth);
  const impressionsData = data.map(item => item.impressions);

  const option: echarts.EChartsOption = {
    title: {
      text: title,
      textStyle: {
        fontSize: 16,
        fontWeight: 600,
        color: '#1F2937'
      },
      left: 0,
      top: 0
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "cross",
        label: {
          backgroundColor: "#6366F1"
        }
      },
      backgroundColor: "#FFFFFF",
      borderColor: "#E5E7EB",
      borderWidth: 1,
      textStyle: {
        color: "#374151"
      },
      formatter: function(params: any) {
        let result = `<div style="font-weight: 600; margin-bottom: 4px;">${params[0].axisValue}</div>`;
        params.forEach((param: any) => {
          const color = param.color;
          const seriesName = param.seriesName;
          const value = param?.value?.toLocaleString();
          result += `
            <div style="display: flex; align-items: center; margin: 2px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background-color: ${color}; border-radius: 50%; margin-right: 8px;"></span>
              <span style="color: #6B7280; margin-right: 8px;">${seriesName}:</span>
              <span style="font-weight: 600; color: #111827;">${value}</span>
            </div>
          `;
        });
        return result;
      }
    },
    legend: {
      data: ["Online users", "Sessions", "Bandwidth", "Impressions"],
      top: 30,
      left: 0,
      textStyle: {
        color: "#6B7280",
        fontSize: 14
      },
      itemWidth: 12,
      itemHeight: 12
    },
    grid: {
      left: 60,
      right: 40,
      top: 80,
      bottom: 60,
      containLabel: false
    },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: categories,
      axisLine: {
        lineStyle: {
          color: "#E5E7EB"
        }
      },
      axisTick: {
        lineStyle: {
          color: "#E5E7EB"
        }
      },
      axisLabel: {
        color: "#6B7280",
        fontSize: 12,
        formatter: function(value: string) {
          // Format date labels to be more readable
          return value.length > 10 ? value.substring(0, 10) : value;
        }
      }
    },
    yAxis: [
      {
        type: "value",
        name: "",
        nameTextStyle: {
          color: "#6B7280",
          fontSize: 12
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          formatter: function(value: number) {
            if (value >= 1000) {
              return (value / 1000).toFixed(0) + 'k';
            }
            return value.toString();
          }
        },
        splitLine: {
          lineStyle: {
            color: "#F3F4F6",
            type: "solid"
          }
        }
      },
      {
        type: "value",
        name: "",
        position: "right",
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        axisLabel: {
          color: "#6B7280",
          fontSize: 12,
          formatter: function(value: number) {
            return value.toString();
          }
        },
        splitLine: {
          show: false
        }
      }
    ],
    series: [
      {
        name: "Online users",
        type: "bar",
        yAxisIndex: 0,
        barWidth: '60%',
        itemStyle: {
          color: "#22D3EE",
          borderRadius: [4, 4, 0, 0]
        },
        data: usersData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(34, 211, 238, 0.3)'
          }
        }
      },
      {
        name: "Sessions",
        type: "line",
        yAxisIndex: 1,
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: {
          color: "#F97316",
          width: 3
        },
        itemStyle: {
          color: "#F97316",
          borderColor: "#FFFFFF",
          borderWidth: 2
        },
        data: sessionsData,
        emphasis: {
          focus: 'series',
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(249, 115, 22, 0.3)'
          }
        }
      },
      {
        name: "Bandwidth",
        type: "line",
        yAxisIndex: 1,
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: {
          color: "#10B981",
          width: 3
        },
        itemStyle: {
          color: "#10B981",
          borderColor: "#FFFFFF",
          borderWidth: 2
        },
        data: bandwidthData,
        emphasis: {
          focus: 'series',
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(16, 185, 129, 0.3)'
          }
        }
      },
      {
        name: "Impressions",
        type: "line",
        yAxisIndex: 1,
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: {
          color: "#3B82F6",
          width: 3
        },
        itemStyle: {
          color: "#3B82F6",
          borderColor: "#FFFFFF",
          borderWidth: 2
        },
        data: impressionsData,
        emphasis: {
          focus: 'series',
          itemStyle: {
            shadowBlur: 10,
            shadowColor: 'rgba(59, 130, 246, 0.3)'
          }
        }
      }
    ]
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mt-8">
      <ReactECharts 
        option={option} 
        style={{ height: height, width: '100%' }}
        opts={{ renderer: 'svg' }}
      />
    </div>
  );
};

export default DashboardChart;