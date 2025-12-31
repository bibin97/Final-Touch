import { useState } from 'react';
import logo from '../assets/logo.png';
import { useBooking } from '../context/BookingContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { openModal } = useBooking();

  return (
    <nav className="fixed top-0 left-0 w-full h-20 flex items-center z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 transition-all">
      <div className="max-w-[1200px] mx-auto px-5 w-full flex justify-between items-center">
        <a href="#" className="flex-shrink-0">
          <img src={logo} alt="Final Touch Logo" className="h-10 w-auto" />
        </a>

        <button className="md:hidden text-2xl text-black bg-transparent border-none cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>

        <ul className={`flex gap-8 md:flex-row flex-col absolute md:static top-20 left-0 w-full md:w-auto bg-[#F4F5F7] md:bg-transparent p-5 md:p-0 border-b md:border-none border-gray-200 ${isOpen ? 'flex' : 'hidden md:flex'}`}>
          {['Home', 'About', 'Features', 'Reviews'].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-600 relative group transition-colors hover:text-[#008080]"
                onClick={() => setIsOpen(false)}
              >
                {item}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-[#008080] transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                setIsOpen(false);
                openModal();
              }}
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full font-semibold text-black bg-yellow-400 hover:bg-[#008080] hover:text-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Book Session
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
