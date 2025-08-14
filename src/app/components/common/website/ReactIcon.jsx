import React from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function ReactIcon() {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-[2px]">
      <a
        href="https://www.facebook.com/sharer/sharer.php?u=https://www.youtube.com/embed/RTbs3-mdKY4"
        target="_blank"
        rel="noopener noreferrer"
        className="p-1 rounded-full bg-white hover:scale-110 transition"
      >
        <FaFacebook className="text-[#4267B2] w-5 h-5 md::w-7 md:h-7 " />
      </a>

      <a
        href="https://twitter.com/intent/tweet?url=https://www.youtube.com/embed/RTbs3-mdKY4"
        target="_blank"
        rel="noopener noreferrer"
        className="p-1 rounded-full bg-white hover:scale-110 transition"
      >
        <FaTwitter className="text-[#1DA1F2] w-5 h-5 md::w-7 md:h-7 " />
      </a>

      <a
        href="https://wa.me/?text=https://www.youtube.com/embed/RTbs3-mdKY4"
        target="_blank"
        rel="noopener noreferrer"
        className="p-1 rounded-full bg-white hover:scale-110 transition"
      >
        <FaWhatsapp className="text-[#25D366] w-5 h-5 md::w-7 md:h-7 " />
      </a>

      <a
        href="https://www.linkedin.com/sharing/share-offsite/?url=https://www.youtube.com/embed/RTbs3-mdKY4"
        target="_blank"
        rel="noopener noreferrer"
        className="p-1 rounded-full bg-white hover:scale-110 transition"
      >
        <FaLinkedin className="text-[#0A66C2] w-5 h-5 md::w-7 md:h-7 " />
      </a>
    </div>
  );
}
