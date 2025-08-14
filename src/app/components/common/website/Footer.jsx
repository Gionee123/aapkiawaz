import React from "react";

export default function Footer() {
  return (
    <>
      <FooterTop />
      <FooterMiddle />
      <FooterBottom />
    </>
  );
}
function FooterTop() {
  const names = [
    "Home",
    "Member of Parliament - MP",
    "MLA of Rajasthan",
    "Mayor - Chairman - President",
    "Rajasthan - Zila Pramukh",
    "Panchayat Samiti - Pradhan",
    "Reporter",
    "Business Associates",
    "Member of Parliament - MP",
    "Video Interview",
    "Vaish Samaj News",
    "AAP Party News",
    "CAB - CAA - NRC Video News",
    "MLA of Rajasthan",
    "Panchayat Samiti - Pradhan",
    "Sarpanch - Rajasthan",
    "Business News",
    "Leader of Rajasthan",
    "MLA of Rajasthan",
    "Mayor - Chairman - President",
    "City News",
    "BJP Leader",
    "Congress Leader - INC",
    "Contact Us",
    "Video Interview",
    "Press Release",
    "BUSINESS - TRADE & INDUSTRIES Directory",
    "TRADE & INDUSTRIES ASSOCIATION",
    "LIFE MEMBERS",
    "PATRON MEMBERS",
    "Bollywood Directory",
    "Naturopathy - Acupuncture & Acupressure",
    "All India Hospitals / Healthcare",
    "Diagnostic Centre",
    "Doctors",
    "Hospitals",
    "ज्योतिष",
    "वास्तु",
    "Pharma Companies & Dealer",
    "Education Directory",
    "Indian Hotel Directory",
    "Automobile Dealers",
    "Safety Industry Directory",
    "Fire Industry Directory",
    "Safety Security & Fire Directory",
    "Caterers Dealers Directory",
    "Tent House and Decorators",
    "Naturopathy - Yoga - Acupuncture - Diet therapy",
    "Astrology, Jyotish Vaastu, Palmistry, Yoga - Acupuncture - Diet therapy Expert",
    "Automobile Guide",
  ];

  return (
    <div className="w-full bg-[#a3b1c6] py-6">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {names.map((name, index) => (
            <a
              key={index}
              className="flex items-center space-x-2 text-white hover:text-blue-500 transition-colors duration-200 border-b border-white pb-2"
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.aapkiawaz.in/"
            >
              <i className="fa fa-bullhorn"></i>
              <span className="font-bold">{name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
function FooterMiddle() {
  return (
    <div className="w-full bg-[#966f33] py-6">
      <div className="container mx-auto px-4">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white font-semibold text-sm sm:text-base">
          {[
            "Home",
            "Member of Parliament - MP",
            "MLA of Rajasthan",
            "Mayor - Chairman - President",
            "Rajasthan - Zila Pramukh",
            "Panchayat Samiti - Pradhan",
            "Video Interview",
            "Terms & Conditions",
            "Privacy Policy",
            "Cookie Policy",
            "Contact Us",
          ].map((item, index) => (
            <li key={index}>
              <a
                href="#"
                className="hover:text-yellow-300 transition-colors duration-200"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
function FooterBottom() {
  return (
    <div className="w-full bg-black py-2">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-white text-sm sm:text-base">
            © 2025 AAP KI AWAZ PUBLICATION. All rights reserved.
            <span className="mx-2 text-gray-400">|</span>
            <a
              href="#"
              className="underline text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <span className="mx-2 text-gray-400">|</span>
            <a
              href="#"
              className="underline text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              Terms Of Use
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
