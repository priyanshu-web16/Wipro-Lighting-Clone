import React from "react";

const cards = [
  {
    title: "Latest News",
    desc: "Wipro’s new, smart & connected IoT Experience Centre in Pune gets a grand opening",
    tag: "#India, November 29, 2024",
    btn: "View all News",
    color: "bg-purple-800/70",
  },
  {
    title: "Careers",
    desc: "Wipro Lighting, a division of Wipro Enterprises (P) Limited, offers a stable career path with a focus on innovation in LED lighting",
    tag: "",
    btn: "Know More",
    color: "bg-blue-900/70",
  },
  {
    title: "Our Blog",
    desc: "Why India’s Semiconductor Story Is The Backbone Of Vikasit Bharat.",
    tag: "#Industries, March 30, 2026",
    btn: "View all Blog",
    color: "bg-teal-700/70",
  },
  {
    title: "Call to our customer care",
    desc: "We see our customers as invited guests to a party, and we are the hosts.",
    tag: "",
    btn: "Contact Now",
    color: "bg-green-600/80",
  },
  {
    title: "Case Studies",
    desc: "Jawaharlal Nehru Bhawan, Delhi",
    tag: "#Road Lighting, April 24, 2025",
    btn: "View More",
    color: "bg-red-600/80",
  },
];

const InfoGrid = () => {
  return (
    <div
      className="w-full bg-cover bg-center py-10 px-4 md:px-10"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1497366216548-37526070297c')",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        
        {cards.map((card, i) => (
          <div
            key={i}
            className={`p-6 md:p-8 text-white hover:bg-gray-700 rounded-lg ${card.color} backdrop-blur-sm flex flex-col justify-between min-h-[200px]`}
          >
            <div>
              <h3 className="text-xl md:text-2xl font-semibold mb-3">
                {card.title}
              </h3>

              {card.tag && (
                <p className="text-sm opacity-80 mb-2">{card.tag}</p>
              )}

              {card.desc && (
                <p className="text-sm md:text-base opacity-90">
                  {card.desc}
                </p>
              )}
            </div>

            <button className="mt-6 bg-white/20 hover:bg-white/30 transition px-5 py-2 rounded-full text-sm w-fit">
              {card.btn}
            </button>
          </div>
        ))}

      </div>
    </div>
  );
};

export default InfoGrid;