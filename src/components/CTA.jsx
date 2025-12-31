import { useBooking } from '../context/BookingContext';

const CTA = () => {
    const { openModal } = useBooking();
    return (
        <section id="cta" className="py-20 bg-[#F4F5F7] text-center">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="max-w-4xl mx-auto py-16 px-8 bg-white rounded-3xl shadow-lg border border-gray-100">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#008080]">
                        Give Your Preparation the Final Push.
                    </h2>
                    <div className="flex flex-col md:flex-row justify-center gap-6 mb-10 text-lg text-gray-700 font-medium">
                        <span>Polish your learning.</span>
                        <span className="hidden md:inline">•</span>
                        <span>Eliminate mistakes.</span>
                        <span className="hidden md:inline">•</span>
                        <span>Perform with confidence.</span>
                    </div>

                    <button
                        onClick={openModal}
                        className="inline-flex items-center justify-center px-10 py-4 rounded-full font-bold text-black bg-yellow-400 hover:bg-[#008080] hover:text-white shadow-lg transition-all text-xl cursor-pointer transform hover:-translate-y-1"
                    >
                        👉 Join Final Touch Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
