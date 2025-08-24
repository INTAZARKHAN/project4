import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">MyWebsite</h1>
        <div className="flex gap-4">
    <Link href="/">Home</Link>
    <Link href="/about">About</Link>
    <Link href="/contact">Contact</Link>
    </div>
    </div>
  )
}

export default Navbar
