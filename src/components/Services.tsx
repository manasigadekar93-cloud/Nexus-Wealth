import React from 'react';

const Services: React.FC = () => {
    const servicesList = [
        {
            title: 'Investment Planning',
            items: ['Mutual Funds', 'Bonds', 'Fixed Deposits (FDs)', 'Tax Assessment', 'Long-term Wealth Creation'],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            )
        },
        {
            title: 'Insurance Planning',
            items: ['Health Insurance', 'Term Life Insurance', 'Motor Insurance (Vehicle)', 'Commercial Insurances'],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            )
        },
        {
            title: 'Goal Planning',
            items: ['Child Education Planning', 'Marriage Planning', 'Retirement Planning', 'Wealth Accumulation'],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            )
        },
        {
            title: 'Loans',
            items: ['Loan Against Security'],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            )
        },
        {
            title: 'Portfolio Review',
            items: ['Existing Investment Analysis', 'Asset Allocation Correction', 'Underperforming Investment Identification'],
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            )
        }
    ];

    return (
        <section id="services" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-brand-rose font-bold tracking-wider uppercase text-sm mb-2">Our Services</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-brand-navy mb-6">
                        Comprehensive financial solutions tailored to you.
                    </h3>
                    <div className="w-24 h-1 bg-brand-rose mx-auto rounded-full"></div>
                </div>

                {/* 3-column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesList.map((service, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl border border-gray-100 p-8 shadow-sm hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                        >
                            {/* Highlight bar on hover */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-rose to-rose-300 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                            <div className="w-14 h-14 bg-brand-navy rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-brand-rose transition-colors duration-300">
                                {service.icon}
                            </div>

                            <h4 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-rose transition-colors duration-300">
                                {service.title}
                            </h4>

                            <ul className="space-y-3">
                                {service.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-brand-rose flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        <span className="text-gray-600 text-sm leading-snug">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* CTA Card to fill the 6th slot in the 3-column grid */}
                    <div className="bg-gradient-to-br from-brand-navy to-blue-900 rounded-2xl p-8 shadow-lg flex flex-col justify-center items-center text-center text-white group relative overflow-hidden">
                        <div className="absolute inset-0 opacity-20">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-rose rounded-full mix-blend-screen filter blur-xl"></div>
                        </div>
                        <h4 className="text-2xl font-bold mb-4 relative z-10">Need a Custom Plan?</h4>
                        <p className="text-blue-100 mb-6 relative z-10 text-sm">
                            Every individual's financial situation is unique. Let's discuss a strategy built purely for you.
                        </p>
                        <a href="#contact" className="inline-block px-6 py-3 bg-brand-rose hover:bg-rose-600 rounded-full font-bold text-sm transition-colors relative z-10">
                            Get in Touch
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
