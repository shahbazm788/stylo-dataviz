

```markdown
# 📊 Stylo DataViz - Modern React Charts Library

![Stylo DataViz](https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Stylo+DataViz+-+Beautiful+React+Charts)

## ✨ Introduction

**Stylo DataViz** is a premium React data visualization library built with **TypeScript**, **ReCharts**, and **styled-components**. It delivers enterprise-grade, performant, and beautifully animated charts with seamless dark/light theme support.

🚀 **Live Dashboard Demo:** [https://stylo-dataviz.vercel.app/](https://stylo-dataviz.vercel.app/)

*Experience all charts with real data, themes, and interactions*

### 🎯 Free Tier Components
1. **Modern Pie Chart** - Animated donut charts with gradient effects
2. **Gradient Bar Chart** - Beautiful bar charts with gradient fills  
3. **Simple Single Line Chart** - Smooth line charts with area gradients
4. **Simple Scatter Chart** - Interactive scatter plots

🌐 **Storybook Components:** [View Storybook](https://stylo-dataviz-story-book.vercel.app/)

---

## 🛠 Installation & Setup

### 1. Key Dependencies

Install the following packages in your React project:

```bash
npm install react react-dom styled-components recharts
# OR
yarn add react react-dom styled-components recharts
```

### 2. Theme and Layout Provider Setup (Mandatory)

Stylo DataViz charts require **Theming** and **Layout Context**.
Wrap your application's root component with `CustomThemeProvider` and required layout contexts.

**Required Imports:**

```javascript
import CustomThemeProvider from './ui/themeProvider/ThemeProvider';
import { LayoutProvider } from './components/LayoutContext';
import DashboardLayout from './components/DashboardLayout';
```

**Root File (`App.jsx`) Implementation:**

```javascript
import React, {useState, useEffect} from 'react';
import CustomThemeProvider from './ui/themeProvider/ThemeProvider';
import GradientBarChart from './components/charts/GradientBarChart';
import { LayoutProvider } from './components/LayoutContext';
import DashboardLayout from './components/DashboardLayout';
import SimpleSingleLineChart from './components/charts/SimpleSingleLineChart';
import ModernPieChart from './components/charts/ModernPieChart';
import SimpleScatterChart from './components/charts/SimpleScatterChart';
import styled from 'styled-components';

