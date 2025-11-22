// src/components/charts/ModernPieChart.stories.jsx

import React from 'react';
import CustomThemeProvider from '../../ui/themeProvider/ThemeProvider'; 
import ModernPieChart from './ModernPieChart';
import { LightTheme, DarkTheme } from '../../ui/themeProvider/themes'; 

// ----------------------------------------------------
// 📊 Dummy Data (5 slices)
// ----------------------------------------------------
const pieChartData = [
    { name: "Sales", value: 4300 },
    { name: "Profit", value: 2100 },
    { name: "Revenue", value: 6100 },
    { name: "Orders", value: 3500 },
    { name: "Refunds", value: 900 },
];

// ----------------------------------------------------
// ⚙️ Storybook Meta Configuration
// ----------------------------------------------------
export default {
  title: 'Free Charts/ModernPieChart', 
  component: ModernPieChart,
  decorators: [
    (Story) => (
      // Pie Chart کو دکھانے کے لیے ایک مناسب سائز کا کنٹینر
      <div style={{ maxWidth: '650px', margin: '30px auto', height: '450px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    propData: {
      control: 'object',
      description: 'Data array for the pie chart slices (name, value).',
    },
    // اگر آپ Pie Chart میں colours prop دیتے ہیں تو یہاں شامل کر سکتے ہیں
    propColors: {
      control: 'object',
      description: 'Custom colors for the slices.',
    },
  },
};

// ----------------------------------------------------
// 💡 STORIES
// ----------------------------------------------------

// 1. Dark Mode Story (Focusing on the main design)
const DarkTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <ModernPieChart {...args} />
  </CustomThemeProvider>
);

export const DarkModeDistribution = DarkTemplate.bind({});
DarkModeDistribution.args = {
  propData: pieChartData,
};
DarkModeDistribution.parameters = {
  docs: { description: { story: 'Showcases the elegant Pie Chart design in the Dark Theme.' } },
};


// 2. Light Mode Story
const Template = (args) => (
  <CustomThemeProvider theme={LightTheme}>
    <ModernPieChart {...args} />
  </CustomThemeProvider>
);

export const LightModeDistribution = Template.bind({});
LightModeDistribution.args = {
  propData: pieChartData,
};
LightModeDistribution.parameters = {
  docs: { description: { story: 'Default view in Light Theme with full data.' } },
};


// 3. Error State Story
const ErrorTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <ModernPieChart propData={[]} /> {/* Empty array to trigger error */}
  </CustomThemeProvider>
);

export const ErrorState = ErrorTemplate.bind({});
ErrorState.args = {};
ErrorState.parameters = {
  docs: { description: { story: 'Demonstrates the built-in error handling when data is empty.' } },
};