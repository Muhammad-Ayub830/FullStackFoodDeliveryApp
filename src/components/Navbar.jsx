'use client'
import Image from 'next/image'
import React, { useState } from 'react'
import { assets } from '../../public/assets/assets'

const Navbar = () => {
    const [menu, setMenu] = useState("menu")
    return (
        <div className='navbar py-20 flex justify-between items-center'>
            <Image src={`/assets/logo.png`} className='logo' width={150} height={60} alt='logo' />
            <ul className='navbar-menu flex gap-5 list-none text-[#49557e]'>
                <li onClick={() => setMenu("home")} className={`${menu == "home" ? "active" : ""}`}>home</li>
                <li onClick={() => setMenu("menu")} className={`${menu == "menu" ? "active" : ""}`} >menu</li>
                <li onClick={() => setMenu("contact-us")} className={`${menu == "contact-us" ? "active" : ""}`}>contact us</li>
                <li onClick={() => setMenu("mobile-app")} className={`${menu == "mobile-app" ? "active" : ""}`}>mobile-app</li>
            </ul>
            <div className="navbar-right flex items-center gap-10">
                <Image src={assets.search_icon} width={30} height={30} alt='search' className='cursor-pointer' />
                <div className="navbar-search-icon relative">
                    <Image src={`/assets/basket_icon.png`} width={30} height={30} alt='icon' className='cursor-pointer' />
                    <div className="dot absolute min-w-[10px] min-h-[10px] bg-[tomato] rounded-[5px] top-[-8px] right-[-8px] "></div>
                </div>
                <button className='hover:bg-[#fff4f2] transition duration-500 bg-transparent text-[16px] text-[#49557e] border border-[#49557e] p-3 px-12 rounded-full cursor-pointer '>Sign in</button>
            </div>
        </div>
    )
}

export default Navbar
