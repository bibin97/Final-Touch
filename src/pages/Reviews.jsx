const Reviews = () => {

    const photoReviews = [
        {
            name: "Arjun N.",
            role: "Grade 10 Student",
            text: "I knew the concepts, but I kept making silly mistakes. Final Touch helped me fix my accuracy. I feel 10x more confident now.",
            img: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&h=150&fit=crop&crop=faces"
        },
        {
            name: "Diya S.",
            role: "Grade 12 Student",
            text: "Time management was my biggest enemy. The drills here showed me exactly which questions to pick first. Saved me so much stress!",
            img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces"
        },
        {
            name: "Rohan K.",
            role: "Grade 12 Student",
            text: "The mentor sessions were a game changer. I went from panic mode to 'Bring it on!' mode in just 3 weeks.",
            img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces"
        }
    ];

    const textReviews = [
        "Just the push I needed!",
        "Accuracy improved by 30%.",
        "No more exam fear.",
        "Best crash course ever.",
        "Highly recommended for last-minute prep.",
        "My speed doubled!",
        "Finally understood exam strategy."
    ];

    const videoReviews = [
        { name: "Anjali's Story", thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&h=280&fit=crop" },
        { name: "Rahul's Journey", thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=280&fit=crop" },
        { name: "Vivaan's Feedback", thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=500&h=280&fit=crop" }
    ];

    return (
        <section id="reviews" className="py-20">
            <div className="max-w-[1200px] mx-auto px-5">

                {/* 0. Outcomes Section (Moved here) */}
                <div id="outcomes" className="bg-white rounded-3xl p-10 md:p-16 text-center shadow-xl border border-gray-100 relative overflow-hidden mb-20">
                    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-black relative z-10">Outcomes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
                        {[
                            "Higher answer accuracy",
                            "Faster writing & problem-solving",
                            "Better time control",
                            "Reduced exam stress",
                            "Improved final scores",
                            "Strategic Paper Attempt"
                        ].map((outcome, i) => (
                            <div key={i} className="bg-gray-100 p-4 rounded-xl border border-transparent font-medium text-gray-800 hover:border-[#008080]/30 transition-colors">
                                {outcome}
                            </div>
                        ))}
                    </div>
                    <p className="mt-10 text-xl font-semibold text-[#008080] relative z-10">
                        This is where learning becomes exam-ready performance.
                    </p>
                </div>

                <h2 className="text-4xl font-bold mb-12 text-center text-[#008080]">Student Stories</h2>

                {/* 1. Photo Reviews */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    {photoReviews.map((review, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
                            <img src={review.img} alt={review.name} className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-[#F4F5F7]" />
                            <p className="text-gray-700 italic mb-4">"{review.text}"</p>
                            <h4 className="font-bold text-black">{review.name}</h4>
                            <span className="text-sm text-[#008080]">{review.role}</span>
                        </div>
                    ))}
                </div>

                {/* 2. Text Reviews Auto-Scrolling Carousel */}
                <div className="mb-20 overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-[#F4F5F7] to-transparent z-10"></div>
                    <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-[#F4F5F7] to-transparent z-10"></div>

                    <div className="flex gap-6 animate-scroll whitespace-nowrap">
                        {/* Duplicate array for seamless loop */}
                        {[...textReviews, ...textReviews, ...textReviews].map((text, i) => (
                            <div key={i} className="inline-block bg-white px-6 py-3 rounded-full shadow-sm border border-gray-100 text-gray-700 font-medium">
                                {text}
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. Video Reviews */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {videoReviews.map((video, index) => (
                        <div key={index} className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer bg-black">
                            <img src={video.thumbnail} alt={video.name} className="w-full h-56 object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <div className="w-0 h-0 border-t-8 border-t-transparent border-l-[16px] border-l-white border-b-8 border-b-transparent ml-1"></div>
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent">
                                <p className="text-white font-semibold">{video.name}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
        </section>
    );
};

export default Reviews;
