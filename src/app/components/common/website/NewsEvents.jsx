import React from "react";
import { FaFacebook, FaTwitter, FaWhatsapp, FaLinkedin } from "react-icons/fa";
import Videocard from "./Videocard";
import CrimeEvent from "./CrimeEvent";
import ReactIcon from "./ReactIcon";

export default function NewsEvents() {
  return (
    <>
      <div className="container mx-auto grid gap-[20px] items-start grid-cols-1 lg:grid-cols-[80%_auto]">
        <div>
          <NewsEventsHeader />

          <NewsEventsBody />
          <NewsEventsSearch />
          <NewsEventsTalkShow />
          <Videocard />
          <CrimeEvent />
        </div>
        <div className=" my-[5px] space-y-[30px] hidden lg:block">
          <div className="">
            <img src="https://www.aapkiawaz.in/images/upload_aapkiawaz/Shaadi_Vivah_India___Video_Ad_17_12_20190.jpg" />
          </div>
          <div className="">
            <img src="https://www.aapkiawaz.in/images/upload_aapkiawaz/Shaadi_Vivah_India___Video_Ad_17_12_20190.jpg" />
          </div>
          <div className="">
            <img src="https://www.aapkiawaz.in/images/upload_aapkiawaz/Shaadi_Vivah_India___Video_Ad_17_12_20190.jpg" />
          </div>
          <div className="">
            <img src="https://www.aapkiawaz.in/images/upload_aapkiawaz/Shaadi_Vivah_India___Video_Ad_17_12_20190.jpg" />
          </div>
        </div>
      </div>
    </>
  );
}

function NewsEventsHeader() {
  return (
    <div className="bg-red-700 p-[4px] font-bold h-[50px] rounded-[5px] my-[5px] flex items-center">
      <span
        className="font-sans text-[#d2e3f7] font-bold tracking-tight
      text-[16px] sm:text-[18px] md:text-[20px] lg:text-[23px]"
      >
        NEWS / EVENTS
      </span>
    </div>
  );
}
function NewsEventsBody() {
  return (
    <div
      className="w-[calc(100%-30px)] mx-auto bg-[#c13b3c] mt-[15px] rounded-[4px] flex items-center justify-between px-2 py-1"
      style={{ minHeight: "28px" }}
    >
      <span
        className="text-white font-bold font-sans tracking-tight
      text-[14px] sm:text-[16px] md:text-[20px] lg:text-[24px]"
      >
        NEWS / EVENTS
        <span className="align-super text-[8px] sm:text-[9px] md:text-[10px] ml-1">
          •
        </span>
      </span>

      <button
        className="text-white font-sans bg-[#c94b4b] px-2 py-[2px] rounded hover:underline transition-all duration-150
      text-[8px] sm:text-[9px] md:text-[10px]"
      >
        VIEW MORE
      </button>
    </div>
  );
}
function NewsEventsSearch() {
  return (
    <div className="w-[calc(100%-40px)] mx-auto flex flex-col sm:flex-row items-stretch sm:items-center mt-2 gap-2">
      <input
        type="text"
        className="flex-1 border border-solid border-[#ccc] rounded-[4px] px-2 
      text-[14px] sm:text-[15px] outline-none focus:border-blue-500 h-[33px]"
        style={{ minWidth: 0 }}
        placeholder="Search..."
      />
      <button
        className="bg-blue-700 hover:bg-blue-800 text-white 
      text-[14px] sm:text-[15px] rounded-[3px] px-4 sm:px-6 h-[33px] 
      font-sans transition-all duration-150"
        type="button"
      >
        Search
      </button>
    </div>
  );
}
function NewsEventsTalkShow() {
  return (
    <div className="shadow-[0_0_20px_4px_rgba(107,114,128,0.5)] mt-6">
      <div className="p-[12px]">
        {/* Title */}
        <h1
          className="font-bold 
      text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] leading-tight"
        >
          Talk Show With Laghu Udyog Bharati women entrepreneurs . . .
        </h1>

        {/* Video */}
        <div className="relative pt-[56.25%] mt-3">
          <iframe
            src="https://www.youtube.com/embed/RTbs3-mdKY4"
            title="Talk Show With Laghu Udyog Bharati women entrepreneurs . . ."
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full rounded-[8px] shadow-lg"
          ></iframe>
        </div>

        {/* Description + Button */}
        <div className="my-[20px] group relative">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
            <p className="text-[14px] sm:text-[15px] leading-[1.5] [text-indent:2rem]">
              The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz.
              Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati
              Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya
              Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique
              (Wholesaler & Retailer) Pinki Maheshwari –........
            </p>
            <button
              className="bg-blue-700 hover:bg-blue-800 text-white 
          text-[11px] sm:text-[12px] rounded px-3 py-1 font-sans 
          transition-all duration-150 min-w-[60px] self-start sm:self-center"
            >
              View More
            </button>
          </div>

          {/* Icons on hover */}
          <div className="absolute bottom-0 md:left-0 right-0 items-center hidden group-hover:flex gap-[10px]">
            <ReactIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
