import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Zap, IndianRupee, TrendingUp, Leaf, Info, ChevronDown, ChevronUp, ArrowRight, Sun, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useData } from '../contexts/DataContext';
import Header from '../sections/public/Header';
import Footer from '../sections/public/Footer';
import { useSEO } from '../hooks/useSEO';
import type { CalculatorResults } from '../types';

export default function CalculatorPage() {
  const { settings, fetchSettings } = useData();
  const [useKwh, setUseKwh] = useState(false);
  const [monthlyBill, setMonthlyBill] = useState<string>('');
  const [monthlyKwh, setMonthlyKwh] = useState<string>('');
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [results, setResults] = useState<CalculatorResults | null>(null);

  useSEO({
    title: 'Solar Savings Calculator for Andhra Pradesh Homes and Businesses',
    description: 'Estimate rooftop solar system size, payback period, subsidy impact, and long-term savings with our solar calculator for Nellore and Andhra Pradesh.',
    path: '/calculator',
  });

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

 const calculateSavings = () => {
  if (!settings) return;

  const inputValue = useKwh
    ? parseFloat(monthlyKwh) || 0
    : parseFloat(monthlyBill) || 0;

  if (inputValue <= 0) return;

  // 1. Convert to kWh
  const currentMonthlyKwh = useKwh
    ? inputValue
    : inputValue / settings.tariff_per_kwh;

  const currentMonthlyCost = currentMonthlyKwh * settings.tariff_per_kwh;

  // 2. Realistic system size (rounded to 0.5 kW)
  const rawSystemSize = currentMonthlyKwh / settings.kwh_per_kw_per_month;
  const recommendedSystemSize = Math.ceil(rawSystemSize * 2) / 2;

  // 3. System cost
  const systemCost = recommendedSystemSize * settings.system_cost_per_kw;

  // 4. Subsidy (cap it if needed)
  const subsidyAmount = Math.min(
    systemCost * (settings.subsidy_percentage / 100),
    78000 // Govt cap
  );

  const netCost = systemCost - subsidyAmount;

  // 5. Real generation (with efficiency loss ~15%)
  const efficiencyFactor = 0.85;
  const monthlyGeneration =
    recommendedSystemSize *
    settings.kwh_per_kw_per_month *
    efficiencyFactor;

  // 6. Savings cannot exceed actual bill
  const monthlySavings = Math.min(
    monthlyGeneration * settings.tariff_per_kwh,
    currentMonthlyCost
  );

  const yearlySavings = monthlySavings * 12;

  const savingsPercentage = Math.min(
    (monthlySavings / currentMonthlyCost) * 100,
    100
  );

  // 7. Payback (more realistic)
  const paybackPeriod = yearlySavings > 0 ? netCost / yearlySavings : 0;

  // 8. Maintenance (2% yearly)
  const maintenanceCostTotal = netCost * 0.02 * 25;

  // 9. Panel degradation (~0.5% yearly)
  let totalSavings25 = 0;
  let yearlyGen = yearlySavings;

  for (let i = 0; i < 25; i++) {
    totalSavings25 += yearlyGen;
    yearlyGen *= 0.995; // degradation
  }

  const twentyFiveYearSavings =
    totalSavings25 - netCost - maintenanceCostTotal;

  // 10. CO2 reduction
  const co2Reduction =
    monthlyGeneration * 12 * 25 * 0.82; // Indian grid factor

  setResults({
    currentMonthlyCost,
    recommendedSystemSize,
    systemCost,
    subsidyAmount,
    netCost,
    monthlyGeneration,
    monthlySavings,
    yearlySavings,
    savingsPercentage,
    paybackPeriod,
    twentyFiveYearSavings,
    co2Reduction,
  });
};
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number, decimals = 0) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: decimals,
    }).format(value);
  };

