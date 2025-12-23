import { useEffect, useState } from 'react';
import { CiSearch } from 'react-icons/ci';
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { MdOutlineClose } from "react-icons/md";
import { Link } from 'react-router-dom';
import { menuLinks } from "../assets/assets.js";


const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0); // shadow only after scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setOpenMenu(!openMenu)
  }

  return (
    <div className={`sticky top-0 left-0 w-full transition-shadow duration-300 z-30 ${scrolled ? "shadow-md bg-white" : "bg-transparent"}`}>
      <nav className={`flex justify-between container`}>
        <div className='flex items-center gap-4 justify-center'>
          <div>
            <h2 className='text-midnight'>
              tingGo
            </h2>
          </div>
        </div>
        <div className='hidden md:flex'>
          <ul className='flex items-center gap-4 text-gray-600'>
            {menuLinks.map((item, index) => {
              return <Link to={item.path} className='cursor-pointer' key={index}>{item.name}</Link>
            })}
          </ul>
        </div>
        <div className='flex items-center justify-between gap-6'>
          <div className='hidden py-3 px-6 rounded-full border border-gray-300 text-gray-600 md:flex items-center'>
            <input type="text" placeholder='Search cars' className='outline-none text-sm ' />
            <CiSearch />
          </div>
          <div className='flex items-center justify-between gap-2'>
            <button className='hidden btn-primary sm:block border border-gray-300 text-gray-600'>
              List Cars
            </button>
            <button className='hidden btn-primary sm:block bg-brandblue text-white'>
              Sign up
            </button>
          </div>

          <button
            className='md:hidden bg-gray-50 p-2 rounded-full text-gray-600 hover:gray-100'
            onClick={toggleMenu}
          >
            {openMenu ? <MdOutlineClose size={24} /> : <HiOutlineMenuAlt4 size={24} />}
          </button>
        </div>
      </nav>
      {openMenu &&
        <div className='flex p-4 bg-gray-50 md:hidden justify-center'>
          <ul className='flex flex-col gap-3 w-full text-center text-gray-600'>
            {menuLinks.map((item, index) => {
              return <li
                key={index}
                className='p-3 hover:bg-gray-100 rounded-md w-full'
              >
                {item.name}
              </li>
            })}
          </ul>
        </div>
      }
    </div>
  )
}

export default Navbar