// src/components/charts/GradientBarChart.stories.js

import React from 'react';
import CustomThemeProvider from '../../ui/themeProvider/ThemeProvider';

import GradientBarChart from './GradientBarChart'; // آپ کا چارٹ کمپونینٹ
import { LightTheme, DarkTheme } from '../../ui/themeProvider/themes'; // آپ کے تھیمز


// ----------------------------------------------------
// 📊 Dummy Data
// ----------------------------------------------------
const dummyData = [
  { name: "Jan", value: 2400 },
  { name: "Feb", value: 1398 },
  { name: "Mar", value: 9800 },
  { name: "Apr", value: 3908 },
  { name: "May", value: 4800 },
  { name: "Jun", value: 3800 },
  { name: "Jul", value: 2800 },
  { name: "Aug", value: 3200 },
  { name: "Sep", value: 4000 },
  { name: "Oct", value: 1000 },
  { name: "Nov", value: 8000 },
  { name: "Dec", value: 4000 },
];

// ----------------------------------------------------
// ⚙️ Storybook Meta Configuration
// ----------------------------------------------------
export default {
  title: 'Free Charts/GradientBarChart', // Storybook میں کہاں نظر آئے گا
  component: GradientBarChart,
  decorators: [
    (Story) => (
      // تاکہ چارٹ کو ایک مخصوص سائز میں دکھایا جا سکے
      <div style={{ maxWidth: '700px', margin: '30px auto', height: '400px' }}>
        <Story />
      </div>
    ),
  ],
  // Props کو کنٹرول کرنے کی اجازت دیتا ہے
  argTypes: {
    propData: {
      control: 'object',
      description: 'Data array for the chart.',
    },
  },
};

// ----------------------------------------------------
// 💡 STORIES
// ----------------------------------------------------

// 1. Light Mode Story
const Template = (args) => (
  <CustomThemeProvider theme={LightTheme}>
    <GradientBarChart {...args} />
  </CustomThemeProvider>
);

export const LightMode = Template.bind({});
LightMode.args = {
  propData: dummyData,
};
LightMode.parameters = {
  docs: { description: { story: 'Default view in Light Theme with full data.' } },
};


// 2. Dark Mode Story (Your main visual appeal)
const DarkTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <GradientBarChart {...args} />
  </CustomThemeProvider>
);

export const DarkMode = DarkTemplate.bind({});
DarkMode.args = {
  propData: dummyData,
};
DarkMode.parameters = {
  docs: { description: { story: 'Showcases the chart in the premium Dark Theme.' } },
};

// 3. Error State Story
const ErrorTemplate = (args) => (
  <CustomThemeProvider theme={DarkTheme}>
    <GradientBarChart propData={[]} /> {/* Empty array to trigger error */}
  </CustomThemeProvider>
);

export const ErrorState = ErrorTemplate.bind({});
ErrorState.args = {};
ErrorState.parameters = {
  docs: { description: { story: 'Demonstrates the built-in error handling when data is empty.' } },
};