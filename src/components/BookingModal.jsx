import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';

const BookingModal = () => {
    const { isModalOpen, closeModal } = useBooking();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        grade: '',
        subject: '',
        place: ''
    });

    // Reset form when modal closes/opens
    useEffect(() => {
        if (isModalOpen) {
            setStep(1);
        }
    }, [isModalOpen]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // --- SUBMISSION LOGIC ---
    // PASTE YOUR GOOGLE SHEET SCRIPT URL HERE
    // PASTE YOUR GOOGLE SHEET SCRIPT URL HERE
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzpNeqqZZS_ecbTAu193y9wdqevG-XTe99Z0zbBbuQ475OKlXOfgn1A_MQYIMpITFcN/exec";

    const sendDataToBackend = async (data, formType) => {
        if (!SCRIPT_URL || SCRIPT_URL.includes("YOUR_GOOGLE_SCRIPT_URL")) {
            console.warn("Please add your Google Script URL in BookingModal.jsx");
            // Simulate success for demo
            return new Promise(resolve => setTimeout(resolve, 800));
        }

        const formData = new FormData();

        // Map internal keys to Google Sheet Headers (EXACT MATCHING)
        const sheetMap = {
            name: "student name",
            whatsapp: "whatsapp number",
            grade: "grade",
            subject: "subject",
            place: "place",
            stage: "stage"
        };

        // Append mapped data
        Object.keys(data).forEach(key => {
            const sheetHeader = sheetMap[key] || key; // Use mapped name or fallback
            formData.append(sheetHeader, data[key]);
        });

        // Send form_type as 'stage' column
        formData.append("stage", formType);

        try {
            await fetch(SCRIPT_URL, {
                method: "POST",
                body: formData,
                mode: "no-cors" // Important for Google Scripts to avoid CORS errors
            });
            console.log("Sent to Sheets:", data);
        } catch (error) {
            console.error("Error sending to Sheets:", error);
        }
    };

    const handleStep1Submit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.whatsapp) {
            alert("Please fill in all fields.");
            return;
        }

        // 1. Check for duplicates in LocalStorage to prevent spamming 'Partial' leads
        const lastPhone = localStorage.getItem('ft_last_lead_phone');

        if (lastPhone !== formData.whatsapp) {
            // New lead! Send "Hidden Submit" (Fire and forget - specific for Partial)
            // We do NOT await here, so the user sees Step 2 immediately.
            sendDataToBackend({
                name: formData.name,
                whatsapp: formData.whatsapp,
                stage: "Step 1 Completed"
            }, 'partial');

            // Save to local storage
            localStorage.setItem('ft_last_lead_phone', formData.whatsapp);
        } else {
            console.log("Duplicate lead detected. Skipping partial submit.");
        }

        // Move to Step 2 Instantly
        setStep(2);
    };

    const handleStep2Submit = async (e) => {
        e.preventDefault();

        if (!formData.grade || !formData.subject || !formData.place) {
            alert("Please fill in all details.");
            return;
        }

        setLoading(true);

        // 2. Send "Complete" Data (Step 1 + Step 2)
        await sendDataToBackend({
            ...formData,
            stage: "Full Application Completed"
        }, 'full');

        setLoading(false);
        alert("Booking Successful! We will contact you shortly.");
        closeModal();
        setFormData({ name: '', whatsapp: '', grade: '', subject: '', place: '' });
    };

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={closeModal}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 transform transition-all scale-100">
                <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                    ✕
                </button>

                {/* Progress Bar */}
                <div className="flex gap-2 mb-8">
                    <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 1 ? 'bg-[#008080]' : 'bg-gray-200'}`}></div>
                    <div className={`h-1.5 flex-1 rounded-full transition-colors ${step >= 2 ? 'bg-[#008080]' : 'bg-gray-200'}`}></div>
                </div>

                <h2 className="text-2xl font-bold mb-2 text-center text-black">
                    {step === 1 ? "Get Started" : "Final Details"}
                </h2>
                <p className="text-gray-500 text-center mb-6 text-sm">
                    {step === 1 ? "Enter your basic info to proceed." : "Tell us a bit more about your needs."}
                </p>

                {step === 1 ? (
                    <form onSubmit={handleStep1Submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Student Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 outline-none transition-all"
                                placeholder="Enter full name"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">WhatsApp Number</label>
                            <input
                                type="tel"
                                name="whatsapp"
                                value={formData.whatsapp}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 outline-none transition-all"
                                placeholder="e.g. 9876543210"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-2 bg-[#008080] text-white font-bold rounded-xl hover:bg-[#006666] transition-colors shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? "Saving..." : "Next →"}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleStep2Submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Grade / Class</label>
                            <select
                                name="grade"
                                value={formData.grade}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 outline-none transition-all bg-white"
                                required
                            >
                                <option value="">Select Grade</option>
                                <option value="Grade 8">Grade 8</option>
                                <option value="Grade 9">Grade 9</option>
                                <option value="Grade 10">Grade 10</option>
                                <option value="Grade 11">Grade 11</option>
                                <option value="Grade 12">Grade 12</option>
                                <option value="Repeater">Repeater</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Subject(s) Needed</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 outline-none transition-all"
                                placeholder="e.g. Maths, Physics"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Place / City</label>
                            <input
                                type="text"
                                name="place"
                                value={formData.place}
                                onChange={handleChange}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#008080] focus:ring-2 focus:ring-[#008080]/20 outline-none transition-all"
                                placeholder="e.g. Kochi"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 mt-2 bg-yellow-400 text-black font-bold rounded-xl hover:bg-yellow-500 transition-colors shadow-lg active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? "Submitting..." : "Confirm Booking ✅"}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default BookingModal;
