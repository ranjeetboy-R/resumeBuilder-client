import Link from 'next/link'
import React from 'react'

const Footer = () => {
    return (
        <footer className="flex flex-wrap justify-center items-center lg:justify-between mt-20 overflow-hidden gap-10 md:gap-20 py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-[13px] text-gray-500 bg-linear-to-b from-slate-700 via-slate-900 to-slate-900">
            <Link href='/' className='text-lg text-teal-500 font-medium'><span className='bg-blue-400 px-2 rounded text-white'>RESUME</span> <span className='text-teal-600'>BUILDER</span></Link>
            <div className="flex flex-wrap items-start gap-10 md:gap-15 xl:gap-35">
                <div>
                    <p className="text-slate-100 font-semibold">Product</p>
                    <ul className="mt-2 space-y-2">
                        <li><a href="/" className="hover:text-teal-600 transition">Home</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Support</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Pricing</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Affiliate</a></li>
                    </ul>
                </div>
                <div>
                    <p className="text-slate-100 font-semibold">Resources</p>
                    <ul className="mt-2 space-y-2">
                        <li><a href="/" className="hover:text-teal-600 transition">Company</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Blogs</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Community</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Careers<span className="text-xs text-white bg-teal-600 rounded-md ml-2 px-2 py-1">We’re hiring!</span></a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">About</a></li>
                    </ul>
                </div>
                <div>
                    <p className="text-slate-100 font-semibold">Legal</p>
                    <ul className="mt-2 space-y-2">
                        <li><a href="/" className="hover:text-teal-600 transition">Privacy</a></li>
                        <li><a href="/" className="hover:text-teal-600 transition">Terms</a></li>
                    </ul>
                </div>
            </div>
            <div className="flex flex-col max-md:items-center max-md:text-center gap-2 items-end">
                <p className="max-w-60">Making every customer feel valued—no matter the size of your audience.</p>
                <div className="flex items-center gap-4 mt-3">
                    <a href="https://www.linkedin.com/in/ranjeet-kumar-771926377/?locale=en" target="_blank" rel="noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin size-5 hover:text-teal-500" aria-hidden="true">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                            <rect width="4" height="12" x="2" y="9"></rect>
                            <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                    </a>
                    <a href="https://www.youtube.com/@RanCode" target="_blank" rel="noreferrer">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube size-6 hover:text-teal-500" aria-hidden="true">
                            <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17">
                            </path>
                            <path d="m10 15 5-3-5-3z"></path>
                        </svg>
                    </a>
                </div>
            </div>
            <p className="text-center w-full">
                Copyright 2025 © Resume Builder All Right Reserved.
            </p>
        </footer>
    )
}

export default Footer