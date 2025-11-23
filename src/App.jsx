// App.js (یا جہاں آپ لے آؤٹ استعمال کرنا چاہتے ہیں)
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
  // in this project we are using hardcoded viewport width for demo purpose
  const [viewPort, setViewPort] = useState(window.innerWidth);
 useEffect(() => {
    // Resize event listener ka function
    const handleResize = () => {
      setViewPort(window.innerWidth);
    };

    // Event listener ko jod dein
    window.addEventListener('resize', handleResize);

    // Cleanup function: jab component unmount ho to event listener hata dein
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <CustomThemeProvider>
        <LayoutProvider>
            <DashboardLayout>
                {/* Charts ko children ke taur par pass karein */}
                <ChartsGrid columns={viewPort <= 1080 ?`100%` : `40% 58%`} >
                <GradientBarChart title="Gradient Bar Chart" />
                <ModernPieChart title="Modern Pie Chart" />

                </ChartsGrid>
                <ChartsGrid columns={viewPort <= 1080 ?`100%` : `50% 48%`} >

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
  grid-template-rows: auto;
  grid-template-columns: ${(props) => props.columns};
  overflow: hidden;
  gap: 30px;
  row-gap: 30px;
  box-sizing: border-box;

  @media (max-width: 1100px) {
  }
`;