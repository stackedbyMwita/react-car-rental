import React from 'react'
import { CiFacebook } from 'react-icons/ci'
import { SlSocialFacebook } from "react-icons/sl";
import { LuInstagram } from "react-icons/lu";
import { SlSocialTwitter } from "react-icons/sl";
import { HiOutlineMail } from "react-icons/hi";
import { FaArrowRight } from "react-icons/fa";

const socialLinks = [
  { icon: < SlSocialFacebook />, href: "#" },
  { icon: <LuInstagram />, href: "#" },
  { icon: <SlSocialTwitter />, href: "#" },
  { icon: <HiOutlineMail />, href: "#" },
]

const icon = <FaArrowRight size={10} />

const Footer = () => {
  return (
    <footer className='text-midnight'>
      <div className="container border-t border-slate-200 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className=" space-y-2">
          <h4 className=''>tingGo</h4>
          <small className='text-slate-500'>Premium car rental service with a wide selection of
            luxury and everyday vehicles for all your driving
            needs.
          </small>
          <div className='flex gap-4 text-2xl pt-4'>
            {socialLinks.map((link, index) => {
              return <div className='cursor-pointer bg-gray-100 p-2 rounded-full text-gray-500  hover:text-brandblue hover:bg-blue-100' key={index} href={link.href}>{link.icon}</div>
            })}
          </div>
        </div>
        <div className="space-y-2">
          <h4>Quick Links</h4>
          <ul className='text-slate-500'>
            <li className='flex items-center gap-2'>{icon}Home</li>
            <li className='flex items-center gap-2'>{icon}Browse Cars</li>
            <li className='flex items-center gap-2'>{icon}List Your Car</li>
            <li className='flex items-center gap-2'>{icon}About Us</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4>Resources</h4>
          <ul className='text-slate-500'>
            <li className='flex items-center gap-2'>{icon}Help Center</li>
            <li className='flex items-center gap-2'>{icon}Terms if Service</li>
            <li className='flex items-center gap-2'>{icon}Privacy Policy</li>
            <li className='flex items-center gap-2'>{icon}Insurance</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h4>Contact</h4>
          <ul className='text-slate-500'>
            <li className='flex items-center gap-2'>{icon}1234 Luxury Drive</li>
            <li className='flex items-center gap-2'>{icon}Nairobi, Kenya</li>
            <li className='flex items-center gap-2'>{icon}+254 718 521 808</li>
            <li className='flex items-center gap-2'>{icon}suppport@tinggo.com</li>
          </ul>
        </div>
      </div>
      <div className="container flex items-center justify-center border-t border-slate-200">
        <span>tinggo {` ©${new Date().getFullYear()}`} All Rights Reserved</span>
      </div>
    </footer>
  )
}

export default Footer