import { Dot } from 'lucide-react'
import React from 'react'

const About = () => {
  return (
     <div className="max-w-5xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-6 text-center bg-gradient-to-r from-gray-700 to-indigo-600 text-transparent bg-clip-text">
        About Mr. Karthikeyan
      </h1>

      <p className="bg-gradient-to-r from-indigo-900 to-gray-600 text-transparent bg-clip-text  mb-6 mt-4 text-lg">
        Mr. Karthikeyan is a passionate Stock Market Educator with 15+ years of experience in trading and investing.
      </p>

      <h2 className="text-2xl font-semibold mb-4 text-center bg-gradient-to-r from-green-500 to-red-500 text-transparent bg-clip-text">Specializations:</h2>

      <ul className="space-y-3 text-gray-700 mb-8 text-center">
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔ Stock Market Fundamentals</li>
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔ Long-Term Investment Strategy</li>
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔  Risk Management Techniques</li>
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔  Portfolio Building</li>
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔  Passive Income Methods</li>
        <li className='bg-gray-200 p-3 rounded-2xl w-100 mx-auto'>✔  Money Mindset Development</li>
      </ul>

      <p className="text-gray-600 mb-6">
        He believes financial literacy is the key to freedom and focuses on simplifying complex market concepts into easy-to-understand Tamil lessons.
      </p>

      <div className='bg-gray-50 rounded-3xl w-full h-50 mx-left'>
        <h1 className='text-2xl text-center bg-gradient-to-r from-indigo-500 to-gray-400 text-transparent bg-clip-text font-bold'> Who Should Join?</h1>
        <li className='text-gray-600 w-100 mx-15 mt-3'>Students who want early financial knowledge</li>
        <li className='text-gray-600 w-100 mx-15 mt-3'>Working professionals who want extra income</li>
        <li className='text-gray-600 w-100 mx-15 mt-3'>Business owners looking to invest profits</li>
        <li className='text-gray-600 w-100 mx-15 mt-3'>Homemakers wanting financial independence</li>
        <li className='text-gray-600 w-100 mx-15 mt-3'>Beginners confused about stock market</li>
      </div>

      <div className="bg-gray-100 p-6 rounded-xl mt-6">
        <h3 className="font-semibold text-xl mb-2 bg-gradient-to-l from-gray-800 to-indigo-900 text-transparent bg-clip-text ">Mission:</h3>
        <p>To create financially confident individuals across <span className='text-indigo-600 text-2xl font-semibold'> Tamil Nadu </span> and beyond.</p>

        <h3 className="font-semibold text-xl mt-6 mb-2font-semibold text-xl mb-2 bg-gradient-to-l from-gray-800 to-indigo-900 text-transparent bg-clip-text">Vision:</h3>
        <p>To build a strong community of <span className='bg-gradient-to-l from-gray-500 to-indigo-400 text-transparent bg-clip-text text-2xl font-semibold '>disciplined and knowledgeable</span> investors.</p>
      </div>

    </div>
  )
}

export default About
