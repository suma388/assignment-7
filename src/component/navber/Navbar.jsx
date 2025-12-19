import React from "react";
import { IoNotificationsOutline } from "react-icons/io5";
const Navbar = () => {
  return (
    <div className="relative">
      <div className="fixed z-10 top-0 shadow-lg right-1 navbar bg-base-100  flex justify-center items-center gap-16 py-8 px-4 ">
        <div className="flex-1">
          <a className="font-medium text-3xl">
            Auction <span className="text-amber-400 font-bold">Gallary</span>
          </a>
        </div>
        <div className="mr-48">
          <button className="text-xl font-bold mr-12 cursor-pointer">
            Home
          </button>
          <button className="text-xl font-bold mr-12 cursor-pointer">
            Auctions
          </button>
          <button className="text-xl font-bold mr-12 cursor-pointer">
            Categories
          </button>
          <button className="text-xl font-bold cursor-pointer">
            How to works
          </button>
        </div>
        <div className="flex-none">
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <div className="indicator mr-6">
                <IoNotificationsOutline size={25} />
                <span className=" indicator-item">8</span>
              </div>
            </div>
            <div
              tabIndex={0}
              className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
            >
              <div className="card-body">
                <span className="text-lg font-bold">8 Items</span>
                <span className="text-info">Subtotal: $999</span>
                <div className="card-actions">
                  <button className="btn btn-primary btn-block">
                    View cart
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
