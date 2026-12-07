import React, { useState } from "react";
import { Link } from "react-router-dom";
import Spotify from "../assets/Spotify.png";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "The Way We Play", path: `${import.meta.env.BASE_URL}#the-way-we-play`, anchor: true },
    { name: "Find Your Team", path: "/Men" },
    { name: "Start Your Journey", path: "/Kids" },
    { name: "Culture", path: "/Baby" },
    { name: "Benefits & Perks", path: "/Baby" },
  ];

  const linkStyle =
    "font-medium text-[14px] bg-[#252322]/80 text-[#E5E2DF] px-4 py-[10px] rounded-full whitespace-nowrap hover:bg-[#F1F0EC] hover:text-[#292929] transition";

  return (
    <>
      <header className="absolute top-0 left-0 w-full z-50 flex justify-between items-start px-4 sm:px-6 lg:px-[30px] py-5 sm:py-7 lg:py-[35px] text-white">
<Link
  to="/"
  className="shrink-0 p-2 rounded-xl transition-all duration-300 hover:bg-[#1DB954]/15"
>
  <img
    src={Spotify}
    alt="Spotify Logo"
    className="h-[35px] sm:h-[40px] lg:h-[43px] transition-transform duration-300 hover:scale-105"
  />
</Link>
        <nav className="hidden lg:flex flex-col items-center gap-2">
          <div className="flex gap-3">
            {navLinks.slice(0, 3).map((link, index) => {
              const className = `font-medium text-[14px] px-4 py-[10px] rounded-full whitespace-nowrap transition ${
                index === 0 ? "bg-[#F1F0EC] text-[#292929]" : linkStyle
              }`;
              return link.anchor ? (
                <a key={link.name} href={link.path} className={className}>{link.name}</a>
              ) : (
                <Link key={link.name} to={link.path} className={className}>{link.name}</Link>
              );
            })}
          </div>

          <div className="flex gap-3">
            {navLinks.slice(3).map((link) => (
              <Link key={link.name} to={link.path} className={linkStyle}>
                {link.name}
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <button className="hidden cursor-pointer hover:bg-green-500 lg:block bg-[#F1F0EC] text-[#292929] px-5 py-[10px] rounded-full text-[14px] font-medium  transition">
            Join Us
          </button>

          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden w-[42px] h-[42px] flex items-center justify-center rounded-full bg-[#252322]/80"
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[100] bg-[#252322] text-[#F1F0EC] transition-transform duration-500 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-5 sm:px-8 py-5 sm:py-7">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            <img
              src={Spotify}
              alt="Spotify Logo"
              className="h-[35px] sm:h-[43px]"
            />
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="w-[44px] h-[44px] cursor-pointer rounded-full bg-[#F1F0EC] text-[#292929] flex items-center justify-center"
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 h-[calc(100%-100px)]">
          <nav className="flex flex-col gap-4 sm:gap-5">
            {navLinks.map((link) => {
              const className = "flex items-center justify-between border-b border-white/20 pb-4 text-[27px] sm:text-[38px] md:text-[48px] font-bold tracking-tight hover:text-[#1ED760] transition-colors";
              const content = <>{link.name}<ArrowUpRight size={25} className="shrink-0" /></>;
              return link.anchor ? (
                <a key={link.name} href={link.path} onClick={() => setMenuOpen(false)} className={className}>{content}</a>
              ) : (
                <Link key={link.name} to={link.path} onClick={() => setMenuOpen(false)} className={className}>{content}</Link>
              );
            })}
          </nav>

          <button
            onClick={() => setMenuOpen(false)}
            className="mt-8 bg-[#F1F0EC] cursor-pointer hover:bg-green-500 text-[#292929] rounded-full px-7 py-4 text-[15px] font-semibold w-fit"
          >
            Join Us
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;

