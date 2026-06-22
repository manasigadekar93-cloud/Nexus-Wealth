import React from 'react';

const AboutUs: React.FC = () => {
    return (
        <section id="about" className="py-24 bg-white">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Image / Graphic column */}
                    <div className="w-full lg:w-1/2 relative">
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-navy relative shadow-2xl">
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 to-transparent z-10"></div>
                            {/* Fallback pattern instead of image to keep it clean, or use a realistic placeholder URL if needed */}
                            <div className="absolute inset-0 opacity-30 style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}"></div>

                            <div className="absolute bottom-0 left-0 p-8 z-20 w-full text-white">
                                <h3 className="text-3xl font-bold mb-1">Prithviraj D. Patil</h3>
                                <p className="text-brand-rose font-semibold mb-4">Lead Advisor & Founder</p>
                                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                                    <svg className="w-4 h-4 text-brand-rose" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                    AMFI Certified Financial Advisor
                                </div>
                            </div>
                        </div>

                        {/* Decorative element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-rose rounded-full -z-10 mix-blend-multiply opacity-50 blur-2xl"></div>
                    </div>

                    {/* Content column */}
                    <div className="w-full lg:w-1/2">
                        <h2 className="text-brand-rose font-bold tracking-wider uppercase text-sm mb-2">About Us</h2>
                        <h3 className="text-4xl md:text-5xl font-bold text-brand-navy mb-8 leading-tight">
                            Wealth creation takes discipline, not just chasing returns.
                        </h3>

                        <div className="space-y-8">
                            {/* Mission */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-12 h-12 rounded-full bg-brand-navy/5 flex items-center justify-center text-brand-navy">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-brand-navy mb-2">Our Mission</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        We help individuals and families create a clear financial roadmap so their income supports their dreams, not just their expenses.
                                    </p>
                                </div>
                            </div>

                            {/* Approach */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center text-brand-rose">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-brand-navy mb-2">Our Approach</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        Our approach focuses on protection, discipline, and long-term wealth creation, instead of short-term money chasing.
                                    </p>
                                </div>
                            </div>

                            {/* Core Values */}
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-12 h-12 rounded-full bg-brand-navy/5 flex items-center justify-center text-brand-navy">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-brand-navy mb-2">Our Values</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        We aim to avoid mis-selling and protect your interests. Time is the most valuable factor in wealth creation. We help you choose what is right for you, completely avoiding high-return products without understanding the core risks.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
