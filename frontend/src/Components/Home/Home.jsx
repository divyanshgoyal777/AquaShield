import React from 'react'
import { FaHandHoldingWater } from "react-icons/fa";
import { LuVegan } from "react-icons/lu";
import { RiCopperCoinFill } from "react-icons/ri";
import Photo from '../../../public/photo.jpg'
import { RiNumber1 } from "react-icons/ri";
import { RiNumber2 } from "react-icons/ri";
import { RiNumber3 } from "react-icons/ri";
import { RiNumber4 } from "react-icons/ri";


const Home = () => {
  return (
    <div className='  mt-20'>
      <div className='flex flex-col sm:flex-row px-5 sm:px-20 justify-between'>
      <div className='w-full sm:w-[50%] flex flex-col items-start justify-center'>
        <h1 className='text-4xl sm:text-5xl font-bold leading-14'>AquaShield: Smart Water Purification and Distribution System</h1>
        <p className='mt-5 '>Water mismanagement and contamination pose significant challenges
           to public health and daily life. Traditional water systems often lack real-time monitoring,
            leading to wastage, contamination, and supply shortages.
        </p>
      </div>
      <div>
        <img src={Photo} alt="" className='w-[35vw] rounded-4xl hidden sm:block'/>
      </div>
      </div>

     <div className='bg-white py-10 mt-36 mx-5 sm:mx-20 rounded-2xl px-5 shadow-md'>
         <h1 className='text-3xl font-bold text-center'>Why Choose AquaShiled?</h1>
         <p className='mt-5'>
         AquaShiled, a pioneer in water purification, brings you advanced RO, UV, and UF
          technology to ensure 100% safe and healthy drinking water. With innovative features
           like Active Copper Technology, Mineral Guard, and Smart Purification, our purifiers 
           retain essential minerals while eliminating harmful contaminants.
         </p>
         <div>
          <ul className='list-none mt-3 '>
            <li>✅ Removes 99.9% of bacteria, viruses & heavy metals            </li>
            <li>✅ Smart Taste Adjuster (MTDS) for better taste            </li>
            <li>✅ Advanced RO+UV+UF purification for every water type</li>
            <li>✅ Trusted by millions & recommended by IMA</li>
          </ul>
         </div>
     </div>

     <div className='mt-28 mx-12'>
      <h1 className='text-4xl font-semibold text-center'>Our Water Purifiers</h1>
        
      <div className='mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-center justify-evenly gap-7'>
        <div className='flex flex-col items-center bg-[#023347] gap-3 py-3 px-3 rounded-2xl '>
          <div className=''><FaHandHoldingWater size={50} color='#8aa0a9'/></div>
          <h1 className='text-2xl font-semibold text-[#e0eded]'>RO Water Purifiers</h1>
          <p className=' text-center text-[#afced5]'>Reverse Osmosis (RO) purification removes dissolved salts,
             heavy metals, and harmful chemicals.</p>
        </div>

        <div className='flex flex-col items-center bg-[#023347] gap-3 py-3 px-3 rounded-2xl '>
          <div><LuVegan size={50} color='#8aa0a9'/></div>
          <h1 className='text-2xl font-semibold text-[#e0eded]'> UV Water Purifiers</h1>
          <p className=' text-center text-[#afced5]'>Ultraviolet (UV) technology kills bacteria and viruses without altering essential minerals and thsi.</p>
        </div>

        <div className='flex flex-col items-center bg-[#023347] gap-3 py-3 px-3 rounded-2xl text-white'>
          <div><RiCopperCoinFill size={50} color='#8aa0a9'/></div>
          <h1 className='text-2xl font-semibold text-[#e0eded]'>RO+UV+UF Purifiers</h1>
          <p className=' text-center text-[#afced5]'>A multi-stage purification system that combines RO, UV, and UF for complete water safety and widely used.</p>
        </div>
      </div>
     </div>
     
     <div className='mt-32'>
     <div class="max-w-4xl mx-5 sm:mx-10  lg:mx-auto p-6 bg-white rounded-lg shadow-md">
    <h2 class="text-4xl text-center font-bold  mb-10">Features That Make a Difference</h2>
    <ul class="space-y-4">
        <li class="flex items-start">
            <span class="text-3xl mr-3">🛡</span>
            <div>
                <strong class="text-lg">Multi-Stage Purification</strong>
                <p class="text-gray-700">– RO, UV, and UF technologies ensure pure drinking water.</p>
            </div>
        </li>
        <li class="flex items-start">
            <span class="text-3xl mr-3">⚡</span>
            <div>
                <strong class="text-lg">Active Copper & Zinc Technology</strong>
                <p class="text-gray-700">– Enhances immunity and improves water quality.</p>
            </div>
        </li>
        <li class="flex items-start">
            <span class="text-3xl mr-3">🌿</span>
            <div>
                <strong class="text-lg">Mineral Guard</strong>
                <p class="text-gray-700">– Retains calcium & magnesium for better health.</p>
            </div>
        </li>
        <li class="flex items-start">
            <span class="text-3xl mr-3">💡</span>
            <div>
                <strong class="text-lg">Smart LED Indicators</strong>
                <p class="text-gray-700">– Alerts for filter replacement & tank full status.</p>
            </div>
        </li>
        <li class="flex items-start">
            <span class="text-3xl mr-3">♻</span>
            <div>
                <strong class="text-lg">Energy-Saving Mode</strong>
                <p class="text-gray-700">– Auto shut-off for power efficiency.</p>
            </div>
        </li>
    </ul>
</div>
     </div>

     <div className="bg-[#023347] text-white p-6 rounded-lg shadow-lg px-16 mt-24 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold mb-4">Why Safe Water Matters?</h1>
      <div className="mb-10">
        🚨 Unsafe water can cause serious health issues like waterborne diseases, 
        digestive problems, and long-term health risks. AquaShiled’s advanced filtration
        ensures every sip is pure, safe, and healthy for you and your family.
      </div>
      <ul className="list-none space-y-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <li className="bg-[#0b3a4f] flex items-center p-3 rounded-lg shadow-md h-16">
          <RiNumber1 className="text-white mr-2" />
          <p className="text-start text-[#afced5] text-sm">
            98% of households reported improved health after using AquaShiled
          </p>
        </li>
        <li className="bg-[#0b3a4f] flex items-center p-3 rounded-lg shadow-md h-16">
          <RiNumber2 className="text-white mr-2" />
          <p className="text-start text-[#afced5] text-sm">
            India’s most trusted water purifier brand – Over 30 million customers
          </p>
        </li>
        <li className="bg-[#0b3a4f] flex items-center p-3 rounded-lg shadow-md h-16">
          <RiNumber3 className="text-white mr-2" />
          <p className="text-start text-[#afced5] text-sm">
            Advanced filtration technology for pure water.
          </p>
        </li>
        <li className="bg-[#0b3a4f] flex items-center p-3 rounded-lg shadow-md h-16">
          <RiNumber4 className="text-white mr-2" />
          <p className="text-start text-[#afced5] text-sm">
            Trusted by millions for safe drinking water.
          </p>
        </li>
      </ul>
    </div>

    <div className='mt-28 w-full mx-auto text-center'>
      <h1 className='text-3xl sm:text-4xl font-bold'>🎯 Benefits of AquaShield</h1>
      <div className='my-10 mx-5 sm:mx-0'>
        <ul className='list-none space-y-3 flex flex-col items-center'>
          <li>🔹 Safe & Healthy Water – Purifies water automatically for drinking & industrial use.</li>
          <li>🔹 Pure Water – Reduces the risk of waterborne diseases.</li>
          <li>🔹 Real-Time Monitoring – Tracks water quality & consumption levels.</li>
          <li>🔹 Energy-Efficient – Saves power with automatic shut-off & smart sensors.</li>
          <li>🔹 Cost-Effective – Reduces water wastage & maintenance costs.</li>
        </ul>
      </div>
    </div>
    </div>
  )
}

export default Home
