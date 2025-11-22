// src/components/charts/GradientBarChart.js

import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
// Assuming ChartContainer is imported or defined globally/locally.

// 🔥 Animation for smooth bar entry
const grow = keyframes`
  from { transform: scaleY(0); opacity: 0.2; }
  to { transform: scaleY(1); opacity: 1; }
`;

// 🟢 Animated Bar wrapper using styled-components
const AnimatedBar = styled.rect`
  transform-origin: bottom;
  animation: ${grow} 0.9s ease-in-out forwards;
  transition: all 0.3s ease;

  &:hover {
    filter: brightness(1.1);
    transform: scaleY(1.05);
  }
`;

// 🎨 Styled Components (Used for both Chart and Loading/Error states)
const ChartWrapper = styled.div(
  ({ theme }) => css`
    width: 100%;
    min-height: 400px;
    border-radius: ${theme.borderRadius?.xl || "1.2rem"};
    padding: 0 10px 2rem 10px;
    background: ${theme.mode === "dark"
      ? "linear-gradient(145deg, #1f2937, #111827)"
      : "linear-gradient(145deg, #f9fafb, #e5e7eb)"};
    box-shadow: ${theme.shadows?.xl || "0 10px 25px rgba(0, 0, 0, 0.15)"};
    transition: all 0.5s ease-in-out;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  `
);

const H3 = styled.h3(
  ({ theme }) => css`
    width: 100%;
    text-align: center;
    padding: 1rem;
    color: ${theme.colors?.text?.primary || "#111"};
    font-size: ${theme.typography?.fontSize?.lg || "1.25rem"};
    font-weight: 700;
  `
);

const GradientBarChart = ({ propData }) => {
  const [data, setData] = useState(
    Array(12).fill({ name: "", value: 0 })
  );
  // 💡 Loading State added
  const [loading, setLoading] = useState(true);

  const targetData = propData || [
    { name: "Jan", value: 2400 }, { name: "Feb", value: 1398 },
    { name: "Mar", value: 9800 }, { name: "Apr", value: 3908 },
    { name: "May", value: 4800 }, { name: "Jun", value: 3800 },
    { name: "Jul", value: 2800 }, { name: "Aug", value: 3200 },
    { name: "Sep", value: 4000 }, { name: "Oct", value: 1000 },
    { name: "Nov", value: 8000 }, { name: "Dec", value: 4000 },
  ];

  useEffect(() => {
    // 💡 Loading logic added before animation starts
    setLoading(true);

    let frame = 0;
    const duration = 10;
    
    const animationInterval = setInterval(() => {
      frame++;
      setData(
        targetData.map((d) => ({
          ...d,
          value: Math.floor(d.value * (frame / duration)),
        }))
      );
      if (frame === duration) {
        clearInterval(animationInterval);
        setLoading(false); // Animation finished, set loading to false
      }
    }, 20);

    return () => clearInterval(animationInterval);
  }, [propData]);

  // 1. ⏳ Loading Handling
  if (loading)
    return (
      <ChartWrapper>
        <H3>Loading Monthly Revenue...</H3>
        <div style={{ height: 250, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'gray', fontSize: '1.1rem' }}>Chart Data is animating...</p>
        </div>
      </ChartWrapper>
    );

  // 2. ❌ Error Handling
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <ChartWrapper>
        <H3 style={{ color: '#EF4444' }}>
          ❌ Data Error: Invalid or Empty Data Provided.
        </H3>
        <p style={{ color: 'gray', textAlign: 'center' }}>
          Please ensure you pass an array of data objects with 'name' and 'value' keys.
        </p>
      </ChartWrapper>
    );
  }

  const gradients = [
    ["#3B82F6", "#2563EB"], ["#10B981", "#047857"], ["#F59E0B", "#B45309"],
    ["#EF4444", "#991B1B"], ["#8B5CF6", "#6D28D9"], ["#14B8A6", "#0F766E"],
    ["#3B82F6", "#2563EB"], ["#10B981", "#047857"], ["#F59E0B", "#B45309"],
    ["#EF4444", "#991B1B"], ["#8B5CF6", "#6D28D9"], ["#14B8A6", "#0F766E"],
  ];
  
  return (
    <ChartWrapper>
      <H3>Monthly Revenue</H3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data} barSize={45} barGap={6}>
          <defs>
            {gradients.map((g, i) => (
              <linearGradient
                key={i}
                id={`grad-${i}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={g[0]} stopOpacity={0.95} />
                <stop offset="100%" stopColor={g[1]} stopOpacity={0.85} />
              </linearGradient>
            ))}
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="rgba(0,0,0,0.05)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.05)" }}
            contentStyle={{
              background: "rgba(30,30,30,0.9)",
              borderRadius: "10px",
              border: "none",
              color: "#fff",
            }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={`url(#grad-${index % gradients.length})`}
                shape={<AnimatedBar />}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartWrapper>
  );
};

export default GradientBarChart;