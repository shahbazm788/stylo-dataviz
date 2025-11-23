// src/components/charts/SimpleSingleLineChart.js

import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

// ========= Animations =========
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// ========= Styled Components (Updated for flexibility) =========
const ChartWrapper = styled.div`
    width: 100%;
    height: 450px; /* Changed height to min-height for content flexibility */
    display: flex;
    flex-direction: column;
    justify-content: center; /* Center content (for loading/error) */
    align-items: center;
    padding: ${props => props.theme.spacing?.[5] || '20px'};
    border-radius: ${props => props.theme.borderRadius?.xl || '1.2rem'};
    background: ${props => props.theme.mode === "dark"
      ? "linear-gradient(145deg, #0f172a, #1e293b)"
      : "linear-gradient(145deg, #ffffff, #f1f5f9)"};
    box-shadow: ${props => props.theme.mode === "dark"
      ? "0 6px 20px rgba(0,0,0,0.6)"
      : "0 6px 20px rgba(0,0,0,0.1)"};
    animation: ${fadeIn} 0.5s ease-in-out;
    transition: all 0.4s ease;

    /* ... (Hover and internal styles retained) ... */
    
    h4 {
        margin-bottom: 15px;
        color: ${props => props.theme.mode === "dark" ? "#f8fafc" : "#0f172a"};
        text-align: center;
    }
  `
;

// ========= Dummy Data (Single Series) =========
const defaultData = [
    { month: "Jan", sales: 2400 },
    { month: "Feb", sales: 3200 },
    { month: "Mar", sales: 3800 },
    { month: "Apr", sales: 4200 },
    { month: "May", sales: 5000 },
    { month: "Jun", sales: 6100 },
    { month: "Jul", sales: 7000 },
];

// ========= Chart Component =========
const SimpleSingleLineChart = ({ propData }) => { // Prop added for external data
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true); // 💡 Loading State Added

  useEffect(() => {
    setLoading(true);
    // Simulate API call delay
    const timer = setTimeout(() => {
      setChartData(propData || defaultData); // Use propData if available
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [propData]);

  const primaryColor = "#3b82f6";

  // 1. ⏳ Loading Handling
  if (loading)
    return (
      <ChartWrapper>
        <h4>Loading Monthly Sales Trend...</h4>
        <p style={{ color: 'gray', marginTop: '10px' }}>Fetching data, please wait.</p>
        <div style={{ height: 300 }}></div> {/* Placeholder for chart area */}
      </ChartWrapper>
    );

  // 2. ❌ Error Handling
  if (!chartData || !Array.isArray(chartData) || chartData.length === 0) {
    return (
      <ChartWrapper>
        <h4 style={{ color: '#EF4444' }}>
          ❌ Data Error: No Data Available.
        </h4>
        <p style={{ color: 'gray', textAlign: 'center' }}>
          Please provide a valid array of data points for the line chart.
        </p>
        <div style={{ height: 300 }}></div>
      </ChartWrapper>
    );
  }

  return (
    <ChartWrapper>
      <h4>Monthly Sales Trend</h4>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="month" // Assuming data has 'month' key
            tick={{ fill: "#94a3b8", fontSize: 13 }}
          />
          <YAxis tick={{ fill: "#94a3b8", fontSize: 13 }} />
          <Tooltip
            contentStyle={{
              background: "rgba(30,41,59,0.9)",
              color: "#f8fafc",
              borderRadius: "8px",
              border: "none",
            }}
          />

          <Line
            type="monotone"
            dataKey="sales" // Assuming data has 'sales' key
            stroke={primaryColor}
            strokeWidth={3}
            dot={{ r: 3 }}
            activeDot={{ r: 6 }}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export default SimpleSingleLineChart;