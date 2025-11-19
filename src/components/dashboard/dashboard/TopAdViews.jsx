import React, { useEffect, useRef } from "react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const TopAdViewsChart = ({ style }) => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (window.topAdChart) window.topAdChart.destroy();

    const ctx = chartRef.current.getContext("2d");

    // ✅ Sample static data
    const adLabels = [
      "3 BHK 1323 Sqft Flat",
      "Elantra for Sale",
      "CORNER LARGEST PLOT",
      "Hyundai Creta",
      "Sell my Phone",
      "The Best Deal",
      "Accountant Job",
      "IPHONE X Exchange",
      "Dodge charger",
      "OnePlus 7 Used",
    ];

    const adViews = [675, 567, 500, 455, 370, 340, 325, 270, 250, 240];

    window.topAdChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: adLabels,
        datasets: [
          {
            label: "Views",
            data: adViews,
            backgroundColor: "#28a745", // ✅ Green color
            borderRadius: 4,
            borderSkipped: false,
            hoverBackgroundColor: "#34d058",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (tooltipItems) => tooltipItems[0].label,
              label: (tooltipItem) => `Views: ${tooltipItem.formattedValue}`,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              autoSkip: false,
              maxRotation: 45,
              minRotation: 45,
              callback: function (value) {
                let label = this.getLabelForValue(value);
                return label.length > 10 ? label.substring(0, 10) + "..." : label;
              },
            },
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
            },
          },
        },
      },
    });

    return () => {
      if (window.topAdChart) window.topAdChart.destroy();
    };
  }, []);

  return (
    <div className={`dashboard-box main-box-in-row mb-0 ${style.dashboard_chart}`}>
      <div className="headline">
        <h4>Your Top Ad Views</h4>
      </div>
      <div className="content">
        {/* ✅ Chart container same as original */}
        <div
          className="chart"
          style={{
            position: "relative",
            height: "372px",
          }}
        >
          <canvas
            id="chart"
            ref={chartRef}
            className="chartjs-render-monitor"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
            }}
          ></canvas>
        </div>
      </div>
    </div>
  );
};

export default TopAdViewsChart;