function App() {
  const [viewPort, setViewPort] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => {
      setViewPort(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <CustomThemeProvider>
        <LayoutProvider>
            <DashboardLayout>
                <ChartsGrid columns={viewPort <= 1080 ? '100%' : '40% 58%'} >
                  <GradientBarChart title="Gradient Bar Chart" />
                  <ModernPieChart title="Modern Pie Chart" />
                </ChartsGrid>
                <ChartsGrid columns={viewPort <= 1080 ? '100%' : '50% 48%'} >
                  <SimpleSingleLineChart title="Simple Single Line Chart" />
                  <SimpleScatterChart title="Simple Scatter Chart" />
                </ChartsGrid>
            </DashboardLayout>
        </LayoutProvider>
    </CustomThemeProvider>
  );
}

export default App;

const ChartsGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: ${(props) => props.columns};
  gap: 30px;
  box-sizing: border-box;
`;
```

---

## 📚 Component Reference & Prop Types

### 📊 Gradient Bar Chart

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| **`propData`** | Array\<Object\> | **Required** | Array of objects with `name` and `value` |
| `title` | string | `"Gradient Bar Chart"` | Chart title |
| `barGap` | number | `6` | Spacing between bars |
| `barSize` | number | `45` | Width of each bar |

**Data Format:**
```javascript
const barData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 }
];
```

### 📈 Simple Single Line Chart

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| **`propData`** | Array\<Object\> | **Required** | Time-series data with `name` and `value` |
| `title` | string | `"Simple Single Line Chart"` | Chart title |
| `lineColor` | string | `"#3B82F6"` | Line color |
| `areaFill` | boolean | `true` | Fill area beneath line |

**Data Format:**
```javascript
const lineData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 }
];
```

### 🥧 Modern Pie Chart

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| **`propData`** | Array\<Object\> | **Required** | Pie/donut slice data |
| `title` | string | `"Modern Pie Chart"` | Chart title |
| `innerRadius` | number | `80` | Donut inner radius |
| `outerRadius` | number | `120` | Donut outer radius |

**Data Format:**
```javascript
const pieData = [
  { name: "Product A", value: 400, color: "#3b82f6" },
  { name: "Product B", value: 300, color: "#ef4444" },
  { name: "Product C", value: 300, color: "#10b981" }
];
```

### 🔵 Simple Scatter Chart

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| **`propData`** | Array\<Object\> | **Required** | Scatter data points |
| `title` | string | `"Simple Scatter Chart"` | Chart title |
| `dotColor` | string | `"#F59E0B"` | Dot color |
| `xAxisLabel` | string | `"Metric A"` | X-Axis label |
| `yAxisLabel` | string | `"Metric B"` | Y-Axis label |

**Data Format:**
```javascript
const scatterData = [
  { x: 100, y: 200, label: "Point A" },
  { x: 150, y: 300, label: "Point B" },
  { x: 200, y: 250, label: "Point C" }
];
```

---

## 🎨 Theme Customization

Modify theme objects to customize your charts:

```javascript
// In your theme files
export const darkTheme = {
  mode: 'dark',
  colors: {
    primary: { main: '#9333ea' }, // Brand primary color
    // ... other color definitions
  },
  // ... typography, spacing, etc.
};
```

Changes automatically propagate to all Free Tier charts.

---

## 🌐 Responsive Layout Control

Responsiveness is handled **via JavaScript**, using `viewPort` state:

```javascript
<ChartsGrid columns={viewPort <= 1080 ? "100%" : "40% 58%"}>
  <GradientBarChart title="Gradient Bar Chart" />
  <ModernPieChart title="Modern Pie Chart" />
</ChartsGrid>
```

* `viewPort <= 1080 ? "100%"` → single-column layout for mobile/tablet
* `"40% 58%"` → two-column layout for desktop

---

## 🆓 Free vs Premium

### Free Tier Includes:
- ✅ **Modern Pie Chart** with animations
- ✅ **Gradient Bar Chart** with hover effects  
- ✅ **Simple Single Line Chart** with area gradients
- ✅ **Simple Scatter Chart** with interactions
- ✅ **Dark/Light theme** support
- ✅ **Responsive** design
- ✅ **Customizable** colors

### 🚀 Premium Tier (Coming Soon):
- 🎯 **Choropleth Maps** with D3.js
- 🎯 **Advanced Treemap** charts  
- 🎯 **Real-time** data streams
- 🎯 **Export** functionality
- 🎯 **Advanced** animations
- 🎯 **Priority** support

---

## ❓ Frequently Asked Questions

### Q: What's the folder structure?
**A:** 
```
src/
├── components/
│   ├── charts/
│   │   ├── GradientBarChart.jsx
│   │   ├── SimpleSingleLineChart.jsx
│   │   ├── ModernPieChart.jsx
│   │   └── SimpleScatterChart.jsx
│   ├── LayoutContext.js
│   └── DashboardLayout.js
├── ui/
│   ├── themeProvider/
│   │   └── ThemeProvider.jsx
│   └── themes/
│       └── index.js
```

### Q: Do I need to modify the layout structure?
**A:** No! Use the exact `App.js` structure provided above.

### Q: Can I use multiple charts together?
**A:** Yes! All charts are independent and can be used together in the `ChartsGrid`.

---


📜 Licensing 

Stylo DataViz — Free Tier License

The Stylo DataViz (Free Version) is released under the MIT License, allowing developers and organizations to use the components with maximum flexibility.

✔ You Are Allowed To:

Use the library in personal, commercial, and client projects

Modify the source code to fit your needs

Integrate, publish, or bundle the components inside your applications

Distribute modified or unmodified versions


⚠ Required Conditions:

You must include the following in all copies or substantial portions of the software:

The original MIT License text, and

The original copyright notice


No additional permissions or purchases are required for Free Tier usage.

❗ Important Notice:

This software is provided “as is”, without any express or implied warranty.
The authors or copyright holders are not liable for:

Claims

Damages

Losses

Or any other liabilities arising from the use of this software


🔒 Premium Version (Separate License)

The upcoming Premium Tier (maps, advanced charts, exports, animations, etc.) will follow a commercial license, which includes:

Extended features

Commercial support

Priority issue resolution

Strict redistribution rules


Free Tier users can upgrade anytime without changing their existing project’s license terms.


---

