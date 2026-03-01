import React from 'react';
import port1 from '../assets/portfolio1(new).png';
import port2 from '../assets/portfolio2(new).png';
import port3 from '../assets/portfolio3(new).png';

const Portfolio = () => {
    const works = [
        { title: "Home Harbour", category: "", img: port1, link: "https://github.com/Irtaza64/home-harbour" },
        { title: "Indie Gems", category: "", img: port2, link: "https://github.com/Irtaza64/Indie_Gems_Portal" },
        { title: "FitHub", category: "", img: port3, link: "https://github.com/Irtaza64/fit-hub" },
    ];

    return (
        <section id="portfolio" className="py-24 px-8 lg:px-24">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto mb-10">
                    <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">PORTFOLIO</h2>
                    <h3 className="text-4xl font-bold text-white">My recent works</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {works.map((work, i) => (
                        <a key={i} href={work.link} target="_blank" rel="noopener noreferrer" className="block group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer">
                            <img src={work.img} alt={work.title} className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80"></div>

                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-primary font-medium text-sm mb-2">{work.category}</p>
                                <h4 className="text-2xl font-bold text-white mb-4">{work.title}</h4>
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:bg-primary transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
