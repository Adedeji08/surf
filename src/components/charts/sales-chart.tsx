import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import Select from "../select";

const SalesChart = () => {
  const chartRef = useRef(null);

  // Updated dates from July 28 to August 3
  const dates = [
    "28 Jul",
    "29 Jul",
    "30 Jul",
    "31 Jul",
    "1 Aug",
    "2 Aug",
    "3 Aug",
  ];

  // Sample data for the week (you can replace with actual data)
  const impressions = [42000, 31500, 21000, 10500, 5250, 2625, 0];
  const clicks = [2500, 1875, 1250, 625, 312, 156, 0];

  useEffect(() => {
    if (!chartRef.current) return;

    const myChart = echarts.init(chartRef.current);

    const option = {
      title: {
        left: "center",
        textStyle: {
          fontSize: 18,
          fontWeight: "bold",
        },
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          label: {
            backgroundColor: "#283b56",
          },
        },
      },
      legend: {
        data: ["Impressions", "Clicks"],
        top: 0,
        right: 0,
      },
      toolbox: {
        feature: {
          saveAsImage: {
            title: "Save as Image",
          },
        },
        right: 20,
        top: 20,
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "15%",
        top: "25%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        boundaryGap: true,
        data: dates,
        axisLabel: {
          interval: 0,
          rotate: 0,
        },
      },
      yAxis: [
        {
          type: "value",
          name: "Impressions",
          position: "left",
          axisLabel: {
            formatter: "{value}",
          },
        },
        {
          type: "value",
          name: "Clicks",
          position: "right",
          axisLabel: {
            formatter: "{value}",
          },
        },
      ],
      series: [
        {
          name: "Impressions",
          type: "line",
          smooth: true,
          data: impressions,
          itemStyle: {
            color: "#F7A35B",
          },
          lineStyle: {
            width: 3,
          },
          emphasis: {
            focus: "series",
          },
        },
        {
          name: "Clicks",
          type: "bar",
          yAxisIndex: 1,
          data: clicks,
          itemStyle: {
            color: "#22D3EE",
          },
          emphasis: {
            focus: "series",
          },
        },
      ],
    };

    myChart.setOption(option);

    const handleResize = () => {
      myChart.resize();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex justify-between mb-4">
        <h3 className="text-base font-semibold mt-2 text-gray-900">
          Summer Sale Promotion 
        </h3>
      </div>

      <div
        ref={chartRef}
        style={{
          width: "100%",
          height: "350px",
          margin: "0 auto",
        }}
      />
    </div>
  );
};

export default SalesChart;
