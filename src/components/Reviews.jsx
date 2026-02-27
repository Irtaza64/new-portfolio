import React from 'react';

const Reviews = () => {
    return (
        <section id="client" className="py-24 px-8 lg:px-24 bg-surface">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">

                <div className="flex-1 space-y-8">
                    <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                        “Service is good and I recommend”
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                        Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                        <br /><br />
                        Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                        Velit officia consequat duis enim velit mollit.
                        <br /><br />
                        Exercitation veniam consequat sunt nostrud amet. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
                    </p>
                </div>

                <div className="flex-1 relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                    <div className="w-full h-full bg-gray-600"></div> {/* Placeholder for node 6:520 'image 50' */}
                    {/* Dark gradient overlay as seen in dark mode layouts */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-background/50 to-transparent"></div>
                </div>

            </div>
        </section>
    );
};

export default Reviews;
