"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import logo from '../../public/logo.png';
import { Facebook, Twitter, Instagram } from 'lucide-react';
import { toast } from 'react-toastify';

const Footer = () => {
    const [email, setEmail] = useState('')

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast.success(`${email}, Subscribed Successfully 👍`)
        setEmail('')
    }

    return (
       <div className="bg-black text-white  mt-12">
         <footer className="container mx-auto">
            {/* Main Container: Adjusted padding for mobile */}
            <div className="px-6 md:px-14 grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* Brand & Newsletter Section */}
                <div className="flex flex-col gap-6 py-8 md:py-12" >
                    <div className="relative h-10 w-40">
                        <Image
                            src={logo}
                            alt="logo"
                            fill
                            className="object-contain"
                        />
                    </div>

                    <div className="flex gap-4">
                        <Link href="https://www.facebook.com/" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-600 transition-all hover:-translate-y-1">
                            <Facebook className="w-5 h-5" />
                        </Link>
                        <Link href="https://www.twitter.com/" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-400 transition-all hover:-translate-y-1">
                            <Twitter className="w-5 h-5" />
                        </Link>
                        <Link href="https://www.instagram.com/" className="bg-gray-800 p-2.5 rounded-full hover:bg-pink-600 transition-all hover:-translate-y-1">
                            <Instagram className="w-5 h-5" />
                        </Link>
                    </div>

                    <form className="flex flex-col gap-3 w-full max-w-md" onSubmit={handleSubmit} >
                        <label htmlFor="email-subscribe" className="text-sm text-gray-400">Subscribe to our newsletter</label>
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                id="email-subscribe"
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 p-2.5 rounded bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-blue-500 text-sm"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-6 rounded text-sm font-bold transition-colors whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                    </form>
                </div>

                {/* Links Grid: 2 columns on small mobile, 3 on larger screens */}
                <div className='grid grid-cols-2 sm:grid-cols-3 gap-8 py-8 md:py-12'>
                    {/* Navigation */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-blue-500 mb-2">Quick Links</h4>
                        <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Home</Link>
                        <Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">About</Link>
                        <Link href="/contact" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Contact</Link>
                        <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Blog</Link>
                    </div>

                    {/* Categories */}
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-blue-500 mb-2">Categories</h4>
                        <Link href="/technology" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Technology</Link>
                        <Link href="/textile" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Textile</Link>
                        <Link href="/education" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Education</Link>
                        <Link href="/automobile" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Automobile</Link>
                    </div>

                    {/* Legal */}
                    <div className="flex flex-col gap-3 col-span-2 sm:col-span-1">
                        <h4 className="font-bold text-blue-500 mb-2">Legal</h4>
                        <Link href="/disclaimer" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Disclaimer</Link>
                        <Link href="/cookies-policy" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Cookies Policy</Link>
                        <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Privacy Policy</Link>
                        <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">Terms of Service</Link>
                    </div>
                </div>
            </div>

            {/* Bottom Copyright */}
            <div className="border-t border-gray-900 p-6 text-center text-gray-500 text-xs md:text-sm">
                <p>&copy; {new Date().getFullYear()} US News Insider. All rights reserved.</p>
            </div>
        </footer>
       </div>
    );
};

export default Footer;