import React from "react";
import { IoMdMoon } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { MdLightMode } from "react-icons/md";

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <div className="nav flex items-center justify-between px-[120px] h-[70px] border-b-[1px]" 
         style={{ backgroundColor: 'var(--bg-color)', borderColor: 'var(--border-color)', color: 'var(--text-color)' }}>
      
      <div className="logo">
        <h3 className="text-[25px] font-bold bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent">
          WebBuilder
        </h3>
      </div>

      <div className="flex items-center gap-[20px]">
        <div 
          className="icon flex items-center justify-center w-[40px] h-[40px] rounded-full cursor-pointer hover:bg-opacity-80 transition-all"
          onClick={toggleTheme}
        >
          {theme === "dark" ? <MdLightMode size={20} /> : <IoMdMoon size={20} />}
        </div>

       
      </div>
    </div>
  );
};

export default Navbar;