const cards = [
  {
    title: "Modern Workspaces",
    desc: "Balanced and Uniform lighting distribution.",
    bg: "bg-[#c7dde0]",
    image:
      "https://images.unsplash.com/photo-1647846952932-58641270e5fe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    
  },
  {
    title: "Industry",
    desc: "The Lighting Standard for Industry",
    bg: "bg-[#e5e1c8]",
    image:
      "https://images.unsplash.com/photo-1759830350427-80a1d662fd59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlnaHQlMjBpbmR1c3RyeXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Smart & Connected Lighting",
    desc: "The Intelligent Lighting Evolution",
    bg: "",
    image:
      "https://plus.unsplash.com/premium_photo-1727509754856-dfb3ff9bcbb4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c21hcnQlMjBsaWdodHxlbnwwfHwwfHx8MA%3D%3D",
    overlay: true,
  },
  {
    title: "Outdoor",
    desc: "Bringing Life Outdoors",
    bg: "bg-[#c7d6e5]",
    image:
      "https://plus.unsplash.com/premium_photo-1673379538677-ab0062bf944a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8U3RyZWV0TGlnaHR8ZW58MHx8MHx8fDA%3D",
    
  },
];

export default function LightingGrid() {
  return (
    <div className="relative p-4 md:p-6">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`relative overflow-hidden ${card.bg} ${
              card.span || ""
            } h-[250px] md:h-[300px]`}
          >
            {/* Image */}
            <img
              src={card.image}
              alt={card.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />

            {/* Overlay (for darker card) */}
            {card.overlay && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            )}

            {/* Text */}
            <div className="absolute bottom-6 left-6 z-10 text-white md:text-white">
              <h2
                className={`text-xl md:text-2xl font-bold ${
                  card.overlay ? "text-white" : "text-white"
                }`}
              >
                {card.title}
              </h2>
              <p
                className={`text-sm mt-1 ${
                  card.overlay ? "text-white" : "text-white"
                }`}
              >
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}