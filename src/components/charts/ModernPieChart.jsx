import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

// 🔹 Animations
const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;



// 🔹 Styled Components
const ChartContainer = styled.div(
  ({ theme }) => css`
    width: 100%;
    height: 420px;
    border-radius: ${theme.borderRadius.xl};
    padding: ${theme.spacing[5]};
    background: ${theme.mode === "dark"
      ? "linear-gradient(145deg, #0f172a, #1e293b)"
      : "linear-gradient(145deg, #ffffff, #f1f5f9)"};
    box-shadow: ${theme.mode === "dark"
      ? "0 8px 25px rgba(0,0,0,0.7)"
      : "0 8px 25px rgba(0,0,0,0.15)"};
    animation: ${fadeIn} 0.5s ease-in-out;
    transition: all 0.4s ease;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    &:hover {
      transform: translateY(-3px);
      box-shadow: ${theme.mode === "dark"
        ? "0 12px 30px rgba(0,0,0,0.8)"
        : "0 12px 30px rgba(0,0,0,0.25)"};
    }
  `
);

const ChartTitle = styled.h3(
  ({ theme }) => css`
    color: ${theme.mode === "dark" ? "#e2e8f0" : "#1e293b"};
    font-size: ${theme.typography.fontSize.lg};
    font-weight: 600;
    text-align: center;
    margin-bottom: ${theme.spacing[4]};
  `
);

const LegendBox = styled.div(
  ({ theme }) => css`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    margin-top: ${theme.spacing[4]};
    gap: ${theme.spacing[4]};
  `
);

const LegendItem = styled.div(
  ({ color, theme }) => css`
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${theme.mode === "dark" ? "#cbd5e1" : "#334155"};
    font-size: ${theme.typography.fontSize.sm};
    font-weight: 500;

    &::before {
      content: "";
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: ${color};
   
    }
  `
);

// 🔹 Component
const ModernPieChart = ({
  title = "Business Distribution",
  data: propData,
  colors: propColors,
}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const themeColors = propColors || [
    "#3b82f6", // Blue
    "#22c55e", // Green
    "#f59e0b", // Yellow
    "#ef4444", // Red
    "#8b5cf6", // Purple
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setData(
        propData || [
          { name: "Sales", value: 4300 },
          { name: "Profit", value: 2100 },
          { name: "Revenue", value: 6100 },
          { name: "Orders", value: 3500 },
          { name: "Refunds", value: 900 },
        ]
      );
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [propData]);

  if (loading)
    return (
      <ChartContainer>
        <ChartTitle>Loading Chart...</ChartTitle>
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
      <ChartTitle>{title}</ChartTitle>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <defs>
            {themeColors.map((color, i) => (
              <linearGradient key={i} id={`grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.9} />
                <stop offset="100%" stopColor={color} stopOpacity={0.4} />
              </linearGradient>
            ))}
          </defs>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) =>
              `${name} ${(percent * 100).toFixed(0)}%`
            }
            outerRadius={130}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            animationDuration={1200}
            isAnimationActive={true}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={`url(#grad-${index})`} />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              background: "rgba(30,41,59,0.9)",
              color: "#f8fafc",
              borderRadius: "8px",
              border: "none",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      <LegendBox>
        {data.map((entry, index) => (
          <LegendItem key={index} color={themeColors[index]}>
            {entry.name}: {entry.value}
          </LegendItem>
        ))}
      </LegendBox>
    </ChartContainer>
  );
};

export default ModernPieChart;