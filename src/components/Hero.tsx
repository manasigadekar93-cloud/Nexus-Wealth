import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center bg-brand-navy overflow-hidden p-6">
            {/* Background Graphic / Overlay */}
            <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-brand-rose rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
                <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto mt-20">
                <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-brand-rose font-semibold text-sm mb-6 border border-white/20 uppercase tracking-widest backdrop-blur-sm">
                    Nexus Wealth Advisory
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                    Guiding You To <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-rose to-rose-300">
                        Financial Freedom.
                    </span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                    Financial freedom isn't accidental. <br className="hidden md:block" />
                    <strong className="font-semibold text-white">We have to plan for it.</strong>
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                        href="#contact"
                        className="px-8 py-4 bg-brand-rose hover:bg-rose-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]"
                    >
                        Start Your Journey
                    </a>
                    <a
                        href="#about"
                        className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-full font-bold text-lg transition-all"
                    >
                        Learn More
                    </a>
                </div>
            </div>

            {/* Scroll indicator down */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10 hidden md:block">
                <a href="#about" aria-label="Scroll down">
                    <svg className="w-6 h-6 text-white/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default Hero;
