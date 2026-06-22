import React from 'react';

const WhyFinancialPlanning: React.FC = () => {
    const benefits = [
        {
            title: 'Handle Emergencies',
            description: 'Build a solid safety net to tackle unforeseen medical or personal crises without derailing your life.',
            icon: (
                <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            )
        },
        {
            title: 'Beat Inflation',
            description: 'Ensure your money grows faster than the rising cost of living so your purchasing power remains strong.',
            icon: (
                <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            )
        },
        {
            title: 'Avoid Financial Mistakes',
            description: 'Sidestep common pitfalls like high-interest debt or emotion-driven investment decisions.',
            icon: (
                <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            )
        },
        {
            title: 'Retire With Dignity',
            description: 'Create a reliable corpus that ensures your golden years are spent in comfort, not compromise.',
            icon: (
                <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            )
        },
        {
            title: 'Timely Goal Achievement',
            description: 'Whether it’s buying a house or funding education, align your investments to meet specific goals on time.',
            icon: (
                <svg className="w-8 h-8 text-brand-rose" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            )
        }
    ];

    return (
        <section className="py-24 bg-gray-50 border-t border-gray-100 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-rose opacity-5 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-navy opacity-5 rounded-full filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-brand-rose font-bold tracking-wider uppercase text-sm mb-2">The Reality</h2>
                    <h3 className="text-3xl md:text-5xl font-bold text-brand-navy mb-6">
                        Many earn well but still face money stress.
                    </h3>
                    <p className="text-lg text-gray-600">
                        A high income doesn't guarantee security. A well-crafted financial plan ensures your hard-earned money works persistently for your future.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-rose/30 transition-all duration-300 transform hover:-translate-y-2 group ${index === 3 ? 'md:col-start-1 lg:col-start-auto' : ''
                                } ${index === 4 ? 'md:col-start-2 lg:col-start-auto' : ''}`}
                        >
                            <div className="w-16 h-16 rounded-xl bg-rose-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>
                            <h4 className="text-xl font-bold text-brand-navy mb-3">{benefit.title}</h4>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyFinancialPlanning;
