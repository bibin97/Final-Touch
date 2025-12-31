import { useBooking } from '../context/BookingContext';

const Features = () => {
    const { openModal } = useBooking();
    const features = [
        {
            title: 'Important Question Drills',
            desc: 'Focus only on exam-priority and high-scoring questions identified from patterns and syllabus weightage. Students avoid wasting time on low-impact topics.',
            why: 'Maximizes marks with minimum effort.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            title: 'Mock Tests & Performance Review',
            desc: 'Full exam-style mock tests followed by deep, student-specific analysis. Mistakes are explained clearly, not just marked wrong.',
            why: 'Students understand why marks are lost — and how to recover them.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                </svg>
            )
        },
        {
            title: 'Time Management Training',
            desc: 'Question-wise time allocation training, smart skipping techniques, and calm paper-solving methods.',
            why: 'Prevents unfinished papers and last-minute panic.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'Error Reduction System',
            desc: 'Repeated mistakes, silly errors, and concept gaps are tracked and corrected systematically.',
            why: 'Even small corrections can boost scores significantly.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: 'Scoring Strategy Guidance',
            desc: 'Clear guidance on which questions to attempt first, which ones to skip, and how to maximize score within limited time.',
            why: 'Students learn to play the exam strategically, not emotionally.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
            )
        },
        {
            title: 'Mentor Confidence Coaching',
            desc: 'One-to-one mentor support to handle fear, pressure, and self-doubt during exams.',
            why: 'A calm student always performs better than a stressed one.',
            icon: (
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )
        }
    ];

    const outcomes = [
        "Better accuracy",
        "Faster paper completion",
        "Reduced exam fear",
        "Clear attempt strategy",
        "Improved confidence",
        "Better scores"
    ];

    return (
        <section id="features" className="py-24 px-6 md:px-12">
            <div className="max-w-[1200px] mx-auto">

                {/* 1. SECTION HEADER */}
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black tracking-tight">
                        What Makes Final Touch <span className="text-[#008080]">Highly Effective</span>
                    </h2>
                    <div className="w-24 h-1.5 bg-[#008080] mx-auto rounded-full mb-8"></div>
                    <p className="text-gray-600 text-xl font-medium max-w-3xl mx-auto leading-relaxed">
                        Each feature is designed to improve accuracy, speed, and confidence — the three pillars of high exam scores.
                    </p>
                </div>

                {/* 2. FEATURE CARDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
                            <div className="w-16 h-16 bg-[#008080] rounded-2xl flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-[#008080] transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                                {feature.desc}
                            </p>
                            <div className="mt-auto pt-6 border-t border-gray-100">
                                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-1">Why it matters</p>
                                <p className="text-[#008080] font-medium italic">
                                    "{feature.why}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 3. HOW THESE FEATURES WORK TOGETHER */}
                <div className="mb-24">
                    <h3 className="text-3xl font-bold text-center mb-12 text-black">How It All Comes Together</h3>
                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-lg border border-gray-100">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6 relative">
                            {[
                                "Identify Priorities",
                                "Practice Limits",
                                "Detect Mistakes",
                                "Fix Weak Areas",
                                "Build Confidence",
                                "Perform Better"
                            ].map((step, idx, arr) => (
                                <div key={idx} className="contents">
                                    <div className="flex flex-col items-center text-center z-10">
                                        <div className="w-10 h-10 rounded-full bg-[#008080]/10 border border-[#008080] flex items-center justify-center text-[#008080] font-bold text-sm mb-3">
                                            {idx + 1}
                                        </div>
                                        <span className="font-bold text-gray-800 text-sm md:text-base leading-tight max-w-[120px]">{step}</span>
                                    </div>
                                    {idx < arr.length - 1 && (
                                        <div className="hidden md:block h-px w-full bg-gray-200 flex-1 relative top-[-1.5rem]">
                                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t-2 border-r-2 border-gray-300 rotate-45"></div>
                                        </div>
                                    )}
                                    {/* Mobile arrow */}
                                    {idx < arr.length - 1 && (
                                        <div className="md:hidden text-gray-300 text-xl">↓</div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 4. OUTCOMES SECTION */}
                <div className="mb-24 text-center">
                    <h3 className="text-3xl font-bold mb-12 text-black">What Students Experience After Final Touch</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {outcomes.map((outcome, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 justify-start md:justify-center hover:shadow-md transition-shadow">
                                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 flex-shrink-0">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="font-bold text-gray-800 text-left">{outcome}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. MICRO-TESTIMONIAL */}
                <div className="max-w-3xl mx-auto mb-20">
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 text-center relative overflow-hidden">
                        <div className="text-6xl text-[#008080]/10 absolute top-4 left-4 font-serif leading-none">“</div>
                        <p className="text-xl md:text-2xl text-gray-700 font-medium italic relative z-10 leading-relaxed">
                            My child stopped panicking during exams and started finishing papers on time.
                        </p>
                        <div className="mt-6 flex items-center justify-center gap-2">
                            <div className="h-1 w-12 bg-[#008080] rounded-full"></div>
                        </div>
                    </div>
                </div>

                {/* 6. FINAL CTA */}
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-12 rounded-[2.5rem] shadow-xl border border-gray-100 text-center transform hover:scale-[1.01] transition-transform duration-300">
                        <h2 className="text-4xl font-bold text-black mb-4">Finish Strong. Score Higher.</h2>
                        <p className="text-gray-600 text-lg mb-10">A focused final phase can change the entire result.</p>
                        <button
                            onClick={openModal}
                            className="inline-flex items-center justify-center px-10 py-5 rounded-full font-bold text-black bg-yellow-400 hover:bg-[#008080] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
                        >
                            Book a Free Session
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Features;
