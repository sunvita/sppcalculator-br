import React, { useState, useEffect } from 'react';

const NuSkinCalculator = () => {
  const [myDCSv, setMyDCSv] = useState('');
  const [pracSv, setPracSv] = useState('');
  const [totalGSV, setTotalGSV] = useState(0);
  const [sellingBonus, setSellingBonus] = useState({ percentage: 0, amount: 0, sales: 0 });
  const [referringBonus, setReferringBonus] = useState({ percentage: 0, amount: 0, sales: 0 });
  const [currency, setCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState(1);
  const [marketSelection, setMarketSelection] = useState('USA');
  const [marketConfigs] = useState({
    'USA': { multiplier: 0.70, csvSvPercentage: 110, currency: 'USD', exchangeRate: 1.00 },
    'Canada': { multiplier: 0.75, csvSvPercentage: 100, currency: 'CAD', exchangeRate: 1.36 },
    'Korea': { multiplier: 0.95, csvSvPercentage: 85, currency: 'KRW', exchangeRate: 1350.00 },
    'EU&A': { multiplier: 0.8, csvSvPercentage: 100, currency: 'EUR', exchangeRate: 0.92 },
    'Pacific': { multiplier: 0.95, csvSvPercentage: 85, currency: 'AUD', exchangeRate: 1.52 },
    'Philippines': { multiplier: 0.8, csvSvPercentage: 95, currency: 'PHP', exchangeRate: 58.50 },
    'HKMC': { multiplier: 0.7, csvSvPercentage: 100, currency: 'HKD', exchangeRate: 7.82 },
    'Taiwan': { multiplier: 0.75, csvSvPercentage: 105, currency: 'TWD', exchangeRate: 32.15 },
    'SEA ex. PH': { multiplier: 0.85, csvSvPercentage: 95, currency: 'USD', exchangeRate: 1.00 },
    'Japan': { multiplier: 1.0, csvSvPercentage: 85, currency: 'JPY', exchangeRate: 150.00 },
    'EU&A - UK': { multiplier: 0.8, csvSvPercentage: 100, currency: 'GBP', exchangeRate: 0.78 },
    'EU&A - Czech Republic': { multiplier: 0.8, csvSvPercentage: 100, currency: 'CZK', exchangeRate: 23.50 },
    'EU&A - Poland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'PLN', exchangeRate: 4.00 },
    'EU&A - Switzerland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'CHF', exchangeRate: 0.88 },
    'EU&A - Norway': { multiplier: 0.8, csvSvPercentage: 100, currency: 'NOK', exchangeRate: 10.80 },
    'EU&A - Hungary': { multiplier: 0.8, csvSvPercentage: 100, currency: 'HUF', exchangeRate: 370.00 },
    'EU&A - Sweden': { multiplier: 0.8, csvSvPercentage: 100, currency: 'SEK', exchangeRate: 10.50 },
    'EU&A - Romania': { multiplier: 0.8, csvSvPercentage: 100, currency: 'RON', exchangeRate: 4.60 },
    'EU&A - South Africa': { multiplier: 0.8, csvSvPercentage: 100, currency: 'ZAR', exchangeRate: 18.00 },
    'EU&A - Denmark': { multiplier: 0.8, csvSvPercentage: 100, currency: 'DKK', exchangeRate: 6.90 },
    'EU&A - Iceland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'ISK', exchangeRate: 138.00 },
    'LATAM - Mexico': { multiplier: 0.85, csvSvPercentage: 85, currency: 'MXN', exchangeRate: 19.50 },
    'LATAM - Colombia': { multiplier: 0.90, csvSvPercentage: 75, currency: 'COP', exchangeRate: 4200.00 },
    'LATAM - Argentina': { multiplier: 0.85, csvSvPercentage: 60, currency: 'ARS', exchangeRate: 980.00 },
    'LATAM - Chile': { multiplier: 0.90, csvSvPercentage: 90, currency: 'CLP', exchangeRate: 940.00 },
    'LATAM - Peru': { multiplier: 0.85, csvSvPercentage: 90, currency: 'PEN', exchangeRate: 3.80 }
  });

  const currencySymbols = {
    USD: '$', KRW: '₩', JPY: '¥', EUR: '€', AUD: 'A$', TWD: 'NT$', HKD: 'HK$', CAD: 'C$', PHP: '₱',
    GBP: '£', CZK: 'Kč', PLN: 'zł', CHF: 'CHF', NOK: 'kr', HUF: 'Ft', SEK: 'kr', RON: 'lei', ZAR: 'R', DKK: 'kr', ISK: 'kr',
    MXN: '$', COP: '$', ARS: '$', CLP: '$', PEN: 'S/'
  };

  const calculateSellingBonusPercentage = (dcsv) => {
    const dcsvValue = parseFloat(dcsv) || 0;
    if (dcsvValue >= 10000) return 20;
    if (dcsvValue >= 5000) return 15;
    if (dcsvValue >= 2000) return 10;
    if (dcsvValue >= 1000) return 5;
    return 0;
  };

  const calculateReferringBonusPercentage = (dcsv) => {
    const dcsvValue = parseFloat(dcsv) || 0;
    if (dcsvValue >= 1000) return 5;
    return 2;
  };

  const volumeOptions = [];
  for (let i = 0; i <= 2000; i += 250) {
    volumeOptions.push(i);
  }

  useEffect(() => {
    const marketConfig = marketConfigs[marketSelection];
    const myDCSvValue = parseFloat(myDCSv) || 0;
    const pracSvValue = parseFloat(pracSv) || 0;
    const calculatedTotalGSV = myDCSvValue + pracSvValue;
    
    setTotalGSV(calculatedTotalGSV);

    // Calculate selling bonus
    const sellingBonusPercentage = calculateSellingBonusPercentage(myDCSvValue);
    const revenueMultiplier = marketConfig.multiplier;
    const sellingSales = myDCSvValue * revenueMultiplier;
    const sellingBonusAmount = sellingSales * (sellingBonusPercentage / 100);

    // Calculate referring bonus
    const referringBonusPercentage = calculateReferringBonusPercentage(myDCSvValue);
    const referringSales = pracSvValue * revenueMultiplier;
    const referringBonusAmount = referringSales * (referringBonusPercentage / 100);

    setSellingBonus({ percentage: sellingBonusPercentage, amount: sellingBonusAmount, sales: sellingSales });
    setReferringBonus({ percentage: referringBonusPercentage, amount: referringBonusAmount, sales: referringSales });
    
    // Set currency and exchange rate
    setCurrency(marketConfig.currency);
    setExchangeRate(marketConfig.exchangeRate);
  }, [myDCSv, pracSv, marketSelection, marketConfigs]);

  const formatNumber = (number, decimals = 2) => {
    const num = parseFloat(number);
    if (isNaN(num)) return '0';
    return num.toLocaleString('en-US', { 
      minimumFractionDigits: 0, 
      maximumFractionDigits: decimals,
      useGrouping: true
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Nu Skin Bonus Calculator</h1>
          
          {/* Market Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Market</label>
            <select
              className="w-full p-2 border border-gray-300 rounded-md"
              value={marketSelection}
              onChange={(e) => setMarketSelection(e.target.value)}
            >
              {Object.keys(marketConfigs).map((market) => (
                <option key={market} value={market}>
                  {market}
                </option>
              ))}
            </select>
          </div>

          {/* Volume Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* DC-SV */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">DC-SV</label>
              <div className="relative">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md appearance-none pr-8"
                  value={myDCSv}
                  onChange={(e) => setMyDCSv(e.target.value)}
                >
                  <option value="">Select SV</option>
                  {volumeOptions.map((value) => (
                    <option key={`dcsv-${value}`} value={value}>
                      {value} SV
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            {/* PRAC-SV */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">PRAC-SV</label>
              <div className="relative">
                <select
                  className="w-full p-2 border border-gray-300 rounded-md appearance-none pr-8"
                  value={pracSv}
                  onChange={(e) => setPracSv(e.target.value)}
                >
                  <option value="">Select SV</option>
                  {volumeOptions.map((value) => (
                    <option key={`pracsv-${value}`} value={value}>
                      {value} SV
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Bonus Calculation Results</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Selling Bonus ({sellingBonus.percentage}%):</span>
                <span className="font-medium">
                  {currencySymbols[currency]}{formatNumber(sellingBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)} {currency}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Referring Bonus ({referringBonus.percentage}%):</span>
                <span className="font-medium">
                  {currencySymbols[currency]}{formatNumber(referringBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)} {currency}
                </span>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-200">
                <div className="flex justify-between">
                  <span className="text-lg font-medium">Estimated Final Amount:</span>
                  <span className="text-xl font-bold text-blue-600">
                    {currencySymbols[currency]}{formatNumber((sellingBonus.amount + referringBonus.amount) * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)} {currency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NuSkinCalculator;