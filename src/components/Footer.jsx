import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 pt-16 pb-8">
            <div className="max-w-[1200px] mx-auto px-5">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
                    <div className="col-span-1 md:col-span-2 md:pr-20">
                        <img src={logo} alt="Final Touch Logo" className="h-12 w-auto mb-4" />
                        <p className="text-gray-500 max-w-xs">
                            Refining academic performance for the final lap. Precision, Strategy, Success.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-black mb-6">Program</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">Drills</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">Mock Tests</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">Coaching</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-black mb-6">Connect</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">Contact Us</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">About</a></li>
                            <li><a href="#" className="text-gray-600 hover:text-[#008080] transition-colors">Privacy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} Final Touch. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
