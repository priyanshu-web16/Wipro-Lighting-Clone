// Slick Carousel

import Slider from "react-slick";
import { jsxDEV } from "react/jsx-dev-runtime";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const arr = [
  {
    id: 1,
    title: "Stadium Light",
    img: "https://images.unsplash.com/photo-1605172803936-0d4ccaca54ba?q=80&w=654&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Flood Light",
    img: "https://images.unsplash.com/photo-1762445964939-123200d655ee?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Solar Light",
    img: "https://plus.unsplash.com/premium_photo-1679815130906-86ca0af700a5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGZsb29kJTIwbGlnaHRzfGVufDB8fDB8fHww",
  },
  {
    id: 4,
    title: "Reflector Light(12W)",
    img: "https://plus.unsplash.com/premium_photo-1726863258778-a639c27fe2aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8UmVmbGVjdG9yJTIwTGlnaHR8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 5,
    title: "Solar Lights",
    img: "https://plus.unsplash.com/premium_photo-1679607686280-53c9473f5a80?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c29sYXIlMjBsaWdodHN8ZW58MHx8MHx8fDA%3D",
  },
  {
    id: 6,
    title: "Flood Light",
    img: "https://images.unsplash.com/photo-1702721466957-d5e169cd762b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNvbGFyJTIwbGlnaHRzfGVufDB8fDB8fHww",
  }
];

export default function Offerings() {
  const settings = {
    autoplay:true,
    autoplaySpeed:1000,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-full px-4 md:px-10 py-10 bg-white">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">
            Our New Offering Is Here
          </h2>
          <p className="text-gray-500 mt-1">Smarter, Better, Faster</p>
        </div>
        <button className="border rounded-full px-5 py-2 text-sm hover:bg-violet-800">
          View all
        </button>
      </div>

      <Slider {...settings}>
        {arr.map((item) => (

          <div key={item.id} className="px-2">
            <div className="bg-[#e8d7df] rounded-2xl p-6 flex items-center justify-center h-64">
              <img
                src={item.img}
                alt={item.title}
                className="h-40 object-contain"
              />
            </div>
            <p className="mt-4 text-center text-sm md:text-base">
              {item.title}
            </p>
          </div>
        ))}
      </Slider>
    </div>
  );
}
