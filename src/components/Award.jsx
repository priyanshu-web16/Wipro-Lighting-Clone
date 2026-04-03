import React from 'react'

const Award = () => {
  return (
    <div>
      <marquee className="text-violet-950 text-4xl mt-8 font-bold" >Lighting the Future with Innovation Innovative Lights for Inspired Living</marquee>
      <div className='flex justify-center'>
        <button className="border rounded-full px-5 py-2 mt-8 bg-blue-800 text-white hover:bg-violet-800 flex justify-center items-center">
          Visit to the Nearest Dealer
        </button>
      </div>

       <div className="w-full bg-gray-500 hover:bg-gradient-to-r from-purple-800 to-purple-700 py-16 px-4 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        <div className="text-white text-center md:text-left flex-1">
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Wipro Lighting Awards
          </h2>

          <div className="flex justify-center md:justify-start items-center gap-4">
            <span className="text-4xl">⭐</span>
            <span className="text-4xl ">🏆</span>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <div className="bg-gray-200 p-4 md:p-6 shadow-lg max-w-md w-full">
            <div className="bg-purple-400 p-6 flex flex-col md:flex-row items-center gap-6">
              
              <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center text-center text-sm font-bold">
                INDIA DESIGN MARK 2017
              </div>

              <div className="text-white text-center md:text-left">
                <p className="font-semibold text-lg mb-2">
                  Certified excellence in product design
                </p>
                <p className="text-sm underline">VergeLED</p>
                <p className="text-sm underline">Entity</p>
                <p className="text-sm underline">Adapt</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}

export default Award
