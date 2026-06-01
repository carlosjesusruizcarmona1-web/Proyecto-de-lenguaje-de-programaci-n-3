import React, { createContext, useContext, useState, useEffect } from 'react';

const CurrencyContext = createContext();

export const useCurrency = () => useContext(CurrencyContext);

export const CurrencyProvider = ({ children }) => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isManualMode, setIsManualMode] = useState(localStorage.getItem('manual-rates-mode') === 'true');

  const fetchRates = async (forceAuto = false) => {
    if (isManualMode && !forceAuto) {
      const cached = localStorage.getItem('app-rates');
      if (cached) {
        setRates(JSON.parse(cached));
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const [usdRes, eurRes] = await Promise.all([
        fetch('https://ve.dolarapi.com/v1/dolares/oficial'),
        fetch('https://ve.dolarapi.com/v1/euros/oficial')
      ]);
      
      const usdData = await usdRes.json();
      const eurData = await eurRes.json();
      
      const newRates = {
        USD: usdData.promedio,
        EUR: eurData.promedio,
        lastUpdate: new Date().toISOString()
      };
      
      setRates(newRates);
      localStorage.setItem('app-rates', JSON.stringify(newRates));
    } catch (error) {
      console.warn("No se pudo conectar a dolarapi, usando historial...", error);
      const cached = localStorage.getItem('app-rates');
      if (cached) {
        setRates(JSON.parse(cached));
      } else {
        setRates({ USD: 36.5, EUR: 39.5, lastUpdate: new Date().toISOString() });
      }
    } finally {
      setLoading(false);
    }
  };

  const setManualRates = (usd, eur) => {
    const newRates = { USD: usd, EUR: eur, lastUpdate: new Date().toISOString() };
    setRates(newRates);
    setIsManualMode(true);
    localStorage.setItem('manual-rates-mode', 'true');
    localStorage.setItem('app-rates', JSON.stringify(newRates));
  };

  const setAutoRates = () => {
    setIsManualMode(false);
    localStorage.setItem('manual-rates-mode', 'false');
    fetchRates(true);
  };

  useEffect(() => {
    fetchRates();
  }, []);

  return (
    <CurrencyContext.Provider value={{ rates, fetchRates, loading, isManualMode, setManualRates, setAutoRates }}>
      {children}
    </CurrencyContext.Provider>
  );
};
