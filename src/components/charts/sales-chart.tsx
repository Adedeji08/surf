import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import Select from "../select";

const SalesChart = () => {
  const chartRef = useRef(null);

  // Data from your screenshot
  const dates = [
    "19 Mar",
    "20 Mar",
    "21 Mar",
    "22 Mar",
    "23 Mar",
    "24 Mar",
    "25 Mar",
  ];
  const impressions = [38000, 28500, 19000, 9500, 0, 0, 0];
  const clicks = [2200, 1650, 1100, 550, 0, 0, 0];

  // Calculate totals for the header

  useEffect(() => {
    if (!chartRef.current) return;

    // Initialize chart
    const myChart = echarts.init(chartRef.current);

    // Chart options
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
        rigth: 0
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
        top: "25%", // Adjusted to make space for metrics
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

    // Set chart options
    myChart.setOption(option);

    // Handle window resize
    const handleResize = () => {
      myChart.resize();
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      myChart.dispose();
    };
  }, []);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      {/* Header with metrics */}
      <div className="flex justify-between mb-4">
        <h3 className="text-base font-semibold mt-2 text-gray-900">
          Summer Sale Promotion
        </h3>

        <Select
          name="time"
          options={[
            { value: "day1", label: "Last 7 days" },
            { value: "dat2", label: "last 30 days" },
          ]}
          value="all"
          onChange={() => {}}
        />
      </div>

      {/* Chart container */}
      <div
        ref={chartRef}
        style={{
          width: "100%",
          height: "350px", // Reduced height to accommodate header
          margin: "0 auto",
        }}
      />
    </div>
  );
};

export default SalesChart;
