import React from 'react';

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center py-6 px-8 lg:px-24">
            <div className="text-2xl font-bold tracking-wider text-white">
                Irtaza <span className="text-accent italic">.</span>
            </div>
            <div className="hidden md:flex space-x-12 mt-1">
                <a href="#home" className="text-white hover:text-primary transition-colors">Home</a>
                <a href="#services" className="text-muted hover:text-primary transition-colors">Services</a>
                <a href="#about" className="text-muted hover:text-primary transition-colors">About</a>
                <a href="#portfolio" className="text-muted hover:text-primary transition-colors">Portfolio</a>
            </div>
            <a href="mailto:syedirtaza64@gmail.com" className="bg-primary text-white font-semibold py-3 px-8 rounded-full hover:bg-opacity-90 transition-all duration-300 inline-block cursor-pointer">
                Hire Me
            </a>
        </nav>
    );
};

export default Navbar;
