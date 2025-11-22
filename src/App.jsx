// App.js (یا جہاں آپ لے آؤٹ استعمال کرنا چاہتے ہیں)
import React from 'react';
import CustomThemeProvider from './ui/themeProvider/ThemeProvider';
import GradientBarChart from './components/charts/GradientBarChart';
import { LayoutProvider } from './components/LayoutContext';
import DashboardLayout from './components/DashboardLayout';
import SimpleSingleLineChart from './components/charts/SimpleSingleLineChart';
import ModernPieChart from './components/charts/ModernPieChart';
import SimpleScatterChart from './components/charts/SimpleScatterChart';
// Example Charts (Aap apne 5 charts yahan import kar sakte hain)
const SampleChart = ({ title }) => (
  <div style={{ 
    height: '300px', 
    background: '#fff', 
    borderRadius: '8px', 
    padding: '20px', 
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)' 
  }}>
    <h3>{title}</h3>
    {/* Real Chart yahan aayega */}
  </div>
);

// Apne theme ko set karein



function App() {
  return (
    <CustomThemeProvider>
        <LayoutProvider>
            <DashboardLayout>
                {/* Charts ko children ke taur par pass karein */}
                <GradientBarChart title="Gradient Bar Chart" />
                <SimpleSingleLineChart title="Simple Single Line Chart" />
                <ModernPieChart title="Modern Pie Chart" />
                <SimpleScatterChart title="Simple Scatter Chart" />
            </DashboardLayout>
        </LayoutProvider>
    </CustomThemeProvider>
  );
}

export default App;
