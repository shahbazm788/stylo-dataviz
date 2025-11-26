 
# [Stylo DataViz](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Stylo+DataViz+-+Beautiful+React+Charts)

## ✨ Introduction

**Stylo DataViz** is a modern React data visualization library built with **JavaScript (ESM)**, **ReCharts**, and **styled-components**. It delivers enterprise-grade, performant, and beautifully animated charts with seamless dark/light theme support.

🚀 **Live Dashboard Demo:** [https://stylo-dataviz.vercel.app/](https://stylo-dataviz.vercel.app/)

*Experience all charts with real data, themes, and interactions.*

### 🎯 Free Tier Components
1. **Modern Pie Chart** - Animated donut charts with gradient effects
2. **Gradient Bar Chart** - Beautiful bar charts with gradient fills  
3. **Simple Single Line Chart** - Smooth line charts with area gradients
4. **Simple Scatter Chart** - Interactive scatter plots

🌐 **Storybook Components:** [View Storybook](https://stylo-dataviz-story-book.vercel.app/)

---

## 🛠 Installation (NPM)

Install Stylo DataViz in your project:

```bash
npm install stylo-dataviz
# OR
yarn add stylo-dataviz

🚀 Basic Usage
Import charts anywhere — all charts are fully independent:
import {
  GradientBarChart,
  ModernPieChart,
  SimpleSingleLineChart,
  SimpleScatterChart,
  baseTheme
} from "stylo-dataviz";

You can place the charts anywhere inside your app without any mandatory layout or provider.
🎨 Theme Setup (Flexible)
Stylo DataViz does not require a custom provider. If you already use a ThemeProvider (e.g., styled-components), merge our baseTheme into your theme for consistent styling.
1. Merging with an Existing Theme
import { ThemeProvider } from "styled-components";
import { baseTheme } from "stylo-dataviz";

const myTheme = {
  ...baseTheme,
  colors: {
    ...baseTheme.colors,
    primary: "#06b6d4",
    text: "#222"
  }
};

function App() {
  return (
    <ThemeProvider theme={myTheme}>
      <GradientBarChart title="Gradient Bar Chart" />
    </ThemeProvider>
  );
}

✔ Charts work anywhere | ✔ No mandatory provider | ✔ Merge baseTheme for consistent styling
2. Dark/Light Theme Switching (Manual)
You can use the official lightTheme and darkTheme directly by importing them:
import { ThemeProvider } from "styled-components";
import { darkTheme, lightTheme } from "stylo-dataviz"; 

const selectedTheme = isDarkMode ? darkTheme : lightTheme;

function App({ isDarkMode }) {
  return (
    <ThemeProvider theme={selectedTheme}>
      <GradientBarChart />
    </ThemeProvider>
  );
}

3. Optional: Full Stylo Setup and Theme Switcher
If you don’t have a theming setup, you can use our built-in provider and ThemeSwitcher component.
import {
  CustomThemeProvider,
  ThemeSwitcher,
  GradientBarChart
} from "stylo-dataviz";

function App() {
  return (
    <CustomThemeProvider>
      <header style={{ padding: '10px', textAlign: 'right' }}>
        <ThemeSwitcher /> {/* Display the toggle button */}
      </header>
      
      <main>
        <GradientBarChart />
      </main>
    </CustomThemeProvider>
  );
}

📚 Component Reference & Prop Types
📊 Gradient Bar Chart
| Prop | Type | Default | Description |
|---|---|---|---|
| data | Array<BarDataItem> | Required | Array of data objects (e.g., { name: "Jan", sales: 4000 }) |
| config | BarChartConfig | Required | Object defining dataKeys (e.g., ['sales', 'revenue']), xAxisKey, and chart layout. |
| title | string | "Gradient Bar Chart" | Chart title |
| height | number | string | 500 |
Data Format Example (Multi-Bar Support):
const barData = [
  { name: "Jan", sales: 4000, revenue: 2400 },
  { name: "Feb", sales: 3000, revenue: 1398 },
  { name: "Mar", sales: 5000, revenue: 2800 }
];
// config must specify: dataKeys: ['sales', 'revenue'] and xAxisKey: 'name'

📈 Simple Single Line Chart
| Prop | Type | Default | Description |
|---|---|---|---|
| propData | Array<Object> | Required | Time-series data with name and value |
| title | string | "Simple Single Line Chart" | Chart title |
| lineColor | string | "#3B82F6" | Line color |
| areaFill | boolean | true | Fill area beneath line |
Data Format:
const lineData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 }
];

🥧 Modern Pie Chart
| Prop | Type | Default | Description |
|---|---|---|---|
| propData | Array<Object> | Required | Pie/donut slice data |
| title | string | "Modern Pie Chart" | Chart title |
| innerRadius | number | 80 | Donut inner radius |
| outerRadius | number | 120 | Donut outer radius |
Data Format:
const pieData = [
  { name: "Product A", value: 400, color: "#3b82f6" },
  { name: "Product B", value: 300, color: "#ef4444" },
  { name: "Product C", value: 300, color: "#10b981" }
];

🔵 Simple Scatter Chart
| Prop | Type | Default | Description |
|---|---|---|---|
| propData | Array<Object> | Required | Scatter data points |
| title | string | "Simple Scatter Chart" | Chart title |
| dotColor | string | "#F59E0B" | Dot color |
| xAxisLabel | string | "Metric A" | X-Axis label |
| yAxisLabel | string | "Metric B" | Y-Axis label |
Data Format:
const scatterData = [
  { x: 100, y: 200, label: "Point A" },
  { x: 150, y: 300, label: "Point B" },
  { x: 200, y: 250, label: "Point C" }
];

🌐 Responsive Layout Control (Legacy Note)
Note: For maximum flexibility, we recommend handling layout with standard CSS Grid/Flexbox in your application.
Responsiveness is handled via JavaScript, using viewPort state (if you use the old ChartsGrid component):
<ChartsGrid columns={viewPort <= 1080 ? "100%" : "40% 58%"}>
  <GradientBarChart title="Gradient Bar Chart" />
  <ModernPieChart title="Modern Pie Chart" />
</ChartsGrid>

 * viewPort <= 1080 ? "100%" → single-column layout for mobile/tablet
 * "40% 58%" → two-column layout for desktop
🆓 Free vs Premium
Free Tier Includes:
 * ✅ Modern Pie Chart with animations
 * ✅ Gradient Bar Chart with hover effects
 * ✅ Simple Single Line Chart with area gradients
 * ✅ Simple Scatter Chart with interactions
 * ✅ Dark/Light theme support
 * ✅ Responsive design
 * ✅ Customizable colors
🚀 Premium Tier (Coming Soon):
 * 🎯 Choropleth Maps with D3.js
 * 🎯 Advanced Treemap charts
 * 🎯 Real-time data streams
 * 🎯 Export functionality
 * 🎯 Advanced animations
 * 🎯 Priority support
❓ Frequently Asked Questions
Q: Can I use charts independently?
A: Yes! All charts are fully independent. You can place them anywhere in your app and optionally merge baseTheme into your theme for consistent styling.
Q: Do I need to use our custom provider?
A: No. Using CustomThemeProvider is optional. You can use your own ThemeProvider or no provider at all.
Q: What's the folder structure?
A: ```
src/
├── components/
│   ├── charts/
│   ├── ThemeSwitcher.jsx         // Exported Theme Switcher
│   ├── LayoutContext.js          // Optional context
│   └── DashboardLayout.js        // Optional layout
├── ui/
│   ├── themeProvider/
│   │   └── ThemeProvider.jsx
│   └── themes/
│       └── index.js              // Exports lightTheme, darkTheme

---

📜 Licensing 

Stylo DataViz (Free Version) is released under the MIT License, allowing developers and organizations to freely use, modify, integrate, and distribute the components.

✔ You may:

Use in personal or commercial projects
Modify the source code
Bundle inside applications
Distribute modified or unmodified versions

⚠ Required Conditions:

Include the original MIT License and copyright notice.

❗ Provided “as is” without any warranty. Authors are not liable for claims, damages, or losses.

🔒 Premium Version (Separate License):

Maps, advanced charts, export, animations
Commercial support
Strict redistribution rules
Priority issue resolution

Free Tier users can upgrade anytime without affecting existing projects.

----