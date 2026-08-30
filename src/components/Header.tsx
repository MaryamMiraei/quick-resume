import  logo  from "../assets/download.png";
import { NavLink } from "react-router";

const Header = () => {
  return (
    <header className="flex justify-between items-center px-5 py-3 bg-[#e1e7ec] print:hidden">
      
        {/* Logo */}
        <img src={logo} alt="" className="size-11" />

        {/* Menu */}
        <div className="flex items-center gap-5 text-[13px]">
          <NavLink to="/" className="transition hover:text-[#4c999a]">
            Home
          </NavLink>

          <NavLink to="/about" className="transition hover:text-[#4c999a]">
            About
          </NavLink>
        </div>
    </header>
  );
};

export default Header;
