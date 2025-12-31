import { useBooking } from '../context/BookingContext';
import studentHero from '../assets/hero-student.png';

const Hero = () => {
    const { openModal } = useBooking();
    const valueProps = [
        {
            title: "High-probability questions",
            desc: "Focus on exam-relevant patterns.",
            icon: "🎯"
        },
        {
            title: "Time-bound sessions",
            desc: "Master speed and paper management.",
            icon: "⏱️"
        },
        {
            title: "Error reduction",
            desc: "Turn silly mistakes into marks.",
            icon: "✅"
        },
        {
            title: "Exam confidence",
            desc: "Walk into the exam hall fearless.",
            icon: "🚀"
        }
    ];

    return (
        <section id="home" className="relative min-h-screen pt-40 pb-20 overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-5 w-full">

                {/* HERO CONTENT */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Content */}
                    <div className="text-left z-10 flex flex-col items-start pt-4">
                        {/* Headline */}
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[#008080]">
                            Finish Strong. <br /> Score Higher.
                        </h1>

                        {/* Subheading */}
                        <p className="text-xl md:text-2xl font-medium text-black mb-4 leading-relaxed max-w-lg">
                            A last-phase exam finishing program focused on accuracy, speed, and smart scoring — when it matters most.
                        </p>

                        {/* Urgency Line */}
                        <p className="text-gray-500 text-sm font-medium mb-8 flex items-center gap-2 bg-white/50 px-4 py-2 rounded-full w-fit">
                            ⏳ Designed for the final weeks before exams
                        </p>

                        {/* 4 Cards in Small Boxes (2x2 Grid) */}
                        <div className="grid grid-cols-2 gap-3 mb-10 w-full max-w-md">
                            {valueProps.map((prop, index) => (
                                <div key={index} className="bg-white p-3 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-start gap-3">
                                    <div className="text-lg bg-[#F4F5F7] p-1.5 rounded-md">
                                        {prop.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-black leading-tight mb-0.5">{prop.title}</h3>
                                        {/* Optional: Descriptive text can be hidden or very small for 'small box' look, keeping it tiny here */}
                                        <p className="text-[10px] text-gray-500 leading-tight">{prop.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CTA Section (Below Cards) */}
                        <div className="flex flex-col items-start gap-3">
                            <button
                                onClick={openModal}
                                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-black bg-yellow-400 shadow-[0_4px_14px_rgba(250,204,21,0.5)] text-lg transition-transform duration-200 hover:scale-105 active:scale-95 hover:bg-[#008080] hover:text-white"
                            >
                                Book Your Free Final Touch Session
                            </button>
                            <p className="text-sm font-medium text-gray-500 ml-1">
                                ⭐ Trusted by parents & students during exam season
                            </p>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative flex justify-center lg:justify-end z-0 lg:-mt-16">
                        <div className="relative w-full max-w-[380px]">
                            {/* Decorative blob behind image */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br from-[#008080]/10 to-transparent rounded-full blur-3xl -z-10"></div>
                            <img
                                src={studentHero}
                                alt="Student succeeding in exams"
                                className="w-full h-auto object-contain drop-shadow-2xl"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
