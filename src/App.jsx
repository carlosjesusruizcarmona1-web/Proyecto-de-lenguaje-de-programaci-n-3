import { useState } from 'react';
import ThemeToggle from './components/ThemeToggle';
import ExchangeRate from './components/ExchangeRate';
import MapRoute from './components/MapRoute';
import FareCalculator from './components/FareCalculator';

function App() {
  const [rates, setRates] = useState({ usd: 0, eur: 0 });
  const [distance, setDistance] = useState(0);
  const [manualDistanceMode, setManualDistanceMode] = useState(false);
  const [manualDistance, setManualDistance] = useState('');

  return (
    <div className="app-container">
      <div className="header" style={{ borderBottom: 'none', paddingBottom: 0 }}>
        <h1>App Envíos (Beta)</h1>
        <ThemeToggle />
      </div>

      <ExchangeRate onRateChange={(newRates) => setRates(newRates)} />
      
      <MapRoute 
        onDistanceChange={(dist) => setDistance(dist)} 
        manualDistanceMode={manualDistanceMode}
        setManualDistanceMode={setManualDistanceMode}
        manualDistance={manualDistance}
        setManualDistance={setManualDistance}
      />
      
      <FareCalculator rates={rates} distance={distance} />
      
    </div>
  );
}

export default App;
