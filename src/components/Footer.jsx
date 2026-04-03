import React from 'react';


const WiproFooter = () => {
  return (
    <footer className="bg-black text-gray-400 py-12 px-6 md:px-16 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Brand & Social */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 border-2 border-white rounded-full border-dotted flex items-center justify-center">
              <span className="text-white font-bold text-xs">wipro</span>
            </div>
            <span className="text-white text-2xl font-semibold tracking-tight">wipro</span>
          </div>
          
          
        </div>

        {/* Column 2: Company & Lighting */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:contents gap-8">
          <div className="space-y-4">
            <h3 className="text-white text-lg font-medium">Company</h3>
            <ul className="space-y-2 text-sm ">
              <li className="cursor-pointer hover:text-white">Wipro Lighthinking Story</li>
              <li className="cursor-pointer hover:text-white">Contact Us</li>
              <li className="cursor-pointer hover:text-white">News & Events</li>
              <li className="cursor-pointer hover:text-white">Partnership</li>
              <li className="cursor-pointer hover:text-white">Awards</li>
              <li className="cursor-pointer hover:text-white">Leadership Team</li>
              <li className="cursor-pointer hover:text-white">Environment Policy</li>
              <li className="cursor-pointer hover:text-white">Career</li>
              <li className="cursor-pointer hover:text-white">FAQ</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-white text-lg font-medium">Smart & Connected Lighting</h3>
            <ul className="space-y-2 text-sm">
              <li className="cursor-pointer hover:text-white">Wire Dali Based (POE)</li>
              <li className="cursor-pointer hover:text-white">Wireless Solutions (isense™)</li>
              <li className="cursor-pointer hover:text-white">Solar Lighting</li>
              <li className="cursor-pointer hover:text-white">Human Centric lighting</li>
              <li className="cursor-pointer hover:text-white">Smart Stadium lighting</li>
              <li className="cursor-pointer hover:text-white">Architectural lighting</li>
              <li className="cursor-pointer hover:text-white">Smart Road Lighting</li>
              <li className="cursor-pointer hover:text-white">Intelligent Tunnel management system</li>
            </ul>
          </div>
        </div>

        {/* Column 3: Resources */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-medium">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-white">Locate a Dealer</li>
            <li className="cursor-pointer hover:text-white">Total Cost of Ownership</li>
            <li className="cursor-pointer hover:text-white">Force Green Concept</li>
            <li className="cursor-pointer hover:text-white">Right Light Philosophy</li>
            <li className="cursor-pointer hover:text-white">Dark Sky Philosophy</li>
            <li className="cursor-pointer hover:text-white">Case Studies</li>
            <li className="cursor-pointer hover:text-white">Installation Gallery</li>
            <li className="cursor-pointer hover:text-white">Lighting Glossary</li>
          </ul>
        </div>

        {/* Column 4: Contact & Newsletter */}
        <div className="space-y-8">
          <div className="bg-zinc-900/80 p-4 rounded-xl border border-zinc-800">
            <p className="text-white text-sm font-bold uppercase tracking-wider mb-1">Say Hi!</p>
            <p className="text-blue-400 text-sm break-all cursor-pointer">helpdesk.lighting@wipro.com</p>
          </div>

          <div className="space-y-4">
            <h3 className="text-white text-sm font-medium">Sign up for our Newsletter</h3>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your e-mail address" 
                className="bg-zinc-800 text-sm px-4 py-2 w-full rounded-l-md outline-none focus:ring-1 focus:ring-green-500"
              />
              <button className="bg-green-500 text-black font-bold px-4 py-2 rounded-r-md text-xs uppercase hover:bg-green-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          {/* Expert Contact Section */}
          <div className="bg-emerald-950/30 p-5 rounded-xl border border-emerald-900/50 space-y-4">
            <div className="flex items-center gap-3">
              <div className="text-emerald-500">📞</div>
              <div>
                <p className="text-xs text-emerald-500 uppercase">Talk to our Expert</p>
                <p className="text-white font-bold">18004251969</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-emerald-500">💬</div>
              <div>
                <p className="text-xs text-emerald-500 uppercase">WhatsApp</p>
                <p className="text-white font-bold">911800228222</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <hr className="border-zinc-800 my-10" />

      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-wrap justify-between items-end gap-6">
          <div className="text-xs flex flex-wrap gap-x-4 gap-y-2">
            <span className="hover:text-white cursor-pointer">Wipro Enterprises (P) Limited</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer">Wipro Consumer Care and Lighting (WCCLG)</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer">Yardley India</span>
            <span>|</span>
            <span className="hover:text-white cursor-pointer">NorthWest Switches</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-blue-400">Cisco Partner</p>
              <p className="text-[8px]">Solution Technology Integration Partner</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] pt-4 border-t border-zinc-900">
          <p>© 2026 Wipro Lighting. All Rights Reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span className="hover:text-white cursor-pointer">Terms and Conditions</span>
            <span>/</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          </div>
          <p className="mt-2 md:mt-0">Designed By: <span className="font-bold text-white">PRIYANSHU KUMAR</span></p>
        </div>
      </div>
    </footer>
  );
};

export default WiproFooter;