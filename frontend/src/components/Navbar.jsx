import { useContext } from "react";
import { assets } from "../assets/assets";
import { Link, NavLink } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const { setShowSearch } = useContext(ShopContext);

  return (
    <div className="flex items-center justify-between py-6 font-medium">
      <Link to='/'>
        <img src={assets.logo} className="w-36" alt="" />
      </Link>

      <ul className="hidden sm:flex gap-5 text-sm text-gray-700">
        <NavLink to="/" className="flex flex-col items-center gap-1">
          <p>Home</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center gap-1">
          <p>Collection</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/aboutus" className="flex flex-col items-center gap-1">
          <p>About</p>
          <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
        </NavLink>

        <NavLink to="/contactus" className="flex flex-col items-center gap-1">
          <p>Contact</p>
          <hr className="w-2/4 border-none bg-gray-700 h-[1.5px] hidden" />
        </NavLink>
      </ul>
      <div className="flex  items-center gap-6">
        <img
          src={assets.search_icon}
          alt="Open search"
          className="w-5 cursor-pointer"
          onClick={() => setShowSearch(true)}
        />

        <div className="group relative">
          <img
            src={assets.profile_icon}
            alt="Profile-logo"
            className="w-5 cursor-pointer"
          />
          <div className="group-hover:block hidden absolute drop-down-menu right-0 pt-4">
            <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded">
              <p className="cursor-pointer hover:text-black">My Profile</p>
              <p className="cursor-pointer hover:text-black">Orders</p>
              <p className="cursor-pointer hover:text-black">Logout</p>
            </div>
          </div>
        </div>

        <Link to="/cart" className="relative">
          <img
            src={assets.cart_icon}
            alt="Cart"
            className="w-5 cursor-pointer"
          />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white rounded-sm">
            10
          </p>
        </Link>
        {/* <img onClick={ () => setVisible(true)} src={assets.menu_icon} alt="menu-icon" className="w-5 cursor-pointer" /> */}
      </div>

      {/* Side menu for  small screen */}
      {/* <div className="absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all "></div> */}
    </div>
  );
};

export default Navbar;
