// src/app/page.tsx
import React from 'react'

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-red-700 font-semibold mb-4 text-5xl">Welcome to My Website</h1>
      <img 
        src="/hero.jpg" 
        alt="Hero" 
        className="mx-auto rounded shadow-lg w-full max-w-md"
      />
      <p className="mt-4 text-pink-700">This is a simple Next.js 15 website using TypeScript and Tailwind CSS.</p>
    </div>
  )
}

export default Home
