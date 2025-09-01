import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import { LuPhone } from "react-icons/lu";
import { ImLinkedin2 } from "react-icons/im";
import { LiaPinterestP } from "react-icons/lia";

const Footer = () => {
  return (
    <footer className="bg-[#2C2C2C] py-8 px-10 text-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo */}
        <div>
          <Image src="/logo.png" alt="logo" width={150} height={50} />
        </div>

        {/* Information Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Information</h3>
          <ul className="space-y-2 text-lg">
            <li>Main</li>
            <li>Gallery</li>
            <li>Projects</li>
            <li>Certifications</li>
            <li>Contacts</li>
          </ul>
        </div>

        {/* Contacts Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contacts</h3>
          <ul className="space-y-4 text-lg">
            <li className="flex items-start gap-2">
              <IoLocationOutline className="mt-1" />
              <span>
                1234 Sample Street <br />
                Austin, Texas 78704
              </span>
            </li>
            <li className="flex items-center gap-2">
              <LuPhone />
              <span>512.333.2222</span>
            </li>
            <li>
              <a
                href="mailto:sampleemail@gmail.com"
                className="text-white underline flex items-center gap-2"
              >
                <AiOutlineMail /> sampleemail@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-xl font-bold mb-4">Social Links</h3>
          <div className="flex space-x-4">
            <Link href="#">
              <FaFacebookF className="text-white w-7 h-7" />
            </Link>
            <Link href="#">
              <FaTwitter className="text-white w-7 h-7" />
            </Link>
            <Link href="#">
              <ImLinkedin2 className="text-[#2C2C2C] w-6 h-6 rounded bg-white" />
            </Link>
            <Link href="#">
              <LiaPinterestP className="text-white w-8 h-8" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center mt-8 text-sm">© 2021 All Rights Reserved</div>
    </footer>
  );
};

export default Footer;
