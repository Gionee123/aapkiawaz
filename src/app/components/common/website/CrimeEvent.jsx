"use client";
import React, { useState } from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import ReactIcon from "./ReactIcon";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";

export default function CrimeEvent() {
  const [currentPage, setCurrentPage] = useState(8);
  const totalPages = 5;
  return (
    <>
      <div className="container mx-auto ">
        <CrimeEventBody />
        <CrimeEventSearch />
        <CrimeMainBanner />
        <CrimeCard />
      </div>
      <div className="flex justify-center mt-4">
        <ResponsivePagination
          current={currentPage}
          total={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}

function CrimeEventBody() {
  return (
    <div
      className="w-[calc(100%-30px)] mx-auto bg-[#c13b3c] mt-[15px] rounded-[4px] flex items-center justify-between px-2 py-1"
      style={{ minHeight: "28px" }}
    >
      <span className="text-white font-bold text-lg sm:text-[24px] font-sans tracking-tight">
        Crime -
        <span className="align-super text-[8px] sm:text-[10px] ml-1">•</span>
      </span>
      <button className="text-white text-[8px] sm:text-[10px] font-sans bg-[#c94b4b] px-1.5 sm:px-2 py-[1px] sm:py-[2px] rounded hover:underline transition-all duration-150">
        VIEW MORE
      </button>
    </div>
  );
}
function CrimeEventSearch() {
  return (
    <div className="w-[calc(100%-40px)] mx-auto flex items-center mt-2">
      <input
        type="text"
        className="flex-1 border border-solid border-[#ccc] rounded-[4px] px-2 text-sm sm:text-[15px] outline-none focus:border-blue-500 h-[30px] sm:h-[33px]"
        style={{ minWidth: 0 }}
        placeholder=""
      />
      <button
        className="ml-2 bg-blue-700 hover:bg-blue-800 text-white text-sm sm:text-[15px] rounded-[3px] px-3 sm:px-6 h-[30px] sm:h-[33px] font-sans transition-all duration-150"
        type="button"
      >
        Search
      </button>
    </div>
  );
}

function CrimeMainBanner() {
  return (
    <div className="bg-white rounded-lg shadow-[0_4px_16px_0_rgba(0,0,0,0.10)] overflow-hidden my-4 border border-gray-200 relative group">
      <div className="flex flex-col items-center">
        <img
          src="https://www.aapkiawaz.in/thumbnail/phpThumb.php?file=images/upload_aapkiawaz/news/2025_August/Daily_Web_News_Upload_05-8-2025-5.jpg&w=420"
          alt="Hanumangarh Police Success"
          className="w-full h-auto object-cover"
        />
        <div className="flex-1 p-3 sm:p-4">
          <h2 className="font-bold text-[16px] sm:text-[18px] text-black mb-2 leading-tight">
            हनुमानगढ़ पुलिस की बड़ी सफलता: 1.5 करोड़ रुपये की नकली डुप्ली जब्त,
            तस्कर गिरफ्तार
          </h2>
          <p className="text-[14px] sm:text-[15px] text-gray-800 mb-2">
            जयपुर 04 जुलाई | हनुमानगढ़ पुलिस ने नकली डुप्ली के खिलाफ एक बड़ी
            सफलता हासिल की है। पुलिस ने लगभग 1.5 करोड़ रुपये की नकली डुप्ली को
            जब्त किया है और तस्कर को गिरफ्तार किया है।
          </p>
          <button className="text-blue-700 hover:underline text-[13px] sm:text-[14px] font-semibold">
            View More...
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 right-0 items-center hidden group-hover:flex gap-[8px] sm:gap-[10px]">
        <ReactIcon />
      </div>
    </div>
  );
}

function CrimeCard() {
  const crimes = [
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title:
        "झालावाड़ पुलिस की कार्रवाई: ₹15 लाख के वाहन बरामद, 'मास्टर चाबी गैंग' का खात्मा",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/phpThumb.php?file=images/upload_aapkiawaz/news/2025_August/Daily_Web_News_Upload_05-8-2025-7.jpg&w=420",
      title: "दूसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
    {
      img: "https://www.aapkiawaz.in/thumbnail/thumbnail.php?file=images/upload_aapkiawaz/Aap_Ki_Awaz_Logo_2.jpg&w=420&h=420&el=0&gd=1.6&wm=0&additional=1&",
      title: "तीसरी खबर का शीर्षक",
      description:
        "जयपुर 04 जुलाई | झालावाड़ पुलिस ने एक बड़ी कार्रवाई हासिल की है। पुलिस ने लगभग 15 लाख रुपये के वाहन बरामद किया है और 'मास्टर चाबी गैंग' का खात्मा किया है।",
    },
  ];
  return (
    <div className="bg-white rounded-lg shadow-[0_4px_16px_0_rgba(0,0,0,0.10)] overflow-hidden my-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 border border-gray-200 p-2">
      {crimes.map((crime, index) => (
        <div
          key={index}
          className="flex flex-col border border-gray-200 p-2 rounded-lg relative group"
        >
          <img
            src={crime.img}
            alt={crime.title}
            className="w-full h-40 object-cover rounded-md"
          />

          <h2 className="text-[16px] sm:text-[18px] font-bold mt-2">
            {crime.title}
          </h2>
          <p className="text-[14px] sm:text-[15px] text-gray-800 mb-2">
            {crime.description}
          </p>

          {/* Button ko right align */}
          <div className="flex justify-end mt-auto">
            <button className="text-blue-700 hover:underline text-[13px] sm:text-[14px] font-semibold">
              View More...
            </button>
          </div>

          {/* Hover icons */}
          <div className="absolute bottom-2 left-2 items-center hidden group-hover:flex gap-[8px] sm:gap-[10px]">
            <ReactIcon />
          </div>
        </div>
      ))}
    </div>
  );
}
