import { useEffect, useState } from "react";
import { Phone, MessageCircle } from "lucide-react";

export default function Animation() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setTimeout(() => setShow(true), 200);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* 🎥 Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="/src/assets/Light-video.mp4"
      >
        {/* Replace with your own lightning video */}
        
      </video>

      {/* 🌑 Dark Overlay */}
       <div className="absolute inset-0 bg-black/60"></div> 

      {/* 🔘 Content */}
      <div className="relative z-10 flex items-end h-full px-6 md:px-16 pb-20">
        <button
          className={`bg-blue-700 hover:bg-violet-800 text-white px-8 py-4 rounded-full text-lg shadow-xl transition-all duration-700 ease-out
          ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 "}`}
        >
          Contact Us
        </button>
      </div>

      {/* 📱 Floating Buttons */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 fixed">
        {/* WhatsApp */}
        <a
          href="#"
          className="bg-green-500 p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-2xl transition duration-300"
        >
          <MessageCircle className="text-white" size={22} />
        </a>

        {/* Call */}
        <a
          href="#"
          className="bg-sky-500 p-4 rounded-full shadow-lg hover:scale-110 hover:shadow-2xl transition duration-300"
        >
          <Phone className="text-white" size={22} />
        </a>
      </div>
    </section>
  );
}