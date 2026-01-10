import React from "react";
import { IoMdMoon } from "react-icons/io";
import { MdLightMode } from "react-icons/md";

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <nav
      className="
        nav
        flex items-center justify-between
        h-[70px]
        px-4 sm:px-6 md:px-12 lg:px-[120px]
        border-b
      "
      style={{
        backgroundColor: "var(--bg-color)",
        borderColor: "var(--border-color)",
        color: "var(--text-color)",
      }}
    >
      {/* Logo */}
      <h3 className="text-[22px] sm:text-[25px] font-bold bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent">
        WebBuilder
      </h3>

      {/* Theme Toggle */}
      <div
        className="
          icon
          flex items-center justify-center
          w-[38px] h-[38px]
          sm:w-[40px] sm:h-[40px]
          rounded-full cursor-pointer
          transition-all
        "
        onClick={toggleTheme}
      >
        {theme === "dark" ? <MdLightMode size={20} /> : <IoMdMoon size={20} />}
      </div>
    </nav>
  );
};

export default Navbar;
