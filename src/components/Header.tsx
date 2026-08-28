import { NavLink } from "react-router";

const Header = () => {
  return (
    <div className="flex justify-between items-center">
      <img src="src\assets\download.png" alt="" />
      <div>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
      </div>
    </div>
  );
}

export default Header