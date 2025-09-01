"use client";
import Link from "next/link";
import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <header className="w-full h-[102px] flex items-center justify-between px-10 bg-white fixed top-0 z-50">
      {/* Logo */}
      <div className="flex items-center">
        <Link href="/">
          <Image
            src="/Group 11.png"
            alt="logo"
            width={120}
            height={40}
            className="object-contain"
          />
        </Link>
      </div>

      {/* Navigation Links */}
      <nav>
        <ul className="flex space-x-8 uppercase text-[#333333] text-[12px] font-roboto tracking-widest">
          <li>
            <Link href="/" className="hover:text-[#555555] transition-colors">
              Main
            </Link>
          </li>
          <li>
            <Link
              href="/gallery"
              className="hover:text-[#555555] transition-colors"
            >
              Gallery
            </Link>
          </li>
          <li>
            <Link
              href="/projects"
              className="hover:text-[#555555] transition-colors"
            >
              Projects
            </Link>
          </li>
          <li>
            <Link
              href="/certifications"
              className="hover:text-[#555555] transition-colors"
            >
              Certifications
            </Link>
          </li>
          <li>
            <Link
              href="/contacts"
              className="hover:text-[#555555] transition-colors"
            >
              Contacts
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
