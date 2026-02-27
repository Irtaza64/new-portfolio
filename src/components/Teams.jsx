import React from 'react';

const Teams = () => {
    const team = [
        { role: "UI & UX Design" },
        { role: "UI & UX Design" },
        { role: "UI & UX Design" },
        { role: "UI & UX Design" }
    ];

    return (
        <section id="teams" className="py-24 px-8 lg:px-24">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="space-y-4 max-w-2xl mx-auto">
                        <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">TEAMS</h2>
                        <h3 className="text-4xl font-bold text-white">My team members</h3>
                        <p className="text-gray-400 mt-6 max-w-lg mx-auto leading-relaxed">
                            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                            Velit officia consequat duis enim velit mollit.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {team.map((member, i) => (
                        <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-surface">
                            <div className="w-full h-full bg-gray-600"></div> {/* Placeholder for team image */}
                            <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-background to-transparent opacity-90 transition-transform duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <h4 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{member.role}</h4>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Teams;
