import React, { useEffect, useState } from "react";
import { RiCloseLine, RiMenu2Line } from "@remixicon/react";
import "./Navbar.css";

const Navbar = () => {
  const [menu, openMenu] = useState(false);
  const [showMenu, setShowmenu] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    openMenu((prev) => !prev);
    setShowmenu((prev) => !prev);
  };

  return (
    <nav
      className={`site-navbar ${isScrolled ? "is-scrolled py-4 md:py-4" : "pt-6 pb-2"} flex flex-wrap justify-between md:items-center text-white px-10 md:px-20`}
    >
      <span className="text-xl font-bold tracking-wide">Portfolio</span>

      <ul
        className={`${
          menu ? "block" : "hidden"
        } w-full md:w-auto mx-0 md:mx-0 py-2 mt-4 font-semibold md:mt-0 bg-black px-4 rounded-xl bg-opacity-60 md:border-none text-center md:bg-transparent md:static md:flex gap-6`}
      >
        <a href="#About">
          <li className="nav-link-item text-md p-1 md:p-0">About</li>
        </a>
        <a href="#Experience">
          <li className="nav-link-item text-md p-1 md:p-0">Experience</li>
        </a>
        <a href="#Projects">
          <li className="nav-link-item text-md p-1 md:p-0">Projects</li>
        </a>
        <a href="#ImageGallery">
          <li className="nav-link-item text-md p-1 md:p-0">ImageGallery</li>
        </a>
        <a href="#Footer">
          <li className="nav-link-item text-md p-1 md:p-0">Contact</li>
        </a>
      </ul>

      {showMenu ? (
        <RiMenu2Line
          size={30}
          className="md:hidden absolute right-10 top-6 transition-all duration-300 cursor-pointer"
          onClick={toggleMenu}
        />
      ) : (
        <RiCloseLine
          size={30}
          className="md:hidden absolute right-10 top-6 transition-all duration-300 cursor-pointer"
          onClick={toggleMenu}
        />
      )}
    </nav>
  );
};

export default Navbar;