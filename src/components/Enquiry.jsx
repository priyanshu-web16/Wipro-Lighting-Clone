import React from "react";
import Slider from "react-slick";
import {
  Globe,
  BadgeCheck,
  Cpu,
  Leaf,
  Sprout,
} from "lucide-react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const features = [
  {
    icon: <Globe size={40} />,
    title: "International Design Standards",
    desc: "Bring International flair to your office",
  },
  {
    icon: <BadgeCheck size={40} />,
    title: "ISO certified",
    desc: "ISO 9001:2015 ISO 14001:2015 ISO 45001:2018",
  },
  {
    icon: <Cpu size={40} />,
    title: "Advance Technology",
    desc: "lighting powered by IoT",
  },
  {
    icon: <Leaf size={40} />,
    title: "Good For Planet",
    desc: "Promoting sustainability through responsible innovation",
  },
  {
    icon: <Globe size={40} />,
    title: "International Design Standards",
    desc: "Bring International flair to your office",
  },
  {
    icon: <Sprout size={40} />,
    title: "Good for Environment",
    desc: "Promotes Clean & Green Environment",
  },
];

const CTASection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <div className="w-full">
      
      <div className="bg-gray-100 py-16 px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          
          <div className="text-center md:text-left">
            <h1 className="text-3xl md:text-5xl md:mx-8 font-semibold text-purple-700 mb-6">
              Transform Your Space With Wipro Lighting!
            </h1>

            <button className="bg-blue-800 hover:bg-violet-900 hover:scale-95 text-white md:mx-40 px-8 py-3 rounded-full text-lg">
              Submit Enquiry
            </button>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              alt="office"
              className="w-full max-w-md rounded-md shadow-lg"
            />
          </div>

        </div>
      </div>

      <div className="bg-black py-12 px-4 md:px-10">
        <div className="max-w-7xl mx-auto">
          
          <Slider {...settings}>
            {features.map((item, i) => (
              <div key={i} className="px-4">
                <div className="flex flex-col items-center text-center text-white">
                  
                  <div className="border border-gray-500 rounded-full p-6 mb-4">
                    {item.icon}
                  </div>

                  <h3 className="text-sm md:text-base font-semibold mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-400">
                    {item.desc}
                  </p>

                </div>
              </div>
            ))}
          </Slider>

        </div>
      </div>

    </div>
  );
};

export default CTASection;