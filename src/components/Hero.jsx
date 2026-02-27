import React from 'react';
import meImage from '../assets/me image 2.jpg';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden px-8 lg:px-24">

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Content */}
                <div className="space-y-6 z-10 font-sans">

                    <h1 className="text-6xl md:text-8xl font-medium leading-[1.1] tracking-tight">
                        <span className="text-[#5F5F6C] block">This is your</span>
                        <span className="text-[#5F5F6C] block">developer</span>
                        <span className="text-[#1F2253] block mt-2 font-bold">Irtaza Akram</span>
                    </h1>

                    <p className="text-[#3A3B43] max-w-lg text-lg leading-relaxed pt-4 font-medium">
                        I specialize in building interactive, high-performance web applications using the MERN stack. I transform complex ideas into elegant, responsive, and robust digital solutions.
                    </p>


                </div>

                {/* Right Content - Hero Image with Overlay elements */}
                <div className="relative z-10 flex justify-center lg:justify-end">
                    <div className="relative w-full max-w-lg overflow-hidden">
                        {/* 
                          Using an unsplash placeholder of a man with glasses wearing a hoodie, grayscale 
                          to perfectly match the mood of the reference image.
                        */}
                        <img
                            src={meImage}
                            alt="Esther Howard"
                            className="w-full h-auto object-cover grayscale-[100%] contrast-125 brightness-75 opacity-90"
                            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3"; }}
                        />

                        {/* Faint Dark gradient fading at bottom of image */}
                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#171719] to-transparent z-10"></div>

                        {/* Faint Dark gradient fading at left of image */}
                        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#171719] to-transparent z-10"></div>
                    </div>

                    {/* Circular Badge "100% Skilled in Design" */}
                    <div className="absolute top-1/2 -right-8 lg:-right-16 translate-y-10 w-40 h-40 z-20 overflow-hidden pointer-events-none opacity-80">
                        {/* Circular Text via SVG */}
                        <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_20s_linear_infinite]">
                            <defs>
                                <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
                            </defs>
                            <text fill="#5F5F6C" fontSize="11" fontWeight="bold" letterSpacing="0.2em">
                                <textPath href="#circlePath" startOffset="0%">
                                    100% Skilled in Developing •
                                </textPath>
                            </text>
                        </svg>
                        {/* Center Star */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#5F5F6C]">
                                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor" />
                            </svg>
                        </div>
                    </div>
                </div>

            </div>

            {/* Top Right Purple 4-Point Star */}
            <svg className="absolute top-24 right-20 w-16 h-16 opacity-80 z-0" viewBox="0 0 100 100" fill="none">
                <path d="M50 0 C55 40, 60 45, 100 50 C60 55, 55 60, 50 100 C45 60, 40 55, 0 50 C40 45, 45 40, 50 0 Z" fill="#2B215E" />
            </svg>

            {/* Bottom Left Purple Striped Circle */}
            <svg className="absolute bottom-20 left-[48%] w-20 h-20 opacity-80 z-0" viewBox="0 0 100 100">
                <defs>
                    <pattern id="diagonalStripes" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                        <line x1="0" y1="5" x2="10" y2="5" stroke="#2B215E" strokeWidth="4" />
                    </pattern>
                </defs>
                <circle cx="50" cy="50" r="50" fill="url(#diagonalStripes)" />
            </svg>

            {/* Very faint background striped circle top middle */}
            <svg className="absolute top-0 left-[60%] w-32 h-32 opacity-10 z-0 -translate-y-1/2" viewBox="0 0 100 100">
                <defs>
                    <pattern id="faintStripes" width="10" height="10" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse">
                        <line x1="0" y1="5" x2="10" y2="5" stroke="#ffffff" strokeWidth="3" />
                    </pattern>
                </defs>
                <circle cx="50" cy="50" r="50" fill="url(#faintStripes)" />
            </svg>

        </section>
    );
};

export default Hero;
