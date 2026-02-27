import React from 'react';
import footerImg from '../assets/unsplash-footer.png';

const Footer = () => {
    return (
        <footer className="relative bg-[#0F0F12] pt-32 pb-8 px-8 lg:px-24">
            <div className="max-w-7xl mx-auto space-y-16">

                {/* Contact Banner Overlapping */}
                <div className="relative rounded-3xl overflow-hidden bg-surface py-20 px-12 md:px-24 flex flex-col items-center justify-center text-center">
                    <img src={footerImg} className="absolute inset-0 w-full h-full object-cover opacity-10" alt="footer bg" />
                    <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>

                    <div className="relative z-10 space-y-8 max-w-2xl mx-auto">
                        <h3 className="text-4xl md:text-5xl font-bold text-white">Have any project idea?</h3>
                        <p className="text-gray-400 max-w-lg mx-auto leading-relaxed">
                            Let's bring your vision to life. Feel free to reach out to discuss how I can build a custom, scalable web application for you.
                        </p>
                        <a href="mailto:syedirtaza64@gmail.com" className="bg-primary hover:bg-white hover:text-primary transition-colors text-black font-semibold py-4 px-10 rounded-full shadow-lg inline-block cursor-pointer">
                            Contact Now
                        </a>
                    </div>
                </div>

                {/* Footer Main Content */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 pt-16 border-t border-gray-800">
                    {/* Brand & Address */}
                    <div className="space-y-6 max-w-sm">
                        <div className="text-2xl font-bold tracking-wider text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black">A</div>
                            developer
                        </div>
                        <p className="text-gray-400">
                            Building reliable and fast web applications to solve complex business challenges using.
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-12 md:gap-24 w-full md:w-auto justify-end">

                        {/* Contacts */}
                        <div className="space-y-6">
                            <h4 className="text-lg font-bold text-white">Contacts</h4>
                            <ul className="flex flex-col gap-4 text-gray-400">
                                <li className="flex items-center gap-3">
                                    <span>+92 3211823484</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span>syedirtaza64@gmail.com</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span>89/A SNGECHS Lahore, Pakistan</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-center items-center gap-4 text-sm text-gray-500">
                    <p>Copyright 2026 | All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
