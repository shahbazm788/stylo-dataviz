// src/components/charts/SimpleSingleLineChart.stories.js

import React from 'react';
import CustomThemeProvider from '../../ui/themeProvider/ThemeProvider';
import SimpleSingleLineChart from './SimpleSingleLineChart';

// 🎯 فرض کریں کہ آپ کے اصل تھیمز یہاں سے امپورٹ ہو رہے ہیں
import { LightTheme, DarkTheme } from '../../themes/index'; 

// ----------------------------------------------------
// 📊 Dummy Data (فرض کریں کہ آپ کے پاس 'month' اور 'sales' کیز ہیں)
// ----------------------------------------------------
const lineChartData = [
    { month: "Jan", sales: 2400 },
    { month: "Feb", sales: 3200 },
    { month: "Mar", sales: 3800 },
    { month: "Apr", sales: 4200 },
    { month: "May", sales: 5000 },
    { month: "Jun", sales: 6100 },
    { month: "Jul", sales: 7000 },
    { month: "Aug", sales: 7500 },
];

// ----------------------------------------------------
// ⚙️ Storybook Meta Configuration
// ----------------------------------------------------
export default {
  title: 'Free Charts/SimpleSingleLineChart',
  component: SimpleSingleLineChart,
  decorators: [
    (Story) => (
      // تاکہ چارٹ کو ایک مخصوص سائز میں دکھایا جا سکے
      <div style={{ maxWidth: '750px', margin: '30px auto', height: '420px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    propData: {
      control: 'object',
      description: 'Data array with time-series data (e.g., month, sales).',
    },
  },
};

// ----------------------------------------------------
// 💡 STORIES
// ----------------------------------------------------

// 1. Light Mode Story
const Template = (args) => (
  <CustomThemeProvider theme={LightTheme}>
    <SimpleSingleLineChart {...args} />
  </CustomThemeProvider>
);

export const LightModeTrend = Template.bind({});
LightModeTrend.args = {
  propData: lineChartData,
};
LightModeTrend.parameters = {
  docs: { description: { story: 'Shows the line chart in Light Theme, demonstrating smooth trend.' } },
};


// 2. Dark Mode Story (Main Visual Appeal)
const DarkTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <SimpleSingleLineChart {...args} />
  </CustomThemeProvider>
);

export const DarkModeTrend = DarkTemplate.bind({});
DarkModeTrend.args = {
  propData: lineChartData,
};
DarkModeTrend.parameters = {
  docs: { description: { story: 'Showcases the chart in the premium Dark Theme with clear contrast.' } },
};

// 3. Error State Story
const ErrorTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <SimpleSingleLineChart propData={[]} /> {/* Empty array to trigger error handling */}
  </CustomThemeProvider>
);

export const DataErrorState = ErrorTemplate.bind({});
DataErrorState.args = {};
DataErrorState.parameters = {
  docs: { description: { story: 'Demonstrates the built-in error handling when data is empty or invalid.' } },
};