"use client";
import React, { useState } from "react";
import { FaFacebook, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import ResponsivePagination from "react-responsive-pagination";
import "react-responsive-pagination/themes/classic-light-dark.css";
import ReactIcon from "./ReactIcon";
export default function Videocard() {
  const [currentPage, setCurrentPage] = useState(8);
  const totalPages = 5;
  const videos = [
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
    {
      title:
        "इंग्लिश मीडियम स्कूल, विद्यालयों की मरम्मत, शिक्षक भर्ती व तबादले पर क्या बोले शिक्षा मंत्री मदन दिलावर",
      videourl: "https://www.youtube.com/embed/qPvm4un9Rmo",
      description:
        "The Women Wing of Laghu Udyog Bharati talk Show with Aap Ki Awaz. Sunita Sharma – Provincial General Secretary – Laghu Udyog Bharati Priyanka Agarwal - Digital Marketing Vaishali Vashishtha (Aaranya Handicrafts) Rama Agarwal – Nandan Creation – A Bag Boutique (Wholesaler & Retailer) Pinki Maheshwari –........",
    },
  ];
  return (
    <>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 p-4">
        {videos.map((video, index) => (
          <VideoDetails key={index} video={video} />
        ))}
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

function VideoDetails({ video }) {
  return (
    <div className="bg-white rounded-lg shadow-[0_4px_16px_rgba(0,0,0,0.15)] overflow-hidden group hover:shadow-[0_8px_32px_rgba(0,0,0,0.20)] transition p-3">
      {/* Title */}
      <h3 className="font-semibold text-base sm:text-lg mb-2 group-hover:text-blue-500 transition">
        {video.title}
      </h3>

      {/* Responsive Video */}
      <div className="relative w-full pt-[56.25%]">
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded"
          src={video.videourl}
          title={video.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>

      {/* Description & Button */}
      <div className="p-3 relative mt-4">
        <div className="flex flex-col justify-between items-start gap-2">
          <p className="text-sm sm:text-base text-black leading-5 line-clamp-3">
            {video.description}
          </p>
          <div className="w-full flex justify-end">
            <button className="text-blue-600 hover:underline text-xs sm:text-sm">
              View More
            </button>
          </div>
        </div>

        {/* Icons on Hover */}
        <div className="absolute bottom-0 left-0 items-center hidden group-hover:flex gap-2">
          <ReactIcon />
        </div>
      </div>
    </div>
  );
}
