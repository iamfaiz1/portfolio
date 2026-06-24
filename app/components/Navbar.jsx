import React from 'react'
import Image from 'next/image'
import {assets} from '../assets/assets'

function Navbar() {
    return (
        <>
        <nav className='w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex justify-between z-50 items-center'>
            {/* logo */}
            <a href="">
                <Image src={assets.logo}
                    alt="logo"
                    className='w-28 cursor-pointer mr-14'
                />
            </a>

            <ul className='hidden md:flex items-center gap-6 lg:gap-10 px-12 py-3 rounded-full' 
            >
                <li><a className='font-Ovo' href="#Top"> Home</a></li>
                <li><a className='font-Ovo' href="#Top"> About me</a></li>
                <li><a className='font-Ovo' href="#Top"> Skills</a></li>
                <li><a className='font-Ovo' href="#Top"> Projects</a></li>
                <li><a className='font-Ovo' href="#Top"> Contact me</a></li>
            </ul>

            <div>
                <a href="contact"
                className='hidden md:flex items-center gap-3 px-10 border border-grey-500 py-3 rounded-full ml-4 font-Ovo'
                > Contact <Image src={assets.arrow_icon} alt="arrow" className='w-3'
                /></a>
            </div>
        </nav>
        </>
    );
}

export default Navbar