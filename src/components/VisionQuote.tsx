import React from 'react';

const VisionQuote: React.FC = () => {
    return (
        <section className="relative py-32 overflow-hidden bg-brand-navy">
            {/* Background styling for visual impact */}
            <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
                <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[150%] rounded-full bg-rose-900/40 filter blur-[100px] animate-pulse"></div>
                <div className="absolute -bottom-[30%] -right-[10%] w-[70%] h-[150%] rounded-full bg-blue-900/40 filter blur-[100px] animate-pulse animation-delay-3000"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
                <svg
                    className="w-16 h-16 mx-auto mb-8 text-brand-rose opacity-80"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>

                <blockquote className="text-3xl md:text-5xl font-light text-white leading-tight mb-12 italic">
                    "Financial freedom is Financial Security. It offers the comfort to take breaks, choose work you enjoy, live the life you dreamed, take small risks, or even <strong className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-rose-300">plan for early retirement.</strong>"
                </blockquote>

                <div className="flex flex-col items-center gap-2">
                    <p className="text-xl md:text-2xl text-rose-100 font-bold uppercase tracking-[0.2em]">
                        Build Your Security.
                    </p>
                    <p className="text-2xl md:text-3xl text-white font-black uppercase tracking-[0.3em]">
                        Live Free.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default VisionQuote;
