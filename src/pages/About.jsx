import React from 'react';
import { useBooking } from '../context/BookingContext';

const About = () => {
    const { openModal } = useBooking();
    return (
        <div id="about" className="font-sans text-gray-900">
            {/* 1. HERO SECTION – WHY WE EXIST */}
            <section className="relative py-24 px-6 md:px-12 text-center overflow-hidden">
                <div className="max-w-4xl mx-auto relative z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-black">
                        Fixing Learning Gaps at the <span className="text-[#008080]">Root Level.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
                        Final Touch is a structured foundation-correction program designed to identify academic gaps and rebuild core understanding—so students can learn confidently at their grade level.
                    </p>
                    <button
                        onClick={openModal}
                        className="inline-block bg-yellow-400 text-black font-bold py-4 px-8 rounded-full shadow-lg hover:shadow-xl hover:bg-[#008080] hover:text-white transition-all transform hover:-translate-y-1"
                    >
                        Book a Free Diagnostic Session
                    </button>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-[#008080]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
            </section>

            {/* 2. THE PROBLEM WE ADDRESS */}
            <section className="py-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Understanding the Real Struggle</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">We look beyond marks to find the hidden hurdles holding students back.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Weak Fundamentals", desc: "Struggling with basics from previous grades.", icon: "📉" },
                            { title: "Confusion", desc: "Feeling lost despite attending regular classes.", icon: "😕" },
                            { title: "Fear of Subjects", desc: "Anxiety towards specific topics or exams.", icon: "😰" },
                            { title: "Lack of Confidence", desc: "Hesitation to tackle new problems.", icon: "😶" }
                        ].map((card, idx) => (
                            <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:border-[#008080]/30 group">
                                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform">{card.icon}</div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#008080] transition-colors">{card.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. WHAT IS FINAL TOUCH? */}
            <section className="py-20 px-6 md:px-12">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6 text-[#008080]">What is Final Touch?</h2>
                        <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                            It’s not just another class. It’s a dedicated system to reset, rebuild, and relaunch your academic journey.
                        </p>
                        <div className="space-y-4">
                            <div className="flex flex-col gap-2">
                                <h4 className="font-bold text-red-500 flex items-center gap-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg> It is NOT:</h4>
                                <ul className="pl-8 list-disc text-gray-600 space-y-1">
                                    <li>Regular Tuition</li>
                                    <li>Crash Course</li>
                                    <li>Exam Coaching</li>
                                </ul>
                            </div>
                            <div className="w-full h-px bg-gray-200 my-2"></div>
                            <div className="flex flex-col gap-2">
                                <h4 className="font-bold text-[#008080] flex items-center gap-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> It IS:</h4>
                                <ul className="pl-8 list-disc text-gray-800 font-medium space-y-1">
                                    <li>A Learning Gap Correction System</li>
                                    <li>A Foundation Rebuilding Program</li>
                                    <li>A Structured Academic Support Model</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-4">
                        {[
                            {
                                title: "Structured Rebuilding",
                                desc: "Fix missed concepts step by step",
                                icon: "🏗️"
                            },
                            {
                                title: "Focused Reset Phase",
                                desc: "Clear confusion before moving ahead",
                                icon: "🔄"
                            },
                            {
                                title: "Confidence First Approach",
                                desc: "Reduce pressure, rebuild belief",
                                icon: "💪"
                            }
                        ].map((card, idx) => (
                            <div key={idx} className="bg-white p-5 rounded-xl shadow-md border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-shadow">
                                <div className="w-12 h-12 bg-[#008080]/10 rounded-full flex-shrink-0 flex items-center justify-center text-xl">
                                    {card.icon}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 text-lg">{card.title}</h4>
                                    <p className="text-gray-600 text-sm">{card.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. WHO IS FINAL TOUCH FOR? */}
            <section className="py-20 px-6 md:px-12">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Who is <span className="text-[#008080]">Final Touch</span> For?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-[#F4F5F7] p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                            <div className="inline-block p-3 bg-blue-100 rounded-full text-blue-600 mb-4 font-bold">Grades 8–12</div>
                            <p className="text-gray-700 font-medium">Students across CBSE, ICSE, and State syllabi.</p>
                        </div>

                        <div className="bg-[#F4F5F7] p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                            <div className="inline-block p-3 bg-purple-100 rounded-full text-purple-600 mb-4 font-bold">The Struggler</div>
                            <p className="text-gray-700 font-medium">Those who completed the syllabus but still struggle to understand or solve problems.</p>
                        </div>

                        <div className="bg-[#F4F5F7] p-8 rounded-xl text-center hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                            <div className="inline-block p-3 bg-orange-100 rounded-full text-orange-600 mb-4 font-bold">The Doubtful</div>
                            <p className="text-gray-700 font-medium">Students who have lost confidence and need clarity before facing exams.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. HOW FINAL TOUCH WORKS (VERTICAL GAME MAP) */}
            <section className="py-24 px-6 md:px-12 overflow-hidden relative">
                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl font-extrabold mb-4 tracking-tight drop-shadow-sm text-[#008080]">Quest for Success</h2>
                        <p className="text-gray-600 text-lg">Hover over a level to unlock the checkpoint!</p>
                    </div>

                    <style>{`
                        @keyframes fadeInUp {
                            from { opacity: 0; transform: translateY(30px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                        .animate-fade-in-up {
                            animation: fadeInUp 0.8s ease-out forwards;
                        }
                    `}</style>
                    <div className="relative">
                        {/* CENTRAL PATH LINE */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gray-300 md:-translate-x-1/2 rounded-full"></div>
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 border-r-2 border-dashed border-[#008080] md:-translate-x-1/2 opacity-50 h-full"></div>

                        {/* LEVEL NODES */}
                        {[
                            { title: "Diagnostic Assessment", desc: "We scan your skills to find hidden weaknesses.", icon: "🔍" },
                            { title: "Gap Identification", desc: "Pinpointing exactly what needs fixing.", icon: "🎯" },
                            { title: "Personalized Roadmap", desc: "A custom strategy built just for you.", icon: "🗺️" },
                            { title: "Rebuilding Sessions", desc: "Intensive training to master the basics.", icon: "🛠️" },
                            { title: "Continuous Guidance", desc: "Mentorship until the final victory.", icon: "🏆" }
                        ].map((step, idx) => (
                            <div
                                key={idx}
                                className={`relative flex items-center mb-16 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''} group opacity-0 animate-fade-in-up`}
                                style={{ animationDelay: `${idx * 0.4}s` }}
                            >

                                {/* 1. SIDE CONTROLS (Empty on one side for zig-zag) */}
                                <div className="hidden md:block w-1/2"></div>

                                {/* 2. THE LEVEL NODE (Center) */}
                                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                                    <div className="w-12 h-12 md:w-16 md:h-16 bg-yellow-400 rounded-full flex items-center justify-center text-xl md:text-2xl transition-all duration-500 group-hover:scale-125 shadow-lg group-hover:shadow-[0_0_20px_rgba(250,204,21,0.6)] group-hover:rotate-12 cursor-pointer relative">
                                        <span className="group-hover:opacity-0 transition-opacity absolute text-black font-bold">{idx + 1}</span>
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute text-black">{step.icon}</span>
                                    </div>
                                </div>

                                {/* 3. THE CONTENT CARD */}
                                <div className="ml-16 md:ml-0 w-full md:w-1/2 pl-4 md:px-12">
                                    <div className={`
                                        bg-white backdrop-blur-sm border border-gray-200 p-6 rounded-2xl transform transition-all duration-500 shadow-md 
                                        translate-x-0 group-hover:-translate-y-2 group-hover:shadow-xl group-hover:border-[#008080]
                                        ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}
                                    `}>
                                        <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 uppercase tracking-wider ${idx % 2 === 0 && 'md:float-right md:ml-auto'} group-hover:bg-[#008080] group-hover:text-white bg-gray-200 text-gray-700 transition-colors`}>
                                            Level {idx + 1}
                                        </div>
                                        <div className="clear-both"></div>
                                        <h3 className="text-xl font-bold mb-2 text-black group-hover:text-[#008080] transition-colors">{step.title}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-600 transition-colors">
                                            {step.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* FINAL REWARD */}
                        <div className="flex justify-center mt-12 relative z-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.2s' }}>
                            <div className="px-8 py-3 bg-[#008080] text-white font-bold rounded-full shadow-lg animate-bounce">
                                🌟 MISSION COMPLETED
                            </div>
                        </div>
                    </div>
                </div>

                {/* BACKGROUND DECORATION */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #000000 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.05 }}>
                </div>
            </section>

            {/* 6. EDUCATIONAL PHILOSOPHY */}
            <section className="py-20 px-6 md:px-12">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-8 text-gray-900">Why We Do This</h2>
                    <div className="bg-[#F4F5F7] p-10 rounded-3xl relative overflow-hidden">
                        <span className="absolute top-4 left-6 text-6xl text-gray-200 font-serif">“</span>
                        <p className="text-xl text-gray-700 italic relative z-10 leading-relaxed mb-6">
                            We believe that rushing through the syllabus without a strong foundation is the fastest way to failure. Concept clarity must always come before memorization. When a student understands the 'why' and 'how', the marks follow naturally.
                        </p>
                        <span className="absolute bottom-4 right-6 text-6xl text-gray-200 font-serif rotate-180">“</span>
                        <h4 className="font-bold text-[#008080]">Our Philosophy</h4>
                    </div>
                </div>
            </section>



            {/* 7. MENTOR & GUIDANCE SYSTEM */}
            <section className="py-20 px-6 md:px-12 border-t border-gray-200">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold mb-6">Mentorship First, <br />Teaching Second.</h2>
                        <p className="text-gray-600 mb-6 text-lg">
                            Our mentors don't just teach chapters; they monitor progress, provide emotional support, and ensure that every student feels heard and properly guided.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Dedicated Student Monitoring",
                                "Transparent Parent Communication",
                                "Emotional & Academic Support System",
                                "Focus on Process, Not Just Results"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm">✓</div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="order-1 md:order-2">
                        <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                            {/* Decorative background blob */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#008080]/5 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                                {[
                                    { title: "Personal Strategy", desc: "Custom roadmap for every student.", icon: "🗺️" },
                                    { title: "Daily Tracking", desc: "Monitoring progress, not just marks.", icon: "📊" },
                                    { title: "Exam Mindset", desc: "Building confidence & reducing anxiety.", icon: "🧠" },
                                    { title: "Doubt Clearance", desc: "Instant help, no question too small.", icon: "💡" }
                                ].map((feature, idx) => (
                                    <div key={idx} className="bg-gray-50 hover:bg-[#008080]/5 p-5 rounded-2xl transition-colors duration-300 border border-transparent hover:border-[#008080]/10 cursor-default">
                                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 text-xl">
                                            {feature.icon}
                                        </div>
                                        <h4 className="font-bold text-gray-900 text-sm mb-1">{feature.title}</h4>
                                        <p className="text-gray-500 text-xs leading-relaxed">{feature.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. CLOSING CTA */}
            <section className="py-24 px-6 md:px-12 text-center">
                <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-xl border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300">
                    <h2 className="text-4xl font-bold mb-6 text-gray-900">Strong Foundations Create Strong Results.</h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                        <button onClick={openModal} className="px-8 py-4 bg-yellow-400 text-black font-bold rounded-full hover:bg-[#008080] hover:text-white transition-colors shadow-md">
                            Book a Free Diagnostic Session
                        </button>
                        <button onClick={openModal} className="px-8 py-4 bg-[#008080] text-white font-semibold rounded-full hover:bg-yellow-400 hover:text-black transition-colors shadow-md">
                            Speak to an Academic Advisor
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
