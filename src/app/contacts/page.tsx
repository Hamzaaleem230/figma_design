// src/app/contacts/page.tsx
import React from "react";
import Image from "next/image";

export const metadata = {
  title: "Contacts",
};

const page = () => {
  return (
    <div className="w-[1000px] h-[1100px] relative">
      {/* Main Contact Image */}
      <Image
        className="absolute w-[800px] h-[400px] left-[600px] top-[286px]"
        src="/image 12.png"
        alt="pic"
        width={800}
        height={400}
      />

      {/* Title */}
      <h1 className="absolute w-[312px] h-[64px] left-[135px] top-[200px] font-Roboto font-light text-[64px] leading-[64px] text-[#BDBDBD]">
        Contact Us
      </h1>

      {/* Input Fields */}
      <input
        className="absolute w-[391px] h-[46px] left-[135px] top-[300px] bg-[#F3F3F3] pl-[20px]"
        type="text"
        placeholder="Name"
      />
      <input
        className="absolute w-[391px] h-[45px] left-[135px] top-[360px] bg-[#F3F3F3] pl-[20px]"
        type="text"
        placeholder="Phone Number*"
      />
      <input
        className="absolute w-[391px] h-[46px] left-[135px] top-[420px] bg-[#F3F3F3] pl-[20px]"
        type="text"
        placeholder="E-mail*"
      />
      <input
        className="absolute w-[391px] h-[45px] left-[135px] top-[480px] bg-[#F3F3F3] pl-[20px]"
        type="text"
        placeholder="Interested In"
      />
      <textarea
        className="absolute w-[391px] h-[147px] left-[135px] top-[540px] bg-[#F3F3F3] pl-[20px] py-3"
        placeholder="Message*"
      />

      {/* Submit Button */}
      <button className="absolute w-[222px] h-[71px] left-[135px] top-[705px] bg-[#333333]"></button>

      {/* Email Button */}
      <a href="#!">
        <Image
          className="absolute w-[126px] h-[24px] left-[182px] top-[728px]"
          src="/Group email.png"
          alt="button"
          width={126}
          height={24}
        />
      </a>
    </div>
  );
};

export default page;
