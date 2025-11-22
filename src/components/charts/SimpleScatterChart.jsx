// src/components/charts/SimpleScatterChart.js
import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid, // ZAxis removed
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ===================== Animations =====================
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

// ===================== Styled Components =====================
// Theme-aware wrapper retained for high visual quality
const ChartContainer = styled.div(
  ({ theme }) => css`
    width: 100%;
    min-height: 420px;
    border-radius: ${theme.borderRadius.lg};
    padding: ${theme.spacing?.[6] || '30px'};
    background: ${theme.mode === "dark"
      ? "linear-gradient(145deg, #0f172a, #1e293b)"
      : "linear-gradient(145deg, #ffffff, #f1f5f9)"};
    box-shadow: ${theme.mode === "dark"
      ? "0 6px 25px rgba(0,0,0,0.7)"
      : "0 6px 25px rgba(0,0,0,0.15)"};
    display: flex;
    flex-direction: column;
    justify-content: center; /* Centered content after removing header */
    animation: ${fadeIn} 0.5s ease-in-out;
    transition: all 0.4s ease;
  `
);

const Title = styled.h2(
  ({ theme }) => css`
    color: ${theme.mode === "dark" ? "#f1f5f9" : "#0f172a"};
    font-size: ${theme.typography.fontSize.lg};
    font-weight: 600;
    margin-bottom: 16px;
    text-align: center;
  `
);

// ===================== Component =====================
const SimpleScatterChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simplified data, only using X and Y (Z removed)
  const defaultData = [
    { x: 400, y: 240, label: "Point 1" },
    { x: 300, y: 456, label: "Point 2" },
    { x: 500, y: 139, label: "Point 3" },
    { x: 700, y: 480, label: "Point 4" },
    { x: 320, y: 280, label: "Point 5" },
    { x: 500, y: 500, label: "Point 6" },
    { x: 400, y: 320, label: "Point 7" },
    { x: 600, y: 450, label: "Point 8" },
  ];
  
  // Single solid color for free tier
  const primaryColor = "#f59e0b"; // A single standard color

  useEffect(() => {
    // Basic loading simulation retained
    const timer = setTimeout(() => {
      setData(defaultData);
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (loading)
    return (
      <ChartContainer>
        <Title>Loading Scatter Chart...</Title>
        {/* Loading Skeleton removed, replaced by simple text/placeholder */}
        <div style={{ height: 300, textAlign: 'center', color: 'gray' }}>
            <p style={{ marginTop: '120px' }}>Data is loading...</p>
        </div>
      </ChartContainer>
    );
if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <ChartContainer>
        <ChartTitle style={{ color: '#ef4444' }}>
          ❌ Data Error: Please provide valid chart data (array required).
        </ChartTitle>
        {/* ... (Error message detail) */}
      </ChartContainer>
    );
  }
  return (
    <ChartContainer>
      {/* Title is hardcoded or simplified, interactive header removed */}
      <Title>Relationship Scatter Plot</Title> 

      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
          
          {/* Defs/Gradients removed. Will use solid fill. */}

          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.3)" />
          <XAxis
            type="number"
            dataKey="x"
            name="Metric A" // Simplified name
            tick={{ fill: "gray" }}
            label={{ value: "Metric A", position: "bottom", fill: "gray" }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Metric B" // Simplified name
            tick={{ fill: "gray" }}
            label={{
              value: "Metric B",
              angle: -90,
              position: "insideLeft",
              fill: "gray",
            }}
          />
          {/* ZAxis removed (No 3D/Bubble functionality) */}

          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{
              background: "rgba(30,41,59,0.9)",
              color: "#f8fafc",
              borderRadius: "8px",
              border: "none",
              padding: "8px 12px",
            }}
          />
          {/* Legend removed as there is only one dataset now */}
          
          {/* Only one Scatter component for all data, not one per point */}
          <Scatter
            name="Data Points" // Single name for all points
            data={data}
            fill={primaryColor}
            shape="circle"
            // No custom animation/delay, just default active animation
            isAnimationActive={true} 
            radius={5} 
          />
          
        </ScatterChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default SimpleScatterChart;