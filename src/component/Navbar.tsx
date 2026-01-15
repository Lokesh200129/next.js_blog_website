"use client"
import Link from "next/link"
import Image from "next/image"
import logo from '../../public/logo.png'
import { usePathname } from "next/navigation"
import { useState } from "react"

const categoryPath = [
    { name: 'Home', to: '/' },
    { name: 'Technology', to: '/technology' },
    { name: 'Textile', to: '/textile' },
    { name: 'Education', to: '/education' },
    { name: 'Automobile', to: '/automobile' },
]

const Navbar = () => {
    const pathName = usePathname()
    const [isOpen, setIsOpen] = useState(false)

    const toggleMenu = () => setIsOpen(!isOpen)

    return (
        <nav className="w-full bg-white sticky top-0 z-100 shadow-lg ">
            <div className="flex container mx-auto justify-between items-center h-20 px-6 md:px-14 ">
                <Link href='/'>
                    <div className="relative h-10 w-32 md:w-44">
                        <Image
                            src={logo}
                            alt="logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex gap-8">
                    {categoryPath.map((item, idx) => {
                        const isActive = pathName === item.to
                        return (
                            <Link
                                key={idx}
                                href={item.to}
                                className={`hover:border-b-2 font-semibold text-lg transition-all ${isActive ? " text-blue-500" : "text-red-400"}`}
                            >
                                {item.name}
                            </Link>
                        )
                    })}
                </div>


                <div className="hidden lg:flex gap-6 font-medium">
                    <Link href="/about" className="hover:text-blue-500">About</Link>
                    <Link href="/contact" className="hover:text-blue-500">Contact</Link>
                </div>

                {/* Hamburger Icon (Mobile Only) */}
                <button
                    onClick={toggleMenu}
                    className="lg:hidden flex flex-col justify-center items-center gap-1.5 z-110"
                >
                    <span className={`h-1 w-7 bg-black transition-all ${isOpen ? "rotate-45 translate-y-2.5" : ""}`}></span>
                    <span className={`h-1 w-7 bg-black transition-all ${isOpen ? "opacity-0" : ""}`}></span>
                    <span className={`h-1 w-7 bg-black transition-all ${isOpen ? "-rotate-45 -translate-y-2.5" : ""}`}></span>
                </button>

                {/* Mobile Drawer Overlay */}
                <div
                    className={`fixed top-0 right-0 h-full w-[70%] sm:w-[50%] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-105 p-8 lg:hidden ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                >
                    <div className="flex flex-col gap-6 mt-16">
                        {categoryPath.map((item, idx) => {
                            const isActive = pathName === item.to
                            return (
                                <Link
                                    key={idx}
                                    href={item.to}
                                    onClick={() => setIsOpen(false)} // Close menu on click
                                    className={`text-xl font-bold ${isActive ? "text-blue-500" : "text-red-400"}`}
                                >
                                    {item.name}
                                </Link>
                            )
                        })}
                        <hr className="my-4" />
                        <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg">About Us</Link>
                        <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg">Contact</Link>
                    </div>
                </div>

                {/* Dark Backdrop for Mobile Menu */}
                {isOpen && (
                    <div
                        className="fixed inset-0 bg-black/50 lg:hidden z-101"
                        onClick={toggleMenu}
                    ></div>
                )}
            </div>
        </nav>
    )
}

export default Navbar