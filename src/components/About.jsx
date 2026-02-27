import React from 'react';

const About = () => {
    const steps = [
        { title: "Planning &\nArchitecture", isTop: true, left: "10%" },
        { title: "Database\nSchema", isTop: false, left: "26%" },
        { title: "Node.js /\nExpress API", isTop: true, left: "42%" },
        { title: "React\nFrontend UI", isTop: false, left: "58%" },
        { title: "Integration &\nTesting", isTop: true, left: "74%" },
        { title: "Deployment &\nMaintenance", isTop: false, left: "90%" }
    ];

    return (
        <section id="about" className="py-24 px-4 sm:px-8 lg:px-24 bg-[#171719] overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-30">

                {/* Header */}
                <div className="text-center space-y-6">
                    <h2 className="text-[#3A3B43] font-semibold tracking-[0.2em] uppercase text-sm">ABOUT ME</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tight">
                        <span className="text-[#E6E6E6]">My </span>
                        <span className="text-[#455AF7]">work process</span>
                    </h3>
                    <p className="text-[#5F5F6C] max-w-lg mx-auto text-lg leading-relaxed pt-2">
                        I follow a structured methodology to ensure every application is built to be scalable, efficient, and perfectly tailored to client needs.
                    </p>
                    <div className="flex justify-center pt-2">
                        {/* Glowing orange dash reflecting brand */}
                        <div className="w-8 h-1 bg-gradient-to-r from-white to-[#FD853A] rounded-full shadow-[0_0_10px_#FD853A]"></div>
                    </div>
                </div>

                {/* Desktop Process Flowchart - absolute positioned zigzag */}
                <div className="hidden lg:block relative w-full h-[280px] xl:h-[320px]">

                    {/* SVG Zigzag Arrows */}
                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ overflow: 'visible' }}>
                        <defs>
                            <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                                <path d="M0,0 L0,6 L6,3 z" fill="#2B215E" />
                            </marker>
                        </defs>
                        {/* Connecting arrows based on 16% intervals */}
                        <line x1="15%" y1="28%" x2="21%" y2="45%" stroke="#2B215E" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        <line x1="31%" y1="45%" x2="37%" y2="28%" stroke="#2B215E" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        <line x1="47%" y1="28%" x2="53%" y2="45%" stroke="#2B215E" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        <line x1="63%" y1="45%" x2="69%" y2="28%" stroke="#2B215E" strokeWidth="2" markerEnd="url(#arrowhead)" />
                        <line x1="79%" y1="28%" x2="85%" y2="45%" stroke="#2B215E" strokeWidth="2" markerEnd="url(#arrowhead)" />
                    </svg>

                    {steps.map((step, i) => (
                        <div
                            key={i}
                            className="absolute flex items-center justify-center z-10 hover:scale-105 transition-transform duration-500 group scale-[0.70] xl:scale-[0.85]"
                            style={{
                                left: step.left,
                                top: step.isTop ? '0%' : '35%',
                                transform: 'translateX(-50%)'
                            }}
                        >
                            {/* Outer dashed rectangle (260x260) */}
                            <div className="absolute w-[260px] h-[260px] border border-dashed border-[#5F5F6C]/30 rounded-[18px] transform rotate-45 transition-colors duration-500 group-hover:border-[#455AF7]/50"></div>

                            {/* Inner solid rectangle (204x204) */}
                            <div className="absolute w-[204px] h-[204px] bg-[#1a1b1e] rounded-[12px] shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_4px_40px_rgba(0,0,0,0.3)] transform rotate-45 border border-white/5 transition-colors duration-500 group-hover:bg-[#202022]"></div>

                            {/* Text Container */}
                            <div className="relative z-20 text-center px-4">
                                <h4 className="text-[#E6E6E6] font-medium text-lg font-sans leading-tight whitespace-pre-line group-hover:text-white transition-colors">
                                    {step.title}
                                </h4>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Mobile Process Flowchart - vertical linear */}
                <div className="lg:hidden flex flex-col items-center gap-8 py-8">
                    {steps.map((step, i) => (
                        <div key={i} className="relative flex items-center justify-center w-[180px] h-[180px]">
                            {/* Outer dashed rectangle */}
                            <div className="absolute w-[180px] h-[180px] border border-dashed border-[#5F5F6C]/30 rounded-[18px] transform rotate-45"></div>

                            {/* Inner solid rectangle */}
                            <div className="absolute w-[140px] h-[140px] bg-[#1a1b1e] rounded-[12px] shadow-[0_20px_40px_rgba(0,0,0,0.5),inset_0_4px_40px_rgba(0,0,0,0.3)] transform rotate-45 border border-white/5"></div>

                            {/* Text Container */}
                            <div className="relative z-20 text-center">
                                <h4 className="text-[#E6E6E6] font-medium text-sm font-sans leading-tight whitespace-pre-line">
                                    {step.title}
                                </h4>
                            </div>

                            {/* Down Arrow for Mobile (except last item) */}
                            {i < steps.length - 1 && (
                                <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 pointer-events-none">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 4L12 20M12 20L6 14M12 20L18 14" stroke="#2B215E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default About;
