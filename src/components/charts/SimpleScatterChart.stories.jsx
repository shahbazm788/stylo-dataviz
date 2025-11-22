// src/components/charts/SimpleScatterChart.stories.jsx

import React from 'react';
import CustomThemeProvider from '../../ui/themeProvider/ThemeProvider'; 
import SimpleScatterChart from './SimpleScatterChart';
import { LightTheme, DarkTheme } from '../../ui/themeProvider/themes'; 

// ----------------------------------------------------
// 📊 Dummy Data (X and Y coordinates)
// ----------------------------------------------------
const scatterChartData = [
    { x: 400, y: 240, label: "Point 1" },
    { x: 300, y: 456, label: "Point 2" },
    { x: 500, y: 139, label: "Point 3" },
    { x: 700, y: 480, label: "Point 4" },
    { x: 320, y: 280, label: "Point 5" },
    { x: 500, y: 500, label: "Point 6" },
    { x: 400, y: 320, label: "Point 7" },
    { x: 600, y: 450, label: "Point 8" },
];

// ----------------------------------------------------
// ⚙️ Storybook Meta Configuration
// ----------------------------------------------------
export default {
  title: 'Free Charts/SimpleScatterChart', 
  component: SimpleScatterChart,
  decorators: [
    (Story) => (
      // Scatter Chart کو دکھانے کے لیے کنٹینر
      <div style={{ maxWidth: '750px', margin: '30px auto', height: '420px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    data: {
      control: 'object',
      description: 'Data array for the scatter plot (x, y keys required).',
    },
  },
};

// ----------------------------------------------------
// 💡 STORIES
// ----------------------------------------------------

// 1. Dark Mode Story (Main Visual Appeal)
const DarkTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <SimpleScatterChart {...args} />
  </CustomThemeProvider>
);

export const DarkModeRelationship = DarkTemplate.bind({});
DarkModeRelationship.args = {
  data: scatterChartData,
};
DarkModeRelationship.parameters = {
  docs: { description: { story: 'Showcases the scatter plot in the Dark Theme, highlighting data relationship.' } },
};


// 2. Light Mode Story
const Template = (args) => (
  <CustomThemeProvider theme={LightTheme}>
    <SimpleScatterChart {...args} />
  </CustomThemeProvider>
);

export const LightModeRelationship = Template.bind({});
LightModeRelationship.args = {
  data: scatterChartData,
};
LightModeRelationship.parameters = {
  docs: { description: { story: 'Default view in Light Theme with full data.' } },
};


// 3. Error State Story
const ErrorTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <SimpleScatterChart data={[]} /> {/* Empty array to trigger error */}
  </CustomThemeProvider>
);

export const ErrorState = ErrorTemplate.bind({});
ErrorState.args = {};
ErrorState.parameters = {
  docs: { description: { story: 'Demonstrates the built-in error handling when data is empty.' } },
};