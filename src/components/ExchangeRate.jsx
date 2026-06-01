import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ExchangeRate({ onRateChange }) {
  const [bcvRates, setBcvRates] = useState({ usd: 0, eur: 0 });
  const [manualRate, setManualRate] = useState('');
  const [useManual, setUseManual] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const [usdRes, eurRes] = await Promise.all([
          axios.get('https://ve.dolarapi.com/v1/dolares/oficial'),
          axios.get('https://ve.dolarapi.com/v1/euros/oficial')
        ]);
        
        const usdRate = usdRes.data.promedio;
        const eurRate = eurRes.data.promedio;
        
        setBcvRates({ usd: usdRate, eur: eurRate });
        setLoading(false);
        if (!useManual) onRateChange({ usd: usdRate, eur: eurRate });
      } catch (err) {
        console.error('Error fetching BCV rates:', err);
        setError(true);
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  useEffect(() => {
    if (useManual) {
      const rate = parseFloat(manualRate) || 0;
      onRateChange({ usd: rate, eur: rate });
    } else {
      onRateChange(bcvRates);
    }
  }, [useManual, manualRate, bcvRates]);

  return (
    <div className="card">
      <div className="header">
        <h2>Tasas de Cambio</h2>
      </div>
      
      <div className="mt-10 mb-10">
        <label>
          <input 
            type="checkbox" 
            checked={useManual} 
            onChange={(e) => setUseManual(e.target.checked)} 
            style={{ width: 'auto', marginRight: '8px' }}
          />
          Usar Tasa Manual
        </label>
      </div>

      {!useManual ? (
        <div className="info-grid">
          <div className="info-item">
            <div style={{ fontSize: '0.8rem' }}>Dólar (BCV)</div>
            <div className="info-value">{loading ? '...' : error ? 'Error' : `Bs. ${bcvRates.usd.toFixed(2)}`}</div>
          </div>
          <div className="info-item">
            <div style={{ fontSize: '0.8rem' }}>Euro (BCV)</div>
            <div className="info-value">{loading ? '...' : error ? 'Error' : `Bs. ${bcvRates.eur.toFixed(2)}`}</div>
          </div>
        </div>
      ) : (
        <div>
          <label style={{ fontSize: '0.9rem' }}>Tasa Manual (Bs.):</label>
          <input 
            type="number" 
            value={manualRate} 
            onChange={(e) => setManualRate(e.target.value)}
            placeholder="Ej. 40.50"
            step="0.01"
          />
        </div>
      )}
    </div>
  );
}
