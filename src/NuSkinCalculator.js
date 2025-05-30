import React, { useState, useEffect } from 'react';

const NuSkinCalculator = () => {
  const [status, setStatus] = useState('BA');
  const [myDCSv, setMyDCSv] = useState('');
  const [pracSv, setPracSv] = useState('');
  const [gsv, setGsv] = useState('');
  const [totalGSV, setTotalGSV] = useState(0);
  const [sellingBonus, setSellingBonus] = useState({ percentage: 0, amount: 0, sales: 0 });
  const [referringBonus, setReferringBonus] = useState({ percentage: 0, amount: 0, sales: 0 });
  const [buildingBonus, setBuildingBonus] = useState({ percentage: 0, amount: 0 });
  const [finalAmount, setFinalAmount] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [exchangeRate, setExchangeRate] = useState(1);
  const [marketSelection, setMarketSelection] = useState('USA');
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showControlPanel, setShowControlPanel] = useState(false);
  const [password, setPassword] = useState('');
  const [editableMarketConfigs, setEditableMarketConfigs] = useState({});
  const [errorMessage, setErrorMessage] = useState('');

  const adminPassword = "New$PP!";
  const [marketConfigs, setMarketConfigs] = useState({
    'USA': { multiplier: 0.70, csvSvPercentage: 110, currency: 'USD', exchangeRate: 1.00, showRetailBonus: true },
    'Canada': { multiplier: 0.75, csvSvPercentage: 100, currency: 'CAD', exchangeRate: 1.36, showRetailBonus: true },
    'Korea': { multiplier: 0.95, csvSvPercentage: 85, currency: 'KRW', exchangeRate: 1350.00, showRetailBonus: true },
    'EU&A': { multiplier: 0.8, csvSvPercentage: 100, currency: 'EUR', exchangeRate: 0.92, showRetailBonus: true },
    'Pacific': { multiplier: 0.95, csvSvPercentage: 85, currency: 'AUD', exchangeRate: 1.52, showRetailBonus: true },
    'Philippines': { multiplier: 0.8, csvSvPercentage: 95, currency: 'PHP', exchangeRate: 58.50, showRetailBonus: true },
    'HKMC': { multiplier: 0.7, csvSvPercentage: 100, currency: 'HKD', exchangeRate: 7.82, showRetailBonus: true },
    'Taiwan': { multiplier: 0.75, csvSvPercentage: 105, currency: 'TWD', exchangeRate: 32.15, showRetailBonus: true },
    'SEA ex. PH': { multiplier: 0.85, csvSvPercentage: 95, currency: 'USD', exchangeRate: 1.00, showRetailBonus: true },
    'Japan': { multiplier: 1.0, csvSvPercentage: 85, currency: 'JPY', exchangeRate: 150.00, showRetailBonus: true },
    'EU&A - UK': { multiplier: 0.8, csvSvPercentage: 100, currency: 'GBP', exchangeRate: 0.78, showRetailBonus: true },
    'EU&A - Czech Republic': { multiplier: 0.8, csvSvPercentage: 100, currency: 'CZK', exchangeRate: 23.50, showRetailBonus: true },
    'EU&A - Poland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'PLN', exchangeRate: 4.00, showRetailBonus: true },
    'EU&A - Switzerland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'CHF', exchangeRate: 0.88, showRetailBonus: true },
    'EU&A - Norway': { multiplier: 0.8, csvSvPercentage: 100, currency: 'NOK', exchangeRate: 10.80, showRetailBonus: true },
    'EU&A - Hungary': { multiplier: 0.8, csvSvPercentage: 100, currency: 'HUF', exchangeRate: 370.00, showRetailBonus: true },
    'EU&A - Sweden': { multiplier: 0.8, csvSvPercentage: 100, currency: 'SEK', exchangeRate: 10.50, showRetailBonus: true },
    'EU&A - Romania': { multiplier: 0.8, csvSvPercentage: 100, currency: 'RON', exchangeRate: 4.60, showRetailBonus: true },
    'EU&A - South Africa': { multiplier: 0.8, csvSvPercentage: 100, currency: 'ZAR', exchangeRate: 18.00, showRetailBonus: true },
    'EU&A - Denmark': { multiplier: 0.8, csvSvPercentage: 100, currency: 'DKK', exchangeRate: 6.90, showRetailBonus: true },
    'EU&A - Iceland': { multiplier: 0.8, csvSvPercentage: 100, currency: 'ISK', exchangeRate: 138.00, showRetailBonus: true },
    'LATAM - Mexico': { multiplier: 0.85, csvSvPercentage: 85, currency: 'MXN', exchangeRate: 19.50, showRetailBonus: true },
    'LATAM - Colombia': { multiplier: 0.90, csvSvPercentage: 75, currency: 'COP', exchangeRate: 4200.00, showRetailBonus: true },
    'LATAM - Argentina': { multiplier: 0.85, csvSvPercentage: 60, currency: 'ARS', exchangeRate: 980.00, showRetailBonus: true },
    'LATAM - Chile': { multiplier: 0.90, csvSvPercentage: 90, currency: 'CLP', exchangeRate: 940.00, showRetailBonus: true },
    'LATAM - Peru': { multiplier: 0.85, csvSvPercentage: 90, currency: 'PEN', exchangeRate: 3.80, showRetailBonus: true }
  });

  const currencySymbols = {
    USD: '$', KRW: '₩', JPY: '¥', EUR: '€', AUD: 'A$', TWD: 'NT$', HKD: 'HK$', CAD: 'C$', PHP: '₱',
    GBP: '£', CZK: 'Kč', PLN: 'zł', CHF: 'CHF', NOK: 'kr', HUF: 'Ft', SEK: 'kr', RON: 'lei', ZAR: 'R', DKK: 'kr', ISK: 'kr',
    MXN: '$', COP: '$', ARS: '$', CLP: '$', PEN: 'S/'
  };

  const calculateSellingBonusPercentage = (dcsv) => {
    const dcsvValue = parseFloat(dcsv) || 0;
    if (dcsvValue >= 10000) return 20;
    if (dcsvValue >= 2500) return 12;
    if (dcsvValue >= 500) return 8;
    return 4;
  };

  const calculateReferringBonusPercentage = (dcsv) => {
    const dcsvValue = parseFloat(dcsv) || 0;
    if (dcsvValue < 250) return 0;
    if (dcsvValue >= 10000) return 24;
    if (dcsvValue >= 2500) return 16;
    if (dcsvValue >= 500) return 12;
    return 4;
  };

  const calculateBuildingBonusPercentage = (gsv) => {
    const gsvValue = parseFloat(gsv) || 0;
    if (gsvValue >= 3000) return 10;
    if (gsvValue >= 2000) return 5;
    return 0;
  };

  const showRetailBonus = true; // Removed unused setter

  const volumeOptions = [];
  for (let i = 0; i <= 2000; i += 250) {
    volumeOptions.push(i);
  }

  useEffect(() => {
    const marketConfig = marketConfigs[marketSelection];
    const myDCSvValue = parseFloat(myDCSv) || 0;
    const pracSvValue = parseFloat(pracSv) || 0;
    const gsvValue = parseFloat(gsv) || 0;

    const calculatedTotalGSV = status === 'BR+' && gsvValue > 0 ? gsvValue : myDCSvValue + pracSvValue;
    setTotalGSV(calculatedTotalGSV);

    // Inverse multiplier (revenue conversion factor)
    const revenueMultiplier = 1 / marketConfig.multiplier;

    const sellingBonusPercentage = calculateSellingBonusPercentage(myDCSv);
    const sellingSales = myDCSvValue * revenueMultiplier;
    const sellingBonusAmount = sellingSales * (sellingBonusPercentage / 100);

    const referringBonusPercentage = calculateReferringBonusPercentage(myDCSv);
    const referringSales = pracSvValue * revenueMultiplier;
    const referringBonusAmount = referringSales * (referringBonusPercentage / 100);

    let buildingBonusPercentage = 0;
    let buildingBonusAmount = 0;
    if (status === 'BR+' && myDCSvValue >= 250) {
      buildingBonusPercentage = calculateBuildingBonusPercentage(calculatedTotalGSV);
      buildingBonusAmount = calculatedTotalGSV * (buildingBonusPercentage / 100) * (marketConfig.csvSvPercentage / 100);
    }

    setSellingBonus({ percentage: sellingBonusPercentage, amount: sellingBonusAmount, sales: sellingSales });
    setReferringBonus({ percentage: referringBonusPercentage, amount: referringBonusAmount, sales: referringSales });
    setBuildingBonus({ percentage: buildingBonusPercentage, amount: buildingBonusAmount });

    setFinalAmount((sellingBonusAmount + referringBonusAmount + buildingBonusAmount) * marketConfig.exchangeRate);
    setCurrency(marketConfig.currency);
    setExchangeRate(marketConfig.exchangeRate);
  }, [myDCSv, pracSv, gsv, status, marketSelection, marketConfigs]);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    if (newStatus === 'BA') setGsv('');
  };

  const handleAdminClick = () => {
    setShowPasswordModal(true);
    setPassword('');
    setErrorMessage('');
    setEditableMarketConfigs({ ...marketConfigs });
  };

  const handlePasswordSubmit = () => {
    if (password === adminPassword) {
      setShowPasswordModal(false);
      setShowControlPanel(true);
    } else {
      setErrorMessage('Incorrect password');
    }
  };

  const handleSaveChanges = () => {
    setMarketConfigs(editableMarketConfigs);
    setShowControlPanel(false);
  };

  const handleMarketConfigChange = (market, field, value) => {
    setEditableMarketConfigs({
      ...editableMarketConfigs,
      [market]: {
        ...editableMarketConfigs[market],
        [field]: field === 'multiplier' || field === 'csvSvPercentage' || field === 'exchangeRate' ? parseFloat(value) || 0 : value
      }
    });
  };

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
    <div className="bg-gradient-to-br from-white to-blue-50 p-4 rounded-xl shadow-lg border border-blue-100 max-w-4xl mx-auto">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-blue-700">Nu Skin Sales Performance Plan Calculator</h2>
          <select 
            className="border border-gray-300 rounded-lg p-2 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
            value={marketSelection}
            onChange={(e) => setMarketSelection(e.target.value)}
          >
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
            <option value="Korea">Korea</option>
            <option value="EU&A">EU&A</option>
            <option value="Pacific">Pacific</option>
            <option value="Philippines">Philippines</option>
            <option value="HKMC">HKMC</option>
            <option value="Taiwan">Taiwan</option>
            <option value="SEA ex. PH">SEA ex. PH</option>
            <option value="Japan">Japan</option>
            <option value="EU&A - UK">EU&A - UK</option>
            <option value="EU&A - Czech Republic">EU&A - Czech Republic</option>
            <option value="EU&A - Poland">EU&A - Poland</option>
            <option value="EU&A - Switzerland">EU&A - Switzerland</option>
            <option value="EU&A - Norway">EU&A - Norway</option>
            <option value="EU&A - Hungary">EU&A - Hungary</option>
            <option value="EU&A - Sweden">EU&A - Sweden</option>
            <option value="EU&A - Romania">EU&A - Romania</option>
            <option value="EU&A - South Africa">EU&A - South Africa</option>
            <option value="EU&A - Denmark">EU&A - Denmark</option>
            <option value="EU&A - Iceland">EU&A - Iceland</option>
            <option value="LATAM - Mexico">LATAM - Mexico</option>
            <option value="LATAM - Colombia">LATAM - Colombia</option>
            <option value="LATAM - Argentina">LATAM - Argentina</option>
            <option value="LATAM - Chile">LATAM - Chile</option>
            <option value="LATAM - Peru">LATAM - Peru</option>
          </select>
        </div>
        <div 
          className="h-10 w-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
          onClick={handleAdminClick}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      </div>

      {showPasswordModal && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Admin Access</h3>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-1">Please enter the password:</label>
              <input 
                type="password" 
                className="w-full border border-gray-300 rounded-lg p-2 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handlePasswordSubmit()}
              />
              {errorMessage && <p className="text-red-500 text-sm mt-1">{errorMessage}</p>}
            </div>
            <div className="flex justify-end gap-3">
              <button className="py-1.5 px-4 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors" onClick={() => setShowPasswordModal(false)}>Cancel</button>
              <button className="py-1.5 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" onClick={handlePasswordSubmit}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {showControlPanel && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-3xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Market Settings Control Panel</h3>
            <div className="overflow-auto max-h-96">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 text-left">Market</th>
                    <th className="border p-2 text-left">Revenue Multiplier</th>
                    <th className="border p-2 text-left">CSV/SV %</th>
                    <th className="border p-2 text-left">Currency/Exchange Rate</th>
                    <th className="border p-2 text-left">Retail Bonus</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(editableMarketConfigs).map((market) => (
                    <tr key={market} className={market === marketSelection ? "bg-blue-50" : ""}>
                      <td className="border p-2 font-medium">
                        {market === marketSelection && <span className="inline-block w-3 h-3 bg-blue-500 rounded-full mr-2"></span>}
                        {market}
                      </td>
                      <td className="border p-2">
                        <input
                          type="number"
                          step="0.01"
                          min="0.50"
                          max="1.10"
                          value={editableMarketConfigs[market].multiplier}
                          onChange={(e) => handleMarketConfigChange(market, 'multiplier', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="number"
                          step="1"
                          min="50"
                          max="150"
                          value={editableMarketConfigs[market].csvSvPercentage}
                          onChange={(e) => handleMarketConfigChange(market, 'csvSvPercentage', e.target.value)}
                          className="w-full p-1 border rounded"
                        />
                      </td>
                      <td className="border p-2">
                        <div className="flex gap-2">
                          <select
                            className="w-24 p-1 border rounded"
                            value={editableMarketConfigs[market].currency}
                            onChange={(e) => handleMarketConfigChange(market, 'currency', e.target.value)}
                          >
                            <option value="USD">USD</option>
                            <option value="KRW">KRW</option>
                            <option value="JPY">JPY</option>
                            <option value="EUR">EUR</option>
                            <option value="AUD">AUD</option>
                            <option value="TWD">TWD</option>
                            <option value="HKD">HKD</option>
                            <option value="CAD">CAD</option>
                            <option value="PHP">PHP</option>
                            <option value="GBP">GBP</option>
                            <option value="CZK">CZK</option>
                            <option value="PLN">PLN</option>
                            <option value="CHF">CHF</option>
                            <option value="NOK">NOK</option>
                            <option value="HUF">HUF</option>
                            <option value="SEK">SEK</option>
                            <option value="RON">RON</option>
                            <option value="ZAR">ZAR</option>
                            <option value="DKK">DKK</option>
                            <option value="ISK">ISK</option>
                            <option value="MXN">MXN</option>
                            <option value="COP">COP</option>
                            <option value="ARS">ARS</option>
                            <option value="CLP">CLP</option>
                            <option value="PEN">PEN</option>
                          </select>
                          <input
                            type="number"
                            step="0.01"
                            className="w-24 p-1 border rounded"
                            value={editableMarketConfigs[market].exchangeRate.toFixed(2)}
                            onChange={(e) => handleMarketConfigChange(market, 'exchangeRate', e.target.value)}
                          />
                        </div>
                      </td>
                      <td className="border p-2 text-center">
                        <input
                          type="checkbox"
                          className="h-5 w-5 cursor-pointer"
                          checked={editableMarketConfigs[market].showRetailBonus}
                          onChange={(e) => handleMarketConfigChange(market, 'showRetailBonus', e.target.checked)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button className="py-1.5 px-4 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors" onClick={() => setShowControlPanel(false)}>Cancel</button>
              <button className="py-1.5 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors" onClick={handleSaveChanges}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      <div className="mb-3">
        <label className="block text-gray-700 font-semibold mb-1">Select Your Status:</label>
        <div className="flex gap-4">
          <button 
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${status === 'BA' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-blue-50'}`}
            onClick={() => handleStatusChange('BA')}
          >
            Brand Affiliate (BA)
          </button>
          <button 
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${status === 'BR+' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-700 border border-gray-300 hover:bg-blue-50'}`}
            onClick={() => handleStatusChange('BR+')}
          >
            Brand Representative+ (BR+)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <div className="grid grid-cols-1 gap-3 mb-3">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Your Direct Customer Sales Volume (DC-SV):</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={myDCSv}
                onChange={(e) => setMyDCSv(e.target.value)}
              >
                {volumeOptions.map((value) => (
                  <option key={`dcsv-${value}`} value={value}>
                    {value === 0 ? '0' : value.toLocaleString()}
                  </option>
                ))}
              </select>
              {parseFloat(myDCSv) > 0 && (
                <div className="mt-1 text-xs text-blue-700">
                  Selling Bonus Rate: {calculateSellingBonusPercentage(myDCSv)}%
                </div>
              )}
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-1 mt-4">Your Personally Referred Affiliate's Customer Sales Volume (PRAC-SV):</label>
              <select 
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={pracSv}
                onChange={(e) => setPracSv(e.target.value)}
              >
                {volumeOptions.map((value) => (
                  <option key={`pracsv-${value}`} value={value}>
                    {value === 0 ? '0' : value.toLocaleString()}
                  </option>
                ))}
              </select>
              {parseFloat(myDCSv) > 0 && parseFloat(pracSv) > 0 && (
                <div className="mt-1 text-xs text-blue-700">
                  Referring Bonus Rate: {calculateReferringBonusPercentage(myDCSv)}%
                </div>
              )}
            </div>
          </div>
          <div className={`mb-6 p-3 rounded-lg border shadow-sm ${status === 'BR+' ? 'bg-white border-blue-200' : 'bg-gray-100 border-gray-300 opacity-75'}`}>
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Your Group Sales Volume (GSV):</label>
              <input 
                type="number" 
                className={`w-full border rounded-lg p-2 bg-white shadow-sm focus:outline-none transition-all duration-200 ${status === 'BR+' ? 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500' : 'border-gray-200 bg-gray-50 cursor-not-allowed'}`} 
                placeholder="Ex: 1000" 
                value={gsv}
                onChange={(e) => setGsv(e.target.value)}
                disabled={status !== 'BR+'}
              />
            </div>
            <div className="mt-2 flex items-center justify-end">
              {status === 'BR+' && totalGSV >= 2000 && (
                <span className="text-xs text-blue-700 mr-2">
                  Building Bonus Rate: {calculateBuildingBonusPercentage(totalGSV)}%
                </span>
              )}
              <span className="text-lg font-bold text-blue-700">{formatNumber(totalGSV, 0)} GSV</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="bg-white p-3 rounded-lg border border-blue-200 shadow-sm mb-3">
              <h3 className="text-base font-bold text-gray-800 mb-2">
                Bonus Calculation Results <span className="text-xs font-normal text-gray-600">(excl. Leading Bonus)</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <div className="bg-blue-50 p-2 rounded-lg">
                  <span className="block text-gray-600 text-sm font-bold">Selling Bonus:</span>
                  <span className="block text-lg font-bold text-blue-700">{currencySymbols[currency]}{formatNumber(sellingBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}</span>
                  <span className="block text-xs text-gray-600 mt-1">
                    {sellingBonus.percentage}% of Estimated Sales: {currencySymbols[currency]}{formatNumber(sellingBonus.sales * exchangeRate, 0)}
                  </span>
                </div>
                <div className="bg-blue-50 p-2 rounded-lg">
                  <span className="block text-gray-600 text-sm font-bold">Referring Bonus:</span>
                  <span className="block text-lg font-bold text-blue-700">{currencySymbols[currency]}{formatNumber(referringBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}</span>
                  <span className="block text-xs text-gray-600 mt-1">
                    {referringBonus.percentage}% of Estimated Sales: {currencySymbols[currency]}{formatNumber(referringBonus.sales * exchangeRate, 0)}
                  </span>
                </div>
                <div className={`p-2 rounded-lg ${status === 'BR+' ? 'bg-blue-50' : 'bg-gray-100 opacity-75'}`}>
                  <span className={`block text-gray-600 text-sm ${status === 'BR+' ? 'font-bold' : ''}`}>
                    Building Bonus:
                  </span>
                  <span className="block text-lg font-bold text-blue-700">
                    {currencySymbols[currency]}{formatNumber(buildingBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}
                  </span>
                  <span className={`block text-xs text-gray-600 mt-1 ${status === 'BR+' ? '' : 'opacity-50'}`}>
                    {status === 'BR+' ? `${buildingBonus.percentage}% of CSV on ${formatNumber(totalGSV, 0)} GSV` : `0% of CSV on ${formatNumber(totalGSV, 0)} GSV`}
                  </span>
                </div>
                <div className={marketConfigs[marketSelection].showRetailBonus ? "bg-blue-50 p-2 rounded-lg" : "bg-gray-100 p-2 rounded-lg opacity-75"}>
                  <span className={`block text-gray-600 text-sm ${marketConfigs[marketSelection].showRetailBonus ? "font-bold" : "font-normal"}`}>Retail Bonus Potential:</span>
                  {marketConfigs[marketSelection].showRetailBonus ? (
                    <div className="space-y-1 mt-1">
                      <div className="text-xs text-gray-600">
                        <span className="text-sm font-bold text-blue-700">
                          {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 0.15 * 0.2, 2)}
                        </span>
                        {' = 20% of Estimated 15% Retail Sales of DC-SV (Avg.) '}
                        {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 0.15, 2)}
                      </div>
                      <div className="text-xs text-gray-600">
                        <span className="text-sm font-bold text-blue-700">
                          {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 1.0 * 0.2, 2)}
                        </span>
                        {' = 20% of Estimated 100% Retail Sales of DC-SV (90 Percentile) '}
                        {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 1.0, 2)}
                      </div>
                    </div>
                  ) : (
                    <span className="text-lg font-bold text-blue-700">{currencySymbols[currency]}0</span>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 rounded-lg shadow-lg text-white">
              <div className="mb-2">
                <h3 className="text-lg font-bold text-white">
                  Estimated Final Amount <span className="text-sm font-normal opacity-90">(excl. Leading Bonus)</span>
                </h3>
              </div>
              <div className="text-3xl font-bold mb-1 flex items-baseline">
                {currencySymbols[currency]} {formatNumber(finalAmount, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)} {currency}
                {marketConfigs[marketSelection].showRetailBonus && (
                  <span className="text-lg font-bold text-white ml-2 whitespace-nowrap">
                    + Retail Bonus Potential {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 0.15 * 0.2, 2)} (Avg.) or {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 1.0 * 0.2, 2)} (90 Percentile)
                  </span>
                )}
              </div>
              <div className="text-sm opacity-90">
                {sellingBonus.percentage > 0 ? 'Selling Bonus' : ''}
                {referringBonus.percentage > 0 ? ' + Referring Bonus' : ''}
                {buildingBonus.percentage > 0 ? ' + Building Bonus' : ''}
                {marketConfigs[marketSelection].showRetailBonus ? ' + Retail Bonus Potential' : ''}
              </div>
              <div className="text-xs text-gray-100 mt-1 opacity-80 italic">
                The actual bonuses and total amounts may vary since CSV and SV allocations differ by product.
              </div>
              <div className="text-xs text-gray-100 mt-1 opacity-80">
                <span className="inline-block">Leading Bonus: 5% at 3K+ GSV, paid on monthly Team CSV, varies by Paid Title, Leadership Teams and LTSV</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2 text-right text-gray-500 text-xs">
        <p>This calculator is based on the Nu Skin Sales Performance Plan.</p>
      </div>
    </div>
  );
};

export default NuSkinCalculator;