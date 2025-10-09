import React from "react";
import { Link, NavLink } from "react-router";
import Logo from "../../assets/logo.png";
import Github from '../../assets/githubVector.png'

const Navbar = () => {
  const links = (
    <>
      <NavLink to="/">
        <li className="mr-5">Home</li>
      </NavLink>
      <NavLink to="/apps">
        <li className="mr-5">Apps</li>
      </NavLink>
      <NavLink to="/install">
        <li className="mr-2">Installation</li>
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm inter px-12 ">
      <div className="navbar-start gap-2">
        <Link to="/" ><img src={Logo} alt="logo" className="h-10" /></Link>
        <Link to="/"><p className=" text-blue-800 font-bold text-xl md:block lg:block hidden">HERO.IO</p></Link>
      </div>
      <div className="navbar-center"><ul className="flex text-xl font-medium">{links}</ul></div>
      <div className="navbar-end">
        <Link to="https://github.com/nswarnob" > <button className="btn btn-primary text-xl"><img src={Github} alt="" /> <p className="hidden md:flex lg:flex">Contribute</p> </button></Link>
      </div>
    </div>
  );
};

export default Navbar;
