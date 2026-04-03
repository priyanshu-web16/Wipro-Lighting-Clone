import React from "react";

const clients = [
  {
    name: "Nokia",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/02/Nokia_wordmark.svg",
  },
  {
    name: "Dell EMC",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg",
  },
  {
    name: "Amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "ACC",
    logo: "data:image/png;base64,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",
  },
  {
    name: "Britannia",
    logo: "https://logowik.com/content/uploads/images/britannia-industries6604.jpg",
  },
  {
    name: "Godrej",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFtzSwnWCduVyXlbKQaJ_lIrjAwAdT-ULvQQ&s",
  },
  {
    name: "Patanjali",
    logo: "https://vectorseek.com/wp-content/uploads/2023/09/Patanjali-Logo-Vector.svg-.png",
  },
  {
    name: "Maersk",
    logo: "https://www.maersk.com/~/media_sc9/maersk/assets/favicon/ogimage.png",
  },
 
  {
    name: "Sun Pharma",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fe/Logo_Sun_Pharmaceutical.png",
  },
  {
    name: "Deloitte",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4KxGGuDCCkaH9k84NqQ7s9KCIa1gCIaxmwg&s",
  },
  {
    name: "HSBC",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/HSBC_Logo_2018.png",
  },
  {
    name: "L&T",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Larsen-%26-Toubro-Logo.svg",
  },
  {
    name: "Oracle",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
  },
  {
    name: "Jeep",
    logo: "https://www.shutterstock.com/image-vector/vinnytsia-ukraine-january-9-2024-260nw-2410453427.jpg",
  },
  {
    name: "Starbucks",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/1280px-Starbucks_Corporation_Logo_2011.svg.png",
  },
];

const ClientsSection = () => {
  return (
    <div className="w-full bg-gray-100 py-12 px-4 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 border border-gray-300">
        
        <div className="flex flex-col justify-center items-center md:items-start p-8 bg-white border-b md:border-b-0 md:border-r border-gray-300 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Brighter <br /> Together
          </h2>
          <p className="text-gray-600 mb-6">
            The partnerships that shine the best!
          </p>
          <button className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-violet-800 hover:scale-95">
            View All
          </button>
        </div>

        <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 max-md:grid-cols-3">
          {clients.map((client, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-24 bg-white border border-gray-200 p-4"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-h-10 object-contain"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ClientsSection;