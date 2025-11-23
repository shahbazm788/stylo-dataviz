


# 📖 Stylo DataViz - Free Charts Package (README)

##  Introduction

**Stylo DataViz** is a modern, high-quality data visualization library built with React, ReCharts and `styled-components`. It focuses on providing performant, responsive, and aesthetically pleasing charts that seamlessly integrate Dark and Light themes.

The Free Tier provides four essential, production-ready chart components:

1.  **Gradient Bar Chart**
2.  **Simple Single Line Chart**
3.  **Modern Pie Chart**
4.  **Simple Scatter Chart**

-----

## 🛠️ Installation & Setup

### 1\. Key Dependencies

Ensure the following packages are installed in your React project:

```bash
npm install react react-dom styled-components recharts
# OR
yarn add react react-dom styled-components recharts
```



### 2\. Theme and Layout Provider Setup (Mandatory)

Stylo DataViz charts are designed to work within a specific **Theming** and **Layout Context**.

To use the charts, you must wrap your application's root component with both the `CustomThemeProvider` and the necessary **Layout Contexts** provided by the package.

**Required Imports:**

```jsx
// Ensure you import the LayoutProvider from your source directory
import { LayoutProvider } from './src/components/LayoutContext';
// DashboardLayout will be used to structure the page
import DashboardLayout from './src/components/DashboardLayout'; 
// Import your theme definitions
import { darkTheme } from './src/ui/themes/index.js'; 
```

**Implementation in your Root File (`App.jsx`):**

```jsx
// 💡 Note: The CustomThemeProvider can be used without passing a theme prop, 
// if it contains internal logic to default to dark/light mode.

function App() {
  return (
    // 1. Theme Provider is the outermost wrapper
    <CustomThemeProvider theme={darkTheme}> 
        {/* 2. LayoutProvider manages global UI state (sidebar, theme toggle logic) */}
        <LayoutProvider> 
            {/* 3. DashboardLayout provides the main structure (header/sidebar/content area) */}
            <DashboardLayout> 
                {/* Your content and charts go here as children */}
                <ChartsContainer /> 
            </DashboardLayout>
        </LayoutProvider>
    </CustomThemeProvider>
  );
}
export default App;
```

## 🚀 Component Usage (Revised)

### 2\. Rendering Charts in the Layout

All charts should be placed inside a container (like your `ChartsGrid` or directly inside `DashboardLayout` as children) which is wrapped by the `DashboardLayout`.

**Usage Example (`ChartsContainer.jsx`):**

```jsx
import styled from 'styled-components';
import GradientBarChart from './src/components/charts/GradientBarChart.jsx';
// ... other chart imports

// You must determine the columns based on your responsive logic
const DESKTOP_COLUMNS = "40% 58%"; 

const ChartsContainer = () => (
    <>
        <ChartsGrid columns={DESKTOP_COLUMNS} >
            <GradientBarChart propData={data1} title="Quarterly Sales" />
            <ModernPieChart propData={data2} title="Market Share" />
        </ChartsGrid>
        {/* ... more charts ... */}
    </>
);

export default ChartsContainer;

// The ChartsGrid component definition is necessary for styling:
const ChartsGrid = styled.div`
  width: 100%;
  display: grid;
  /* Columns will be dynamic based on the prop passed */
  grid-template-columns: ${(props) => props.columns};
  gap: 1%;
  box-sizing: border-box;
  /* Add Media Queries here or ensure they are handled globally */
`;
```


All charts are imported and used like standard React components.

### 1\. Importing a Chart

```jsx
import GradientBarChart from './src/components/charts/GradientBarChart.jsx';
// OR
import SimpleSingleLineChart from './src/components/charts/SimpleSingleLineChart.jsx';
```

### 2\. Passing Data (The `propData` Prop)

All Stylo DataViz charts accept their required data through a single mandatory prop: **`propData`** (an Array of Objects).

```jsx
const chartData = [
  { name: "Q1", value: 4500 },
  { name: "Q2", value: 7800 },
];

// Rendering the chart:
<GradientBarChart propData={chartData} />
```

-----

## 📚 Component Reference & Prop Types

Below are the required data structures and component-specific props.

### A. Gradient Bar Chart

| Prop Name | Type | Description | Required Data Structure (Example) |
| :--- | :--- | :--- | :--- |
| **`propData`** | Array\<Object\> | **(Mandatory)** Array of objects containing the category name and corresponding value. | `[{ name: string, value: number }]` |
| `barGap` | Number | Spacing between the bars in pixels. | Default: `6` |
| `barSize` | Number | Width of each bar in pixels. | Default: `45` |

### B. Simple Single Line Chart

| Prop Name | Type | Description | Required Data Structure (Example) |
| :--- | :--- | :--- | :--- |
| **`propData`** | Array\<Object\> | **(Mandatory)** Array of time-series data (e.g., month/date and sales/value). | `[{ month: string, sales: number }]` |
| `lineColor` | String | Hex or CSS color code for the main line. | Default: `"#3B82F6"` |
| `areaFill` | Boolean | Whether to fill the area beneath the line with a gradient. | Default: `true` |

### C. Modern Pie Chart

