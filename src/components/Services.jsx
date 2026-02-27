import React from 'react';

const Skills = () => {
    // Extensive list of MERN + relevant stack skills using custom inline SVGs
    // Colors tuned closely to official brand colors for recognition
    const skills = [
        {
            name: "HTML5",
            color: "#E34F26",
            bgColor: "rgba(227, 79, 38, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "CSS3",
            color: "#1572B6",
            bgColor: "rgba(21, 114, 182, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" alt="CSS3" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "JavaScript",
            color: "#F7DF1E",
            bgColor: "rgba(247, 223, 30, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "React",
            color: "#61DAFB",
            bgColor: "rgba(97, 218, 251, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "Node.js",
            color: "#339933",
            bgColor: "rgba(51, 153, 51, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" alt="Node.js" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "MongoDB",
            color: "#47A248",
            bgColor: "rgba(71, 162, 72, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" alt="MongoDB" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "Tailwind CSS",
            color: "#06B6D4",
            bgColor: "rgba(6, 182, 212, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        },
        {
            name: "Bootstrap",
            color: "#7952B3",
            bgColor: "rgba(121, 82, 179, 0.1)",
            icon: <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg" alt="Bootstrap" className="w-12 h-12 group-hover:scale-110 transition-transform" />
        }
    ];

    return (
        <section id="skills" className="py-24 px-8 lg:px-24 bg-surface/30">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                    <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">SKILLS</h2>
                    <h3 className="text-4xl font-bold text-white">My Tech Stack</h3>
                    <p className="text-muted leading-relaxed mx-auto pt-2">
                        I specialize in building full-stack web applications utilizing the robust MERN stack
                        and complementary modern frontend tooling.
                    </p>
                    <div className="flex justify-center pt-2">
                        {/* Glowing orange dash reflecting brand */}
                        <div className="w-8 h-1 bg-gradient-to-r from-white to-[#FD853A] rounded-full shadow-[0_0_10px_#FD853A]"></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-surface p-8 rounded-2xl border border-white/5 transition-all duration-300 group hover:-translate-y-2 flex flex-col items-center justify-center gap-6"
                            style={{
                                '--hover-border-color': skill.color,
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = skill.color;
                                e.currentTarget.style.boxShadow = `0 10px 30px -10px ${skill.color}40`;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}
                        >
                            <div
                                className="w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                                style={{
                                    backgroundColor: skill.bgColor,
                                    color: skill.color
                                }}
                            >
                                {skill.icon}
                            </div>
                            <h4 className="text-lg font-bold text-white text-center whitespace-nowrap">{skill.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
