import { useState } from 'react';

export default function FareCalculator({ rates, distance }) {
  const [ratePerKm, setRatePerKm] = useState(1.5); // Default 1.5 USD / km
  const [baseFare, setBaseFare] = useState(0); // Default 0 USD base fare

  const totalUsd = (baseFare + (distance * ratePerKm)).toFixed(2);
  const totalVes = (totalUsd * rates.usd).toFixed(2);
  
  // Calculate EUR based on BCV cross rates
  const eurRate = rates.eur > 0 ? rates.eur : 1;
  const totalEur = ((totalUsd * rates.usd) / eurRate).toFixed(2);

  return (
    <div className="card">
      <div className="header">
        <h2>Tarifa Final</h2>
      </div>

      <div className="info-grid mt-10">
        <div>
          <label style={{ fontSize: '0.8rem' }}>Tarifa Base ($)</label>
          <input 
            type="number" 
            value={baseFare} 
            onChange={(e) => setBaseFare(parseFloat(e.target.value) || 0)}
            step="0.1"
          />
        </div>
        <div>
          <label style={{ fontSize: '0.8rem' }}>Precio x Km ($)</label>
          <input 
            type="number" 
            value={ratePerKm} 
            onChange={(e) => setRatePerKm(parseFloat(e.target.value) || 0)}
            step="0.1"
          />
        </div>
      </div>

      <div className="mt-10 mb-10 text-center" style={{ padding: '10px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
        <div style={{ fontSize: '1rem', marginBottom: '5px' }}>Distancia calculada: <strong>{distance.toFixed(2)} km</strong></div>
      </div>

      <div className="info-grid mt-10">
        <div className="info-item">
          <div style={{ fontSize: '0.8rem' }}>Total Dólares</div>
          <div className="info-value">${totalUsd}</div>
        </div>
        <div className="info-item">
          <div style={{ fontSize: '0.8rem' }}>Total Bolívares</div>
          <div className="info-value">Bs. {totalVes}</div>
        </div>
        <div className="info-item" style={{ gridColumn: 'span 2' }}>
          <div style={{ fontSize: '0.8rem' }}>Total Euros</div>
          <div className="info-value">€{totalEur}</div>
        </div>
      </div>
    </div>
  );
}