| Prop Name | Type | Description | Required Data Structure (Example) |
| :--- | :--- | :--- | :--- |
| **`propData`** | Array\<Object\> | **(Mandatory)** Data array for pie/donut slices. | `[{ name: string, value: number, color: string }]` |
| `innerRadius` | Number | Inner radius for the donut chart. Set to `0` for a standard Pie Chart. | Default: `80` |
| `outerRadius` | Number | Outer radius of the chart slices. | Default: `120` |

### D. Simple Scatter Chart

| Prop Name | Type | Description | Required Data Structure (Example) |
| :--- | :--- | :--- | :--- |
| **`propData`** | Array\<Object\> | **(Mandatory)** Array of data points, typically with x and y coordinates. | `[{ x: number, y: number, label?: string }]` |
| `dotColor` | String | Hex color for the scatter dots. | Default: `"#F59E0B"` |
| `xAxisLabel` | String | Label for the X-Axis. | Default: `"Metric A"` |
| `yAxisLabel` | String | Label for the Y-Axis. | Default: `"Metric B"` |
-----



## 🎨 5. Theme Customization (Dressing up your Charts)

Stylo DataViz is designed to seamlessly integrate with your existing brand identity. You can easily modify the primary colors, typography, and spacing by editing the theme object.

### How to Customize Your Theme:

1.  **Locate the Theme File:**
    Navigate to the source file where your theme object is defined:
    ```
    ./src/ui/themes/index.js
    ```
2.  **Edit Theme Properties:**
    Inside `index.js`, you will find `darkTheme` and `lightTheme` objects. You can modify any property, such as:
      * **Primary Colors:** Change the hex codes for `colors.primary.main` or `colors.secondary.main`.
      * **Backgrounds:** Adjust `colors.background.primary` and `colors.background.secondary`.
      * **Typography:** Update fonts and sizes in the `typography` object.

<!-- end list -->

```javascript
// Example of how to change the primary color in darkTheme:
export const darkTheme = {
    mode: 'dark',
    colors: {
        // Change this to your Brand's main color
        primary: {
            main: '#9333ea', // Changed from default to purple
        },
        // ... (other colors)
    },
    // ... (other properties)
};
```

The changes will automatically propagate to all four Free Tier charts.

-----





## 6\. Responsive Layout Control 

We manage responsiveness not through traditional CSS Media Queries within the component itself, but through a **JavaScript-driven approach** using the `viewPort` state (controlled by `window.innerWidth`) passed to the `columns` prop.

This provides maximum flexibility for integrating the charts into various dashboard layouts.

### Implementation Example (Usage)

To control the layout structure based on the screen size, implement the following logic in your parent component (e.g., `App.jsx`):

```jsx
// 1. Get viewport state (as demonstrated with useState/useEffect hook)
// const [viewPort, setViewPort] = useState(window.innerWidth);

// 2. Pass dynamic column string to ChartsGrid
<ChartsGrid columns={viewPort <= 1080 ? `100%` : `40% 58%`}>
    <GradientBarChart title="Gradient Bar Chart" />
    <ModernPieChart title="Modern Pie Chart" />
</ChartsGrid>
```

### Explanation:

  * \*\*` viewPort <= 1080 ?  `100%`** : When the screen width is $1080px$ or less, the grid collapses to a single column (`100%\`). This acts as the **Mobile/Tablet Media Query**.
  * **` :  `40% 58%\`\`**: For wider screens (desktop), the grid maintains two distinct columns ($40\%$ and $58\%$).

### Corresponding CSS (`ChartsGrid` Styled Component)

The `ChartsGrid` component receives the dynamic string and applies it directly:

```jsx
const ChartsGrid = styled.div`
  width: 100%;
  display: grid;
  /* Columns are determined by the prop: '100%' or '40% 58%' */
  grid-template-columns: ${(props) => props.columns}; 
  gap: 1%;
  box-sizing: border-box;

  /* Note: Minimal CSS media queries are needed here as JS handles layout change. */
`;
```

-----




## 💎 7. Upgrade to Premium (E-Commerce Analytics)

While the Free Tier provides essential general-purpose charts, our **Premium Package** is specifically designed for serious businesses and large-scale data analysis, focusing on **E-Commerce and Financial Metrics**.

### 💡 Key Differences:

| Feature | Free Tier | Premium Tier |
| :--- | :--- | :--- |
| **Chart Focus** | General Purpose / Basic Metrics | **E-Commerce Specific** (Ready-to-use for Revenue, Orders, Refunds) |
| **Advanced Visuals**| Standard Charts (Bar, Line, Pie) | **Choropleth Map** (Geo-Sales), **Treemap** (Hierarchy), **Advanced Gauge** |
| **Developer Experience** | JavaScript Components Only | **Complete TypeScript Support** (Interfaces for Data/Props) |
| **Customization** | Basic Theme Overrides | **Custom Tooltips** & Advanced Styling Hooks |

### Premium Feature Highlights:

* **TypeScript Ready:** Get **full type safety** and advanced developer experience across all Premium components, ensuring fewer bugs in large-scale applications.
* **Choropleth Map:** Interactive drill-down to visualize sales performance by state or region.
* **Treemap:** Instantly visualize product category performance and contribution to total revenue.

---
