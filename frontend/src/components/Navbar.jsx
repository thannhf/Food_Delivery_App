import React from "react";
import { TbHomeFilled } from "react-icons/tb";
import { IoMdListBox } from "react-icons/io";
import { FaRegWindowClose } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

const Navbar = ({containerStyles, toggleMenu, menuOpened}) => {
  const navItems = [
    { to: "/", label: "Home", icon: <TbHomeFilled /> },
    { to: "/menu", label: "Menu", icon: <IoMdListBox /> },
    { to: "/contact", label: "Contact", icon: <TbHomeFilled /> },
  ];

  return (
    <nav className={containerStyles}>
      {/* close button inside the mobile nav */}
      {menuOpened && (<>
        <FaRegWindowClose onClick={toggleMenu} className="text-xl self-end cursor-pointer relative left-8" />
        {/* logo */}
        <Link to={'/'} className="bold-24 mb-10">
          <h4 className="text-secondary">Foodessa</h4>
        </Link>
      </>)}
      {navItems.map(({ to, label, icon }) => (
        <div key={label} className="inline-flex">
          <NavLink to={to} className={({isActive}) => isActive ? "active-link flexCenter gap-x-2" : "flexCenter gap-x-2"}>
            <span className="text-xl">{icon}</span>
            <span className="medium-16">{label}</span>
          </NavLink>
        </div>
      ))}
    </nav>
  );
};

export default Navbar;
