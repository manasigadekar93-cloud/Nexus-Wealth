import React, { useState } from 'react';

type CalculatorData = {
    monthlyExpense: string;
    existingInvestments: string;
    lumpsumInvestment: string;
    monthlyInvestment: string;
    name: string;
    phone: string;
};

const Calculator: React.FC = () => {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [data, setData] = useState<CalculatorData>({
        monthlyExpense: '',
        existingInvestments: '',
        lumpsumInvestment: '',
        monthlyInvestment: '',
        name: '',
        phone: '',
    });

    const [result, setResult] = useState<{ years: number; corpus: number } | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const calculateFreedom = () => {
        // Inputs parsing
        const monthlyExpense = parseFloat(data.monthlyExpense) || 0;
        const existing = parseFloat(data.existingInvestments) || 0;
        const lumpsum = parseFloat(data.lumpsumInvestment) || 0;
        const monthlySIP = parseFloat(data.monthlyInvestment) || 0;

        // Fixed assumptions
        const annualReturn = 0.12; // 12% expected return
        const safeWithdrawalRate = 0.04; // 4% SWR
        const inflation = 0.06; // 6% long term inflation (conservative estimation)

        // Real rate of return (inflation adjusted roughly)
        const realRate = (1 + annualReturn) / (1 + inflation) - 1;
        const monthlyRate = realRate / 12;

        // Calculate Target Corpus using the 4% rule in today's money
        // Target Corpus = Annual Expenses / SWR
        const annualExpense = monthlyExpense * 12;
        const targetCorpus = annualExpense / safeWithdrawalRate;

        // Math to solve for 'n' months:
        // Future Value = P(1+r)^n + M * (((1+r)^n - 1) / r) * (1+r)
        // where P = existing + lumpsum, M = monthlySIP, r = monthlyRate

        // If target corpus is already reached:
        if ((existing + lumpsum) >= targetCorpus) {
            setResult({ years: 0, corpus: targetCorpus });
            return;
        }

        let months = 0;

        if (monthlyRate === 0) {
            // Edge case if inflation == return
            if (monthlySIP > 0) {
                months = (targetCorpus - (existing + lumpsum)) / monthlySIP;
            } else {
                months = 999; // Never reach
            }
        } else {
            const P = existing + lumpsum;
            const M = monthlySIP;
            const r = monthlyRate;

            const A = P + (M * (1 + r)) / r;
            const B = (M * (1 + r)) / r;

            const valueInsideLn = (targetCorpus + B) / A;

            if (valueInsideLn <= 0) {
                months = 999;
            } else {
                months = Math.log(valueInsideLn) / Math.log(1 + r);
            }
        }

        let years = months / 12;
        if (years > 100) years = 100; // Cap at 100 for display purposes

        setResult({ years: Math.max(0, years), corpus: targetCorpus });
    };

    const handleStep1Submit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep(2);
    };

    const handleStep2Submit = (e: React.FormEvent) => {
        e.preventDefault();
        calculateFreedom();

        // Simulated Lead Capture Output
        console.log("Lead Captured:", {
            name: data.name,
            phone: data.phone,
            financials: {
                expense: data.monthlyExpense,
                existing: data.existingInvestments,
                lumpsum: data.lumpsumInvestment,
                monthly: data.monthlyInvestment
            }
        });

        // We can also trigger a mailto to the owner
        const subject = encodeURIComponent("New Financial Freedom Lead: " + data.name);
        const body = encodeURIComponent(
            `Name: ${data.name}\nPhone: ${data.phone}\n\nFinancial Details:\nExpected Monthly Expense: ₹${data.monthlyExpense}\nExisting Investments: ₹${data.existingInvestments}\nLumpsum Ability: ₹${data.lumpsumInvestment}\nMonthly Investment: ₹${data.monthlyInvestment}`
        );
        window.location.href = `mailto:nexuswealth01@gmail.com?subject=${subject}&body=${body}`;

        setStep(3);
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <section id="calculator" className="py-24 bg-gray-50 relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-brand-rose font-bold tracking-wider uppercase text-sm mb-2">Plan Your Future</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-brand-navy mb-6">
                        Financial Freedom Calculator
                    </h3>
                    <div className="w-24 h-1 bg-brand-rose mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-600">
                        Find out exactly how many years you are away from financial independence. Enter your details below to get a custom roadmap.
                    </p>
                </div>

                <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                    {/* Progress Bar */}
                    <div className="flex bg-gray-100 h-2">
                        <div className={`bg-brand-rose transition-all duration-500 h-full ${step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'}`}></div>
                    </div>

                    <div className="p-8 md:p-12">

                        {/* STEP 1: FINANCIAL INPUTS */}
                        {step === 1 && (
                            <form onSubmit={handleStep1Submit} className="space-y-6 animate-fade-in-up">
                                <h4 className="text-2xl font-bold text-brand-navy mb-6">Your Financial Snapshot</h4>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Expected Monthly Expense Needed (₹)</label>
                                    <input
                                        type="number"
                                        name="monthlyExpense"
                                        required
                                        min="1000"
                                        placeholder="e.g. 50000"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.monthlyExpense}
                                        onChange={handleInputChange}
                                    />
                                    <p className="text-xs text-gray-500">What you expect to spend monthly when financially free.</p>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Existing Investments (₹)</label>
                                    <input
                                        type="number"
                                        name="existingInvestments"
                                        required
                                        min="0"
                                        placeholder="e.g. 500000"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.existingInvestments}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Lumpsum Investment Ability Today (₹)</label>
                                    <input
                                        type="number"
                                        name="lumpsumInvestment"
                                        required
                                        min="0"
                                        placeholder="e.g. 100000"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.lumpsumInvestment}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Monthly Investment Ability (₹)</label>
                                    <input
                                        type="number"
                                        name="monthlyInvestment"
                                        required
                                        min="0"
                                        placeholder="e.g. 20000"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.monthlyInvestment}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 mt-8 bg-brand-navy hover:bg-blue-900 text-white rounded-xl font-bold text-lg transition-transform transform hover:-translate-y-1 hover:shadow-lg"
                                >
                                    Calculate My Freedom
                                </button>
                            </form>
                        )}

                        {/* STEP 2: LEAD CAPTURE */}
                        {step === 2 && (
                            <form onSubmit={handleStep2Submit} className="space-y-6 animate-fade-in-up">
                                <h4 className="text-2xl font-bold text-brand-navy mb-2">Almost there!</h4>
                                <p className="text-gray-600 mb-8">Where should we send your personalized financial breakdown?</p>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.name}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        placeholder="+91 9876543210"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-rose focus:border-brand-rose transition-all outline-none"
                                        value={data.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                <div className="flex gap-4 mt-8">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="w-1/3 py-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-colors"
                                    >
                                        Back
                                    </button>
                                    <button
                                        type="submit"
                                        className="w-2/3 py-4 bg-brand-rose hover:bg-rose-600 text-white rounded-xl font-bold text-lg transition-transform transform hover:-translate-y-1 hover:shadow-lg shadow-rose-200"
                                    >
                                        Reveal My Results
                                    </button>
                                </div>
                                <p className="text-center text-xs text-gray-400 mt-4">
                                    By continuing, you agree to receive a brief consultation via email or phone from Nexus Wealth.
                                </p>
                            </form>
                        )}

                        {/* STEP 3: RESULTS */}
                        {step === 3 && result && (
                            <div className="text-center space-y-8 animate-fade-in-up">
                                <div className="inline-flex items-center justify-center w-20 h-20 bg-rose-100 rounded-full mb-4">
                                    <svg className="w-10 h-10 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                </div>

                                <h4 className="text-3xl font-bold text-brand-navy">Your Results Are Ready</h4>
                                <p className="text-gray-600">Based on a 12% expected return and inflation-adjusted projections:</p>

                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm mt-6">
                                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Time to Financial Freedom</p>
                                    <p className="text-5xl font-black text-brand-rose mb-2">
                                        {result.years === 0 ? "You're There!" : result.years >= 100 ? "100+ " : result.years.toFixed(1)} <span className="text-2xl font-bold text-gray-700">Years</span>
                                    </p>
                                </div>

                                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 shadow-sm">
                                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Target Freedom Corpus</p>
                                    <p className="text-3xl font-bold text-brand-navy">
                                        {formatCurrency(result.corpus)}
                                    </p>
                                </div>

                                <div className="pt-6">
                                    <p className="text-gray-600 mb-6 text-sm">
                                        This is a simplified projection. A customized plan by an expert can significantly accelerate your timeline.
                                    </p>
                                    <a
                                        href="#contact"
                                        className="inline-block w-full py-4 bg-brand-navy hover:bg-blue-900 text-white rounded-xl font-bold text-lg transition-transform transform hover:-translate-y-1 hover:shadow-lg"
                                    >
                                        Discuss With Our Advisor
                                    </a>
                                    <button
                                        onClick={() => { setStep(1); setResult(null); }}
                                        className="mt-4 text-brand-rose hover:text-rose-700 font-semibold underline text-sm"
                                    >
                                        Recalculate
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Calculator;
