import React from 'react';

const Speciality = () => {
    const cards = [
        {
            title: "Frontend Development",
            desc: "Building responsive, dynamic user interfaces using React.js and modern styling frameworks to ensure engaging user experiences.",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
        },
        {
            title: "Backend Development",
            desc: "Designing robust and scalable server-side architectures and RESTful APIs utilizing Node.js and Express.js.",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
        },
        {
            title: "Database Management",
            desc: "Architecting and managing scalable NoSQL databases with MongoDB for flexible, secure, and efficient data storage.",
            icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
        }
    ];

    return (
        <section id="services" className="py-24 px-8 lg:px-24 bg-surface/30">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">SPECIALITY</h2>
                    <h3 className="text-4xl font-bold text-white">My specialities</h3>
                    <p className="text-muted leading-relaxed mx-auto">
                        Delivering end-to-end full-stack web solutions utilizing MongoDB, Express.js, React, and Node.js to build fast, scalable applications.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cards.map((card, i) => (
                        <div key={i} className="bg-surface p-8 rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-2">
                            <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <img src={card.icon} alt={card.title} className="w-8 h-8" />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-4">{card.title}</h4>
                            <p className="text-muted leading-relaxed text-sm">
                                {card.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Speciality;
