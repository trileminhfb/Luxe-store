import { NavLink, Outlet } from "react-router-dom";

function LayoutClient() {
  return (
    <div className="min-h-screen bg-[#36D995] text-black selection:bg-[#36D995] selection:text-white">
      <header className="relative z-10 px-60 bg-[#ffffff] h-[10vh] w-full flex gap-10 justify-start items-center shadow-xl shadow-[#22262a0c] hover:shadow-[#36d9952d] transition-all duration-300 ease-in-out">
        <div className="flex gap-6 items-center select-none">
          <div className="flex justify-center items-center w-10 h-10 bg-green-500 rounded-full">
            <span className="material-symbols-outlined text-white text-3xl">
              person
            </span>
          </div>
          <div className="font-bold text-3xl">LuxeStore</div>
        </div>

        <div className="flex gap-6 items-center h-full font-semibold text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive ? "" : "text-[#658678] hover:text-[#36D995]"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive ? "" : "text-[#658678] hover:text-[#36D995]"
              }`
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive ? "" : "text-[#658678] hover:text-[#36D995]"
              }`
            }
          >
            About
          </NavLink>

          <NavLink
            to="/journal"
            className={({ isActive }) =>
              `transition-all duration-300 ${
                isActive ? "" : "text-[#658678] hover:text-[#36D995]"
              }`
            }
          >
            Journal
          </NavLink>
        </div>

        <div className="flex flex-1 h-full justify-end items-center gap-10">
          <div className="w-96 h-10 relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 flex justify-start items-center">
              <span className="material-symbols-outlined text-gray-400 select-none">
                search
              </span>
            </div>
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full h-full px-12 rounded-full outline-none bg-gray-100 border-2 border-[#fff0] focus:border-2 focus:border-[#36D995]"
            />
          </div>
          <div className="w-14 h-14 flex justify-center items-center rounded-full select-none hover:bg-gray-200 cursor-pointer">
            <span className="material-symbols-outlined text-black text-4xl">
              person
            </span>
          </div>
          <div className="w-14 h-14 flex justify-center items-center rounded-full select-none hover:bg-gray-200 cursor-pointer relative">
            <div className="absolute bg-green-500 w-2 h-2 rounded-full top-3 right-3"></div>
            <span className="material-symbols-outlined text-black text-3xl">
              shopping_bag
            </span>
          </div>
        </div>
      </header>

      <main className="px-60 bg-[#f8f8f8] min-h-[90vh] text-black">
        <Outlet />
      </main>
    </div>
  );
}

export default LayoutClient;
