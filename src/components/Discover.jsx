import React from 'react'

const Discover = () => {
  return (
    <div>
      <div className="max-lg:hidden">
          <img
            src="src/assets/Discover-lights.png"
            alt="Lighting"
           
          />
        </div>

        <div>
            <h2 className="text-2xl md:text-3xl font-bold text-purple-900 m-5 md:mx-40">
                Wipro Lighting
                </h2>
        </div>

        <div className='md:flex md:mx-40 md:mt-10 m-5 text-[14px] max-md:overflow-hidden '>
            <p className='md:mr-20 w-full'>With a network of 35 branches and 400+ dedicated stockists, Wipro Lighting delivers tailored, technology-driven solutions that redefine lighting standards excellence. Our expert team, backed by in-house manufacturing, excels in creating innovative LED-Lighting products and smart lighting systems that are energy-efficient and adaptable. As leaders in green building lighting, we’re proud to light up 55% of the country’s sustainable spaces. At Wipro Lighting, we innovate and inspire</p>
            <p className='w-full'>with light, exploring its many facets to illuminate ideas and enrich human experiences. We’re all about creating welcoming, lively, and energy-efficient environments that match our customers' evolving needs. With a focus on design, we blend the latest tech with creative flair to make every space stand out. </p>
        </div>

         <button className="bg-blue-600 hover:bg-violet-700 text-white px-6 py-3 rounded-full shadow-md transition m-5 md:mx-125 hover:scale-95">
         Discover More
         </button>
    </div>
  )
}

export default Discover


 

