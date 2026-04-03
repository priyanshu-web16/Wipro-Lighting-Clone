import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    "Company",
    "Products",
    "Application Areas",
    "Smart Solutions",
    "Gallery",
    "Contact Us",
  ];

  return (
    <header className="w-full shadow-sm border-b">
      {/* Top Bar */}
      <div className="bg-gray-200 text-xs text-gray-600 px-4 py-2 flex justify-center md:justify-between">
        <ul className="hidden md:flex md:font-semibold md:mx-8 cursor-pointer hover:text-black">
        <li className="mx-4">VISIT TO OUR MYWIPROVERSE</li>  
        <li className="mx-4">FIND YOUR DEALER</li> 
        <li className="mx-4"> EXPERIENCE CENTRE VISIT FORM</li>   
        </ul>
      </div>

      {/* Main Navbar */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-purple-700 font-bold text-xl">
            wipro <span className="text-blue-500 font-normal">lighting</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8 text-gray-700 font-medium">
          {menuItems.map((item, index) => (
            <div key={index} className="flex items-center gap-1 cursor-pointer hover:text-purple-700">
              {item}
              {(item === "Company" ||
                item === "Products" ||
                item === "Application Areas" ||
                item === "Smart Solutions") && (
                <span className="text-xs">▼</span>
              )}
            </div>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <button className="bg-purple-800 p-2 rounded text-white">
            <Search size={18} />
          </button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-4 pb-4 space-y-3 text-gray-700">
          {menuItems.map((item, index) => (
            <div key={index} className="border-b pb-2">
              {item}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
