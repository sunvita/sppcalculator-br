import React, { useState, useEffect } from 'react';

const NuSkinCalculator = () => {
  const [status, setStatus] = useState('BA');
  const [myDCSv, setMyDCSv] = useState('0');
  const [pracSv, setPracSv] = useState('0');
  const [gsv, setGsv] = useState('0');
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
    console.log('calculateBuildingBonusPercentage:', { gsvValue });
    if (gsvValue >= 3000) return 10;
    if (gsvValue >= 2000) return 5;
    return 0;
  };

  // Generate volume options based on status
  const getVolumeOptions = (isBRPlus = false) => {
    const options = [];
    const max = isBRPlus ? 4000 : 2000; // 4,000 for BR+, 2,000 for others
    for (let i = 0; i <= max; i += 250) {
      options.push(i);
    }
    return options;
  };

  const getGsvOptions = () => {
    const options = [];
    const max = 9000; // GSV only for BR+ with max 9,000
    // Start from 250 since we have a static '0' option
    for (let i = 250; i <= max; i += 250) {
      options.push(i);
    }
    return options;
  };

  const getPracSvOptions = (isBRPlus = false) => {
    const options = [];
    const max = isBRPlus ? 5000 : 2000; // 5,000 for BR+, 2,000 for others
    for (let i = 0; i <= max; i += 250) {
      options.push(i);
    }
    return options;
  };

  const [volumeOptions, setVolumeOptions] = useState(getVolumeOptions(false));
  const [pracSvOptions, setPracSvOptions] = useState(getPracSvOptions(false));
  const [gsvOptions] = useState(getGsvOptions());
  const [isGsvManual, setIsGsvManual] = useState(false);
  const prevDcPracSum = React.useRef(0);
  
  // Update options when status changes
  useEffect(() => {
    const isBRPlus = status === 'BR+';
    // Update DC-SV options (up to 4,000 for BR+)
    const newDCSVOptions = getVolumeOptions(isBRPlus);
    setVolumeOptions(newDCSVOptions);
    
    // Update PRAC-SV options (up to 5,000 for BR+)
    const newPracSVOptions = getPracSvOptions(isBRPlus);
    setPracSvOptions(newPracSVOptions);
    
    // Reset GSV if switching from BR+ to BA
    if (!isBRPlus && gsv !== '0') {
      setGsv('0');
      setIsGsvManual(false);
    }
    
    // Reset values if they exceed new maximums
    if (parseInt(myDCSv) > (isBRPlus ? 4000 : 2000)) {
      setMyDCSv('0');
    }
    if (parseInt(pracSv) > (isBRPlus ? 5000 : 2000)) {
      setPracSv('0');
    }
  }, [status, gsv, myDCSv, pracSv, setGsv, setIsGsvManual]);

  // isGsvManual and prevDcPracSum are now declared at the top with other state variables

  // Update GSV when DC-SV or PRAC-SV changes
  useEffect(() => {
    const myDCSvNum = parseFloat(myDCSv || 0);
    const pracSvNum = parseFloat(pracSv || 0);
    const currentSum = myDCSvNum + pracSvNum;
    
    // If GSV hasn't been manually modified or is 0, update it based on DC-SV and PRAC-SV
    if (!isGsvManual || gsv === '0') {
      if (currentSum > 0) {
        setGsv(currentSum.toString());
        prevDcPracSum.current = currentSum;
      } else {
        setGsv('0');
        prevDcPracSum.current = 0;
      }
    } else if (currentSum !== prevDcPracSum.current) {
      // If DC-SV or PRAC-SV changed and GSV was manually set, update the sum reference
      prevDcPracSum.current = currentSum;
    }
  }, [myDCSv, pracSv, isGsvManual, gsv]);
  
  // Handle GSV change
  const handleGsvChange = (value) => {
    setGsv(value);
    // If user selects a non-zero value, mark as manual
    if (value !== '0') {
      setIsGsvManual(true);
    } else {
      // If setting back to 0, revert to auto-calculation
      setIsGsvManual(false);
      // Reset to current sum of DC-SV and PRAC-SV
      const myDCSvNum = parseFloat(myDCSv || 0);
      const pracSvNum = parseFloat(pracSv || 0);
      const currentSum = myDCSvNum + pracSvNum;
      setGsv(currentSum > 0 ? currentSum.toString() : '0');
    }
  };

  useEffect(() => {
    const marketConfig = marketConfigs[marketSelection];
    const myDCSvValue = parseFloat(myDCSv) || 0;
    const pracSvValue = parseFloat(pracSv) || 0;
    const gsvValue = parseFloat(gsv) || 0;

    // Inverse multiplier (revenue conversion factor)
    const revenueMultiplier = 1 / marketConfig.multiplier;

    const sellingBonusPercentage = calculateSellingBonusPercentage(myDCSv);
    const sellingSales = myDCSvValue * revenueMultiplier;
    const sellingBonusAmount = sellingSales * (sellingBonusPercentage / 100);

    const referringBonusPercentage = calculateReferringBonusPercentage(myDCSv);
    const referringSales = pracSvValue * revenueMultiplier;
    const referringBonusAmount = referringSales * (referringBonusPercentage / 100);

    // Calculate building bonus only for BR+ status
    let buildingBonusPercentage = 0;
    let buildingBonusAmount = 0;
    if (status === 'BR+') {
      // Use GSV if it's been manually set (even if 0), otherwise use sum of DC-SV and PRAC-SV
      const effectiveGsv = isGsvManual ? gsvValue : (myDCSvValue + pracSvValue);
      console.log('Effective GSV for Building Bonus:', { 
        effectiveGsv, 
        isGsvManual, 
        gsvValue, 
        myDCSvValue, 
        pracSvValue 
      });
      
      buildingBonusPercentage = calculateBuildingBonusPercentage(effectiveGsv);
      buildingBonusAmount = effectiveGsv * (buildingBonusPercentage / 100) * (marketConfigs[marketSelection]?.csvSvPercentage / 100);
      
      // Debug log for building bonus calculation
      console.log('Building Bonus Calc:', {
        effectiveGsv,
        buildingBonusPercentage,
        buildingBonusAmount,
        csvPercentage: marketConfigs[marketSelection]?.csvSvPercentage,
        calculation: `${effectiveGsv} * (${buildingBonusPercentage} / 100) * (${marketConfigs[marketSelection]?.csvSvPercentage} / 100)`,
        isGsvManual,
        gsvValue,
        myDCSvValue,
        pracSvValue
      });
    }

    setSellingBonus({ percentage: sellingBonusPercentage, amount: sellingBonusAmount, sales: sellingSales });
    setReferringBonus({ percentage: referringBonusPercentage, amount: referringBonusAmount, sales: referringSales });
    setBuildingBonus({ percentage: buildingBonusPercentage, amount: buildingBonusAmount });

    const currentMarketConfig = marketConfigs[marketSelection];
    setFinalAmount((sellingBonusAmount + referringBonusAmount + buildingBonusAmount) * currentMarketConfig.exchangeRate);
    setCurrency(currentMarketConfig.currency);
    setExchangeRate(currentMarketConfig.exchangeRate);
  }, [myDCSv, pracSv, gsv, isGsvManual, status, marketSelection, marketConfigs]);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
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
    <div className="max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-white to-blue-50 p-4 rounded-xl shadow-lg border border-blue-100">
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
        <div className="h-6"></div>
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
          <div className="grid grid-cols-1 gap-2 mb-2">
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
                {pracSvOptions.map((value) => (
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
            {status !== 'BR+' && (
              <div className="mt-2 mb-4 p-3 bg-gray-50 border-t-0 border-l border-r border-b border-gray-200 rounded-b-md text-xs text-gray-600">
                <p>On a monthly basis, approximately 21.6% of active Brand Affiliates generated sales volume and earned a bonus payment. Of those generating volume, 50% generated 309 points or less in DC-SV and no PRAC-SV. The top 10% of Brand Affiliates generated 1,730 points or more in DC-SV and 1,479 points or more in PRAC-SV.</p>
              </div>
            )}
            {/* GSV Section - Only shown for BR+ status */}
            {status === 'BR+' && (
              <>
                <div className="relative">
                  <label className="block text-gray-700 font-semibold mb-1 mt-4">Group Sales Volume (GSV):</label>
                  <div className="relative">
                    <select 
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                      value={gsv}
                      onChange={(e) => handleGsvChange(e.target.value)}
                    >
                      <option value="0">0</option>
                      {gsvOptions.map((value) => (
                        <option key={`gsv-${value}`} value={value}>
                          {value === 0 ? '0' : value.toLocaleString()}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-700">
                      {gsv === '0' ? '0' : parseInt(gsv).toLocaleString()}
                    </div>
                  </div>
                  {parseFloat(gsv) > 0 && (
                    <div className="mt-1 text-xs text-blue-700">
                      Building Bonus Rate: {calculateBuildingBonusPercentage(parseFloat(gsv))}%
                    </div>
                  )}
                </div>
                
                {/* Disclaimer for BR+ status */}
                <div className="mt-2 mb-4 p-3 bg-gray-50 border-t-0 border-l border-r border-b border-gray-200 rounded-b-md text-xs text-gray-600">
                  <p>Of those generating volume, 50% generated 1,213 points or less in DC-SV and 611 PRAC-SV. The top 10% of Brand Representatives generated 3,230 points or more in DC-SV and 4,708 points or more in PRAC-SV. 50% of Brand Representatives generated GSV of 2,310 points or less in 2024, and the top 10% generated 6,339 points of GSV or more.</p>
                </div>
                </>
            )}
            
            <div className="mb-4">
              <div className="bg-white p-3 rounded-lg border border-blue-200 shadow-sm">
                <h3 className="text-base font-bold text-gray-800 mb-2">
                  Bonus Calculation Results <span className="text-xs font-normal text-gray-600">(excl. Leading Bonus)</span>
                </h3>
                  <div className={`grid gap-2 ${status === 'BR+' ? 'grid-cols-4' : 'grid-cols-3'}`}>
                    {marketConfigs[marketSelection].showRetailBonus ? (
                      <div className="bg-green-50 p-2 rounded-lg border border-green-100">
                        <span className="block text-green-700 text-sm font-bold">Retail Bonus Potential:</span>
                        <div className="space-y-2 mt-2">
                          <div className="bg-green-50 p-2 rounded border-4 border-white">
                            <div className="flex items-baseline flex-wrap">
                              <span className="text-lg font-bold text-green-700 whitespace-nowrap">
                                {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 0.15 * 0.2, 2)}
                              </span>
                              <span className="text-xs text-green-600 ml-1">
                                (assuming 15% of DC-SV sold at retail price)
                              </span>
                            </div>
                          </div>
                          <div className="bg-green-50 p-2 rounded border-4 border-white">
                            <div className="flex items-baseline flex-wrap">
                              <span className="text-lg font-bold text-green-700 whitespace-nowrap">
                                {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 1.0 * 0.2, 2)}
                              </span>
                              <span className="text-xs text-green-600 ml-1">
                                (assuming 100% of DC-SV sold at retail price)
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gray-50 p-2 rounded-lg border border-dashed border-gray-300">
                        <span className="block text-gray-400 text-sm font-medium">Retail Bonus</span>
                        <span className="block text-sm text-gray-400 mt-1">Not available</span>
                      </div>
                    )}
                    
                    {/* Selling Bonus */}
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <span className="block text-gray-600 text-sm font-bold">Selling Bonus:</span>
                      <span className="block text-lg font-bold text-blue-700">
                        {currencySymbols[currency]}{formatNumber(sellingBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}
                      </span>
                      <span className="block text-xs text-gray-600 mt-1">
                        {sellingBonus.percentage}% of Estimated Sales: {currencySymbols[currency]}{formatNumber(sellingBonus.sales * exchangeRate, 0)}
                      </span>
                    </div>

                    {/* Referring Bonus */}
                    <div className="bg-blue-50 p-2 rounded-lg">
                      <span className="block text-gray-600 text-sm font-bold">Referring Bonus:</span>
                      <span className="block text-lg font-bold text-blue-700">
                        {currencySymbols[currency]}{formatNumber(referringBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}
                      </span>
                      <span className="block text-xs text-gray-600 mt-1">
                        {referringBonus.percentage}% of Estimated Sales: {currencySymbols[currency]}{formatNumber(referringBonus.sales * exchangeRate, 0)}
                      </span>
                    </div>

                    {/* Building Bonus - Only show for BR+ status */}
                    {status === 'BR+' && (
                      <div className="bg-blue-50 p-2 rounded-lg">
                        <span className="block text-gray-600 text-sm font-bold">Building Bonus:</span>
                        <span className="block text-lg font-bold text-blue-700">
                          {currencySymbols[currency]}{formatNumber(buildingBonus.amount * exchangeRate, currency === 'KRW' || currency === 'JPY' || currency === 'HUF' || currency === 'ISK' ? 0 : 2)}
                        </span>
                        <span className="block text-xs text-gray-600 mt-1">
                          {buildingBonus.percentage}% of CSV on {formatNumber(isGsvManual ? gsv : (parseFloat(myDCSv || 0) + parseFloat(pracSv || 0)))} GSV
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            <div className="-mt-2 mb-4 p-3 bg-gray-50 border-t-0 border-l border-r border-b border-gray-200 rounded-b-md text-xs text-gray-600">
              <p>The average percentage of DC-SV sold to retail customers (as opposed to preferred members) was 15%. The top 10% of Brand Affiliates sold 100% to retail customers.</p>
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
                    + <span className="text-green-200">Retail Bonus Potential {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 0.15 * 0.2, 2)} (Avg.) or {currencySymbols[currency]}{formatNumber((sellingBonus.sales * exchangeRate) / 0.8 * 1.0 * 0.2, 2)} (90 Percentile)</span>
                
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
      <div className="bg-white p-3 rounded-lg border border-blue-200 shadow-sm mb-3">
        <div className="text-xs text-gray-600">
          <p>In 2024, the average sales compensation paid to US Active Brand Affiliates was $178.35.</p>
          <p className="mt-1">Note that these figures do not represent a Brand Affiliate's profit, as they do not consider expenses incurred by a Brand Affiliate in the promotion of his/her business. On a monthly basis, an average of 21.6% of Active Brand Affiliates earned a sales compensation payment. The average sales compensation paid each month to a basic Brand Affiliate (non-Brand Representative) in 2024 was $43.</p>
        </div>
      </div>
      
      <div className="mt-2 text-right text-gray-500 text-xs">
        <p>This calculator is based on the Nu Skin Sales Performance Plan.</p>
      </div>
    </div>
  );
};

export default NuSkinCalculator;