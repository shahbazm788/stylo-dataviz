
import React, { useState, useEffect } from "react";
import styled, { keyframes, css } from "styled-components";




// 🔹 Animations
export const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
`;

export const pulseGlow = keyframes`
  0%,100% { box-shadow: 0 0 0 rgba(0,0,0,0); }
  50% { box-shadow: 0 0 20px rgba(255,255,255,0.3); }
`;
// 🔹 Styled Components
export const ChartContainer = styled.div(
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