const inputClasses = "pl-14 bg-slate-900/60 border-emerald-500/30 text-white placeholder:text-slate-500 focus:border-emerald-400 focus:ring-emerald-400/20 shadow-inner rounded-2xl py-7 text-xl font-bold transition-all duration-300 backdrop-blur-sm [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none";
  return (
    <div className="min-h-screen bg-emerald-900 to-green-950 relative overflow-hidden text-slate-200">
      
      {/* Neon green glows for dark mode */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-emerald-500/20 blur-[120px] rounded-full animate-pulse duration-1000" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-lime-400/15 blur-[120px] rounded-full animate-pulse duration-1000 delay-700" />

      <Header />

      <main className="pt-32 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900/50 border border-emerald-500/30 mb-6 shadow-sm shadow-emerald-900/20 backdrop-blur-md">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest">Smart Savings Calculator</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight">
              Calculate Your <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.2)]">Solar ROI in Seconds</span>
            </h1>
            <p className="text-lg text-slate-100 font-medium max-w-2xl mx-auto leading-relaxed">
              Stop guessing. Enter your current energy usage and instantly see how much a rooftop solar system can save you over the next 25 years.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* ----------------------------- */}
            {/* LEFT COLUMN: INPUT SECTION    */}
            {/* ----------------------------- */}
            <div className="lg:col-span-5 bg-slate-900/40 backdrop-blur-xl rounded-[2.5rem] p-8 sm:p-10 border border-emerald-500/20 shadow-2xl shadow-black/40 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                  <Zap className="w-6 h-6 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-extrabold text-white">Your Usage</h2>
              </div>

              {/* Toggle Switch */}
              <div className="flex items-center justify-between p-2 rounded-2xl bg-slate-950/60 border border-slate-800 mb-8 relative shadow-inner">
                <div className={`absolute inset-y-2 w-[calc(50%-12px)] bg-slate-800 rounded-xl border border-slate-700 shadow-md transition-all duration-300 ease-out ${useKwh ? 'left-[calc(50%+4px)]' : 'left-2'}`} />
                
                <button 
                  onClick={() => setUseKwh(false)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold z-10 transition-colors ${!useKwh ? 'text-emerald-400' : 'text-slate-200 hover:text-slate-500'}`}
                >
                  <IndianRupee className="w-4 h-4" />
                  Monthly Bill
                </button>
                
                <button 
                  onClick={() => setUseKwh(true)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold z-10 transition-colors ${useKwh ? 'text-emerald-400' : 'text-slate-200 hover:text-slate-500'}`}
                >
                  <Zap className="w-4 h-4" />
                  Monthly kWh
                </button>
              </div>

              {/* Input Field */}
              <div className="space-y-4 mb-10">
                <Label className="text-slate-100 font-bold ml-1 uppercase tracking-wider text-xs">
                  {useKwh ? 'Average Electricity Usage' : 'Average Electricity Bill'}
                </Label>
                <div className="relative group">
                  <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors">
                    {useKwh ? <Zap className="w-6 h-6" /> : <IndianRupee className="w-6 h-6" />}
                  </div>
                  <Input
                    type="number"
                    placeholder={useKwh ? 'e.g., 500' : 'e.g., 5000'}
                    value={useKwh ? monthlyKwh : monthlyBill}
                    onChange={(e) => useKwh ? setMonthlyKwh(e.target.value) : setMonthlyBill(e.target.value)}
                    className={inputClasses}
                  />
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-100 font-extrabold text-sm bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                    {useKwh ? 'kWh' : '/ month'}
                  </div>
                </div>
              </div>

              <Button
                onClick={calculateSavings}
                disabled={useKwh ? !monthlyKwh || parseFloat(monthlyKwh) <= 0 : !monthlyBill || parseFloat(monthlyBill) <= 0}
                className="w-full bg-emerald-500 text-white hover:bg-emerald-400 py-8 text-lg font-extrabold rounded-2xl shadow-lg shadow-emerald-500/25 border-0 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                <Calculator className="w-6 h-6 mr-2 " />
                Calculate Savings
              </Button >

              {/* Assumptions Toggle */}
              <button
                onClick={() => setShowAssumptions(!showAssumptions)}
                className="flex items-center justify-center gap-2 text-slate-400 hover:text-emerald-400 w-full mt-8 text-sm font-bold transition-colors"
              >
                <Info className="w-4 h-4 " />
                View calculation assumptions
                {showAssumptions ? <ChevronUp className="w-4 h-4 " /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {/* Assumptions Dropdown */}
              {showAssumptions && settings && (
                <div className="mt-6 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 text-sm animate-in fade-in slide-in-from-top-4 duration-300 shadow-inner">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                    <span className="text-slate-400 font-medium">Grid Tariff</span>
                    <span className="text-white font-bold bg-slate-800 px-3 py-1 rounded-md shadow-sm border border-slate-700">₹{settings.tariff_per_kwh}/kWh</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                    <span className="text-slate-400 font-medium">Generation per kW</span>
                    <span className="text-white font-bold bg-slate-800 px-3 py-1 rounded-md shadow-sm border border-slate-700">{settings.kwh_per_kw_per_month} kWh/m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-medium">Govt. Subsidy</span>
                    <span className="text-emerald-400 font-extrabold bg-emerald-500/10 px-3 py-1 rounded-md border border-emerald-500/20">{settings.subsidy_percentage}% Applicable</span>
                  </div>
                </div>
              )}
            </div>

            {/* ----------------------------- */}
            {/* RIGHT COLUMN: RESULTS SECTION */}
            {/* ----------------------------- */}
            <div className="lg:col-span-7 lg:sticky lg:top-32">
              {results ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-12 duration-700">
                  
                  {/* Hero Savings Card */}
                  <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-700 rounded-[2.5rem] p-8 sm:p-10 text-white shadow-2xl shadow-emerald-900/50 relative overflow-hidden group border border-emerald-400/30">
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
                    <div className="absolute top-8 right-8 opacity-20">
                      <Sun className="w-24 h-24 animate-[spin_60s_linear_infinite]" />
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="w-5 h-5 text-emerald-100" />
                        <h3 className="text-emerald-100 font-extrabold uppercase tracking-widest text-xs">Estimated Annual Savings</h3>
                      </div>
                      <div className="text-5xl sm:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md">
                        {formatCurrency(results.yearlySavings)}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="bg-slate-900/30 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                          <span className="text-white font-bold">Reduces bill by {formatNumber(results.savingsPercentage)}%</span>
                        </div>
                        <div className="bg-slate-900/30 backdrop-blur-md border border-white/10 rounded-xl px-4 py-2 font-bold text-white">
                          Payback in {formatNumber(results.paybackPeriod, 1)} Yrs
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    {/* Recommended System */}
                    <div className="bg-slate-900/40 backdrop-blur-xl rounded-[2rem] p-8 border border-emerald-500/20 shadow-xl relative overflow-hidden">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700 mb-6">
                        <ShieldCheck className="w-6 h-6 text-slate-500" />
                      </div>
                      <div className="text-emerald-500/80 font-extrabold text-[11px] uppercase tracking-widest mb-2">Ideal System Size</div>
                      <div className="text-4xl font-extrabold text-white">
                        {formatNumber(results.recommendedSystemSize)} <span className="text-2xl text-slate-500">kW</span>
                      </div>
                    </div>

                    {/* Environmental Impact */}
                    <div className="bg-emerald-950/40 backdrop-blur-xl rounded-[2rem] p-8 border border-emerald-500/30 relative overflow-hidden">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-900/50 flex items-center justify-center border border-emerald-500/30 mb-6">
                        <Leaf className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div className="text-emerald-500/80 font-extrabold text-[11px] uppercase tracking-widest mb-2">25-Year Carbon Offset</div>
                      <div className="text-4xl font-extrabold text-emerald-400">
                        {formatNumber(results.co2Reduction / 1000, 1)} <span className="text-2xl text-emerald-600">Tons</span>
                      </div>
                    </div>
                  </div>

                  {/* Call to Action Card */}
                  <div className="bg-slate-800/80 backdrop-blur-xl rounded-[2rem] p-8 sm:p-10 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
                    <div>
                      <h3 className="text-xl font-extrabold text-white mb-2">Ready to secure these savings?</h3>
                      <p className="text-slate-400 font-medium">Get a detailed, customized quote for your specific roof.</p>
                    </div>
                    <Link to="/contact" className="shrink-0 w-full sm:w-auto">
                      <Button className="w-full bg-emerald-500 text-white hover:bg-emerald-400 py-6 px-8 text-base font-bold rounded-xl border-0 transition-transform hover:-translate-y-1 shadow-lg shadow-emerald-500/20">
                        Get a Free Quote
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>

                </div>
              ) : (
                /* Empty State */
                <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-md rounded-[2.5rem] p-10 border-2 border-emerald-500/20 border-dashed text-center">
                  <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-inner border border-slate-700">
                    <TrendingUp className="w-10 h-10 text-emerald-500/50" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white mb-3 tracking-tight">Your savings await</h3>
                  <p className="text-slate-100 font-medium max-w-sm text-lg">
                    Enter your average monthly electricity usage on the left to reveal your personalized solar projection.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}