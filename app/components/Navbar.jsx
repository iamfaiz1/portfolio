import React from 'react'
import Image from 'next/image'
import assets from '../assets'

function Navbar() {
    return (
        <>
        <nav>
            {/* logo */}
            <a href="">
                <Image src={assets.logo}
                    alt="logo"
                    className='w-28 cursor-pointer mr-14'
                />
            </a>

            <ul>
                <li><a href="#Top"> Home</a></li>
                <li><a href="#Top"> About me</a></li>
                <li><a href="#Top"> Skills</a></li>
                <li><a href="#Top"> Projects</a></li>
                <li><a href="#Top"> Contact me</a></li>
            </ul>

            <div>
                <a href="contact"> Contact <Image src={assets.arrow_icon}
                className=''
                /></a>
            </div>
        </nav>
        </>
    );
}

export default Navbar