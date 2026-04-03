import React from "react";

const Testimonial = () => {
  return (
    <section className="w-full bg-gray-100 py-16 px-6 md:px-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div className="relative flex justify-center items-center">
          <div className="w-80 h-80 md:w-96 md:h-96 bg-purple-100 rounded-full flex flex-col items-center justify-center text-center p-6">
            <span className="text-6xl text-purple-400">“</span>
            <h3 className="text-xl md:text-2xl font-semibold text-purple-900 mb-4">
              Our Clients Say
            </h3>
            <button className="border border-purple-400 text-purple-700 px-5 py-2 rounded-full hover:bg-purple-600 hover:text-white transition">
              View all
            </button>
          </div>

          <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 h-40 border-r border-purple-300"></div>
        </div>

        <div>
          <h3 className="text-xl md:text-2xl font-medium text-gray-800 mb-4">
            Many thanks ! Appreciating Exceptional Service and Partnership
          </h3>

          <p className="text-gray-600 leading-relaxed mb-6">
            I am writing to thank you for the quality of sales and service provided by your company.
            We sincerely appreciate your efficient, gracious customer service, the level of detail
            and accountability you have demonstrated on each order, and the way you conduct business
            as a whole. Your team’s dedication to meeting our needs with professionalism and reliability
            is truly commendable. As we continue to build a stronger partnership together, we fully
            recognize that your support, timely responses, and the continued trust you place in us are
            the foundation of our success. Thank you for being a valuable partner in our journey.
          </p>

          <p className="text-purple-700 font-medium">
            Uttam Kumar Sahu, KROSAKI REFRACTORIES LIMITED
          </p>
        </div>
      </div>

      <div className="hidden md:flex flex-col gap-3 absolute right-6 top-1/2 transform -translate-y-1/2">
        <span className="w-3 h-3 bg-blue-200 rounded-full"></span>
        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
        <span className="w-3 h-3 bg-purple-300 rounded-full"></span>
        <span className="w-3 h-3 bg-green-300 rounded-full"></span>
        <span className="w-3 h-3 bg-blue-300 rounded-full"></span>
      </div>
    </section>
  );
};

export default Testimonial;