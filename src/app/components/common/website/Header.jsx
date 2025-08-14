"use client";

import Link from "next/link";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Icons for the bottom header
const Menu = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 6h16M4 12h16M4 18h16"
    />
  </svg>
);

const X = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

const Slider = dynamic(() => import("react-slick"), { ssr: false });

export default function Header() {
  let [megaMenuStatus, setMegaMenuStatus] = useState(-1); //mega menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMegaMenuStatus(-1);
  };

  return (
    <>
      {/* top header */}
      <div className="w-full bg-[#cccccc] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
        {/* Mobile Menu Button */}
        <div className="md:hidden flex justify-between items-center px-4 py-3">
          <button
            onClick={toggleMobileMenu}
            className="text-blue-700 hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-2 rounded-md touch-manipulation"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center space-y-1">
              <span
                className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></span>
              <span
                className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              ></span>
              <span
                className={`block w-5 h-0.5 bg-current transform transition-all duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></span>
            </div>
          </button>
          <span className="text-blue-700 font-semibold text-lg">
            AAP KI AWAZ
          </span>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed inset-0 z-[1000] md:hidden transition-opacity duration-300 ${
            mobileMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className="fixed inset-0 bg-opacity-50 transition-opacity duration-300"
            onClick={closeMobileMenu}
          ></div>
          <div
            className={`fixed left-0 top-0 h-full w-[85vw] max-w-[320px] bg-white shadow-lg transform transition-transform duration-300 ease-out ${
              mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
              <button
                onClick={closeMobileMenu}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="p-4 space-y-2">
              <Link
                href="#"
                className="block py-2 text-blue-700 hover:text-blue-900 border-b border-gray-100"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <div className="py-2 border-b border-gray-100">
                <button
                  className="flex justify-between items-center w-full text-left text-blue-700 hover:text-blue-900"
                  onClick={() =>
                    setMegaMenuStatus(megaMenuStatus === 1 ? -1 : 1)
                  }
                >
                  Latest of Pakistan
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      megaMenuStatus === 1 ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {megaMenuStatus === 1 && (
                  <div className="mt-2 ml-4 space-y-1">
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Member of Parliament - MP
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      MLA of Rajasthan
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Mayor - Chairman - President
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Rajasthan - Zila Pramukh
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Panchayat Samiti - Pradhan
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Sarpanch - Rajasthan
                    </Link>
                  </div>
                )}
              </div>
              <div className="py-2 border-b border-gray-100">
                <button
                  className="flex justify-between items-center w-full text-left text-blue-700 hover:text-blue-900"
                  onClick={() =>
                    setMegaMenuStatus(megaMenuStatus === 2 ? -1 : 2)
                  }
                >
                  Entertainment
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      megaMenuStatus === 2 ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {megaMenuStatus === 2 && (
                  <div className="mt-2 ml-4 space-y-1">
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bollywood Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Entertainment / Bollywood News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bollywood registration
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Login via userid
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bollywood User Mobile Login
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bollywood Directory Data Package
                    </Link>
                  </div>
                )}
              </div>
              <div className="py-2 border-b border-gray-100">
                <button
                  className="flex justify-between items-center w-full text-left text-blue-700 hover:text-blue-900"
                  onClick={() =>
                    setMegaMenuStatus(megaMenuStatus === 3 ? -1 : 3)
                  }
                >
                  Get News
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      megaMenuStatus === 3 ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {megaMenuStatus === 3 && (
                  <div className="mt-2 ml-4 space-y-1 max-h-40 overflow-y-auto">
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Jaipur News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Kota News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Ajmer News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Jodhpur News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Udaipur News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Alwar News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Baran News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bhilwara News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Beawar News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bharatpur News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Banswara News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Barmer News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bikaner News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Bundi News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Chittorgarh News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Churu News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Dausa News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Dholpur News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Jaisalmer News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Tonk News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Jalour
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Jhalawar News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Karauli
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Nagour
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Pali News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Pratapgarh News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Rajsamand News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Sawai Madhopur
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      New Delhi News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Crime
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      JDA News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Business News
                    </Link>
                  </div>
                )}
              </div>
              <div className="py-2 border-b border-gray-100">
                <button
                  className="flex justify-between items-center w-full text-left text-blue-700 hover:text-blue-900"
                  onClick={() =>
                    setMegaMenuStatus(megaMenuStatus === 4 ? -1 : 4)
                  }
                >
                  more News
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      megaMenuStatus === 4 ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {megaMenuStatus === 4 && (
                  <div className="mt-2 ml-4 space-y-1 max-h-40 overflow-y-auto">
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      News / Events
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      National News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Congress Rajasthan News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Congress National News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      BJP National News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      IT - Computer / Laptop
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Sports
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Religious News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Yuva Morcha BJP - News / Events
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Mahila Morcha BJP - News / Events
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      JDA News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      New Delhi News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Crime
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Business News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Automobile Guide
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Wish - Shubh Kamna - Congratulations
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Railway News
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Medical and Health Guide
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Medical and Health Guide - Video Interviews
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      CAB - CAA - NRC Video News
                    </Link>
                  </div>
                )}
              </div>
              <div className="py-2 border-b border-gray-100">
                <button
                  className="flex justify-between items-center w-full text-left text-blue-700 hover:text-blue-900"
                  onClick={() =>
                    setMegaMenuStatus(megaMenuStatus === 5 ? -1 : 5)
                  }
                >
                  BUSINESS - TRADE & INDUSTRIES Directory
                  <svg
                    className={`w-4 h-4 transform transition-transform ${
                      megaMenuStatus === 5 ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {megaMenuStatus === 5 && (
                  <div className="mt-2 ml-4 space-y-1 max-h-40 overflow-y-auto">
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      TRADE & INDUSTRIES ASSOCIATION
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      LIFE MEMBERS
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      PATRON MEMBERS
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Naturopathy - Acupuncture & Acupressure
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      All India Hospitals / Healthcare
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Diagnostic Centre
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Doctors
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Hospitals
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Pharma Companies & Dealer
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Education Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Indian Hotel Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Automobile Dealers
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Safety Industry Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Fire Industry Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Safety Security & Fire Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Caterers Dealers Directory
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Tent House and Decorators
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Gems & Jewellery
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Marriage Garden / Banquet Halls / Wedding Hotels
                    </Link>
                    <Link
                      href="#"
                      className="block py-1 text-sm text-gray-600 hover:text-blue-700"
                      onClick={closeMobileMenu}
                    >
                      Hardware & Sanitaryware Dealers
                    </Link>
                  </div>
                )}
              </div>
              <Link
                href="#"
                className="block py-2 text-blue-700 hover:text-blue-900 border-b border-gray-100"
                onClick={closeMobileMenu}
              >
                धर्म
              </Link>
              <Link
                href="#"
                className="block py-2 text-blue-700 hover:text-blue-900 border-b border-gray-100"
                onClick={closeMobileMenu}
              >
                Political Plain
              </Link>
            </nav>
          </div>
        </div>

        {/* Desktop Navigation - Hidden on mobile */}
        <nav className="relative z-[999] container mx-auto hidden md:flex flex-row items-center gap-[15px] text-xs">
          <Link href="#" className="p-[15px] relative  text-blue-700">
            Home
          </Link>
          <Link
            href="#"
            className="relative z-[999] p-[15px] text-blue-700 border-l border-blue-600"
            onMouseEnter={() => setMegaMenuStatus(1)}
            onMouseLeave={() => setMegaMenuStatus(-1)}
          >
            Latest of Pakistan
            {megaMenuStatus == 1 && (
              <>
                <div className="w-full  z-[999] absolute left-0 top-[10px]"></div>

                <div className="w-[200px] shadow-lg absolute right-0 top-[100%] p-4 bg-white">
                  <div className="">
                    <ul className="text-[15px] font-[500] text-[grey] ">
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Member of Parliament - MP
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        MLA of Rajasthan
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Mayor - Chairman - President
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Rajasthan - Zila Pramukh
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Panchayat Samiti - Pradhan
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Sarpanch - Rajasthan
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </Link>
          <Link
            href="#"
            className="p-[15px] relative z-[999]  text-blue-700 hover:underline border-l border-blue-600"
            onMouseEnter={() => setMegaMenuStatus(2)}
            onMouseLeave={() => setMegaMenuStatus(-1)}
          >
            Entertainment
            {megaMenuStatus == 2 && (
              <>
                <div className="w-[200px] shadow-lg absolute right-0 top-[100%] p-4 bg-white">
                  <div className="">
                    <ul className="text-[15px] font-[500] text-[grey] ">
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Bollywood Directory
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Entertainment / Bollywood News
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Bollywood registration
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Login via userid
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Bollywood User Mobile Login
                      </li>
                      <li className="py-[5px] hover:text-[blue] border-b border-blue">
                        Bollywood Directory Data Package - User Registration
                        Form
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </Link>
          <Link
            href="#"
            className=" p-[15px]  text-blue-700 hover:underline border-l border-blue-600"
            onMouseEnter={() => setMegaMenuStatus(3)}
            onMouseLeave={() => setMegaMenuStatus(-1)}
          >
            Get News
            {megaMenuStatus == 3 && (
              <>
                <div className="w-full shadow-lg absolute left-0 top-[100%] p-4 bg-white">
                  <div className="">
                    <ul className="flex flex-wrap flex-col h-[220px] text-[15px] font-[500] text-[grey] overflow-y-auto">
                      <li className="py-[5px] hover:text-[blue]">
                        Jaipur News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Kota News</li>
                      <li className="py-[5px] hover:text-[blue]">Ajmer News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Jodhpur News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Udaipur News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Alwar News</li>
                      <li className="py-[5px] hover:text-[blue]">Baran News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Bhilwara News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Beawar News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Bharatpur News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Banswara News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Barmer News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Bikaner News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Bundi News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Chittorgarh News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Churu News</li>
                      <li className="py-[5px] hover:text-[blue]">Dausa News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Dholpur News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Jaisalmer News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Tonk News</li>
                      <li className="py-[5px] hover:text-[blue]">Jalour</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Jhalawar News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Karauli</li>
                      <li className="py-[5px] hover:text-[blue]">Nagour</li>
                      <li className="py-[5px] hover:text-[blue]">Pali News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Pratapgarh News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Rajsamand News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Sawai Madhopur
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        New Delhi News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Crime</li>
                      <li className="py-[5px] hover:text-[blue]">JDA News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Business News
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </Link>
          <Link
            href="#"
            className="p-[15px] relative z-[999] text-blue-700 hover:underline border-l border-blue-600"
            onMouseEnter={() => setMegaMenuStatus(4)}
            onMouseLeave={() => setMegaMenuStatus(-1)}
          >
            more News
            {megaMenuStatus == 4 && (
              <>
                <div className="w-[800px] shadow-lg absolute left-0 top-[100%] p-4 bg-white">
                  <div className="">
                    <ul className="flex flex-wrap flex-col h-[220px] text-[15px] font-[500] text-[grey] overflow-y-auto">
                      <li className="py-[5px] hover:text-[blue]">
                        News / Events
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        National News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Congress Rajasthan News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Congress National News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        BJP National News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        IT - Computer / Laptop
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Sports</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Religious News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Yuva Morcha BJP - News / Events
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Mahila Morcha BJP - News / Events
                      </li>
                      <li className="py-[5px] hover:text-[blue]">JDA News</li>
                      <li className="py-[5px] hover:text-[blue]">
                        New Delhi News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">Crime</li>
                      <li className="py-[5px] hover:text-[blue]">
                        Business News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Automobile Guide
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Wish - Shubh Kamna - Congratulations
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Railway News
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Medical and Health Guide
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        Medical and Health Guide - Video Interviews
                      </li>
                      <li className="py-[5px] hover:text-[blue]">
                        CAB - CAA - NRC Video News
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </Link>
          <Link
            href="#"
            className="p-[15px] text-blue-700 hover:underline border-l border-blue-600"
            onMouseEnter={() => setMegaMenuStatus(5)}
            onMouseLeave={() => setMegaMenuStatus(-1)}
          >
            BUSINESS - TRADE & INDUSTRIES Directory
            {megaMenuStatus == 5 && (
              <>
                <div className="w-[800px] shadow-lg absolute right-0 top-[100%] p-4 bg-white">
                  <div className="">
                    <ul className="flex flex-wrap flex-col h-[250px]   text-[13px] font-[500] text-[grey] overflow-y-auto">
                      <li className="py-[5px] w-[150px] hover:text-[blue]">
                        TRADE & INDUSTRIES ASSOCIATION
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        LIFE MEMBERS
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        PATRON MEMBERS
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Naturopathy - Acupuncture & Acupressure
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        All India Hospitals / Healthcare
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Diagnostic Centre
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Doctors
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Hospitals
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Pharma Companies & Dealer
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Education Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Indian Hotel Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Automobile Dealers
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Safety Industry Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Fire Industry Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Safety Security & Fire Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Caterers Dealers Directory
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Tent House and Decorators
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Gems & Jewellery
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Marriage Garden / Banquet Halls / Wedding Hotels
                      </li>
                      <li className="py-[5px] max-w-[150px] hover:text-[blue]">
                        Hardware & Sanitaryware Dealers
                      </li>
                    </ul>
                  </div>
                </div>
              </>
            )}
          </Link>
          <Link
            href="#"
            className="p-[15px] text-blue-700 hover:underline border-l border-blue-600"
          >
            धर्म
          </Link>
          <Link
            href="#"
            className="p-[15px] text-blue-700 hover:underline border-l border-blue-600"
          >
            Political Plain
          </Link>
        </nav>
      </div>

      {/* main header */}
      <MainHeader />

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-[25%_auto] gap-[15px] md:gap-[25px] my-[10px] px-4 md:px-0">
        <div className="flex justify-center md:justify-start">
          <img
            src="https://www.aapkiawaz.in/images/upload_aapkiawaz/logo.jpg"
            className="h-[80px] md:h-[127px] w-full"
          />
        </div>
        <div className="bg-red-700">
          <img
            src="https://www.aapkiawaz.in/images/upload_aapkiawaz/Electronics_Guide.jpg"
            className="w-full h-auto"
          />
        </div>
      </div>
      {/* bottom header */}
      <Bottomheader />
    </>
  );
}

function MainHeader() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-[15%_auto]">
      <div className="w-full h-[38px] bg-[#000080] flex items-center px-4">
        <span className="text-white text-[16px] md:text-[20px] font-sans leading-none">
          Breaking News
        </span>
      </div>
      <div className="overflow-hidden md:h-[38px] h-[28px] bg-[#757575]">
        <Slider {...settings}>
          <div className="w-full md:h-[38px] h-[28px] bg-[#757575] flex items-center">
            <span className="text-white md:text-[18px] text-[12px] text-center font-sans px-2 md:px-4">
              Pakistan wins the cricket match against India!
            </span>
          </div>
          <div className="w-full md:h-[38px] h-[28px] bg-[#757575] flex items-center">
            <span className="text-white md:text-[18px] text-[12px] text-center font-sans px-2 md:px-4">
              Another exciting sports headline!
            </span>
          </div>
        </Slider>
      </div>
    </div>
  );
}

function Bottomheader() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    "Home",
    "Reports",
    "Houses/Associates",
    "Member of Parliament / Senate",
    "MLA of Legislation",
    "Panchayat Samiti - Pradhan",
    "Video Interview",
    "Houses News",
  ];
  return (
    <div className="w-full bg-[#8bb34f]">
      <div className="container mx-auto">
        {/* Mobile Toggle Button */}
        <div className="flex items-center justify-between md:hidden p-3">
          <span className="text-white font-semibold text-sm">Menu</span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav
          className={`flex flex-col md:flex-row flex-wrap md:justify-start justify-center overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-screen" : "max-h-0 md:max-h-none"
          }`}
        >
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href="#"
              className={`text-white text-[12px] px-[11px] py-[12px] md:py-[19px] hover:underline transition-colors duration-150 border-t md:border-t-0 ${
                index !== menuItems.length - 1
                  ? "md:border-r md:border-[#337ab7]"
                  : ""
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
