import React from 'react';

const ContactFooter: React.FC = () => {
    return (
        <footer id="contact" className="bg-gray-900 pt-20 pb-10 border-t-4 border-brand-rose">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Company Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded bg-brand-rose flex items-center justify-center text-white font-bold text-2xl">
                                N
                            </div>
                            <span className="text-3xl font-bold tracking-tight text-white">
                                NEXUS WEALTH
                            </span>
                        </div>
                        <p className="text-gray-400 max-w-sm text-lg font-light leading-relaxed">
                            Guiding You To Financial Freedom.
                        </p>
                        <div className="flex flex-col gap-3">
                            <p className="text-brand-rose font-semibold uppercase tracking-widest text-xs">Services</p>
                            <p className="text-gray-300 font-medium tracking-wide">
                                Investments <span className="text-gray-600 mx-2">|</span> Loans <span className="text-gray-600 mx-2">|</span> Insurances
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><a href="#about" className="text-gray-400 hover:text-brand-rose transition-colors">About Us</a></li>
                            <li><a href="#services" className="text-gray-400 hover:text-brand-rose transition-colors">Our Services</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-brand-rose transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-brand-rose transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-brand-rose flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                <a href="mailto:nexuswealth01@gmail.com" className="text-gray-400 hover:text-white transition-colors break-all">
                                    nexuswealth01@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-brand-rose flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                <a href="tel:+919022617117" className="text-gray-400 hover:text-white transition-colors">
                                    +91-9022617117
                                </a>
                            </li>
                            <li className="flex space-x-4 mt-6">
                                {/* Placeholder Social Icons */}
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-rose hover:text-white transition-all">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-rose hover:text-white transition-all">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Disclaimer & Copyright */}
                <div className="pt-8 border-t border-gray-800 text-center">
                    <p className="text-gray-500 text-xs mb-2">
                        <strong>Disclaimer:</strong> Investments are subject to market risks, read all scheme related documents carefully. Consult Professional.
                    </p>
                    <p className="text-gray-600 text-xs">
                        &copy; {new Date().getFullYear()} Nexus Wealth. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default ContactFooter;
