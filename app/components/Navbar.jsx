"use client";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const toggleDropdown = (name) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
  };

  return (
    <div className="w-full lg:pt-[90px]">
      <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center  justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="https://adroit.education/images/adroit-education-logo.png"
            alt="Adroit Education"
            className="h-10 w-auto"
            width={60}
            height={60}
          />
        </Link>

        {/* Menu toggle (mobile) */}
        <button
          className="lg:hidden text-gray-700 text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Menu items */}
        <ul
          className={`${
            menuOpen ? "block" : "hidden"
          } lg:flex lg:items-center lg:space-x-10 absolute lg:static left-0 top-16 lg:top-auto w-full lg:w-auto bg-white lg:bg-transparent shadow lg:shadow-none px-6 lg:px-0 py-4 lg:py-0 z-50 font-[var(--font-montserrat)]`}
        >
          <li>
            <Link href="/" className="block py-2 text-gray-700 hover:text-[#ec632f]">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="block py-2 text-gray-700 hover:text-[#ec632f]">
              About
            </Link>
          </li>

          {/* Services Dropdown */}
          <li className="relative">
            <button
              onClick={() => toggleDropdown("services")}
              className="flex items-center py-2 text-gray-700 hover:text-[#ec632f]"
            >
              Services
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {dropdownOpen === "services" && (
              <ul className="absolute left-0 mt-2 w-48 bg-white border rounded-lg shadow-md">
                <li>
                  <Link
                    href="/services/junior-cohort"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    The Junior Cohort
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/senior-cohort"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    The Senior Cohort
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Success Dropdown */}
          <li className="relative">
            <button
              onClick={() => toggleDropdown("success")}
              className="flex items-center py-2 text-gray-700 hover:text-[#ec632f]"
            >
              Success
              <svg
                className="w-4 h-4 ml-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {dropdownOpen === "success" && (
              <ul className="absolute left-0 mt-2 w-48 bg-white border rounded-lg shadow-md">
                <li>
                  <Link
                    href="/success/by-college"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    By College
                  </Link>
                </li>
                <li>
                  <Link
                    href="/success/by-year"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    By Year
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li>
            <Link href="/resources" className="block py-2 text-gray-700 hover:text-[#ec632f]">
              Resources
            </Link>
          </li>
          <li>
            <Link
              href="/apply-now"
              className="block text-center mt-2 lg:mt-0 bg-[#ec632f] text-white px-5 py-2 rounded-md  transition"
            >
              Apply Now
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
