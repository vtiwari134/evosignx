
import {
  Menu,
  Bell,
  CircleHelp,
} from "lucide-react";

import { Link } from "react-router-dom";
import ThemeToggle from "../common/ThemeToggle";
import { useAuth } from "../../context/AuthContext";

const Topbar = ({ setSidebarOpen }) => {

  const {user} = useAuth();


  return (
    <header
      className="
      bg-white
      dark:bg-[#1A1F2E]
      border-b
      border-gray-200
      dark:border-gray-700
      h-[88px]
      px-4
      md:px-6
      py-4
      "
    >
      <div className="flex items-center gap-3 h-full">

        {/* Mobile Menu Button */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="
          lg:hidden
          text-gray-700
          dark:text-white
          "
        >
          <Menu size={24} />
        </button>

        {/* Search Box */}
        <input
          type="text"
          placeholder="Search workflows or documents..."
          className="
          flex-1
          max-w-full
          md:max-w-md
          border
          border-gray-300
          dark:border-gray-600
          rounded-xl
          px-4
          py-2
          bg-white
          dark:bg-[#252B3B]
          dark:text-white
          dark:placeholder-gray-400
          outline-none
          "
        />

        {/* Right Section */}
        {/* <div className="ml-auto flex items-center gap-3">

          <ThemeToggle />

          <button
            className="
            text-gray-700
            dark:text-gray-300
            hover:text-blue-600
            "
          >
            <Bell size={20} />
          </button>

          <button
            className="
            text-gray-700
            dark:text-gray-300
            hover:text-blue-600
            "
          >
            <CircleHelp size={20} />
          </button>

          {/* Create Account */}
          {/* <Link
            to="/register"
            className="
            hidden
            sm:flex
            items-center
            justify-center
            px-4
            md:px-5
            py-2
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-medium
            text-sm
            transition-all
            duration-200
            shadow-sm
            "
          >
            Create Account
          </Link>

        </div> */} 

        <div className="ml-auto flex items-center gap-3">

          <ThemeToggle />

          {/* Notification */}
          <button
            className="
            text-gray-700
            dark:text-gray-300
            hover:text-blue-600
            "
          >
            <Bell size={20} />
          </button>

          {/* Help */}
          <button
            className="
            text-gray-700
            dark:text-gray-300
            hover:text-blue-600
            "
          >
            <CircleHelp size={20} />
          </button>

          {/* Create Account */}
          <Link
            to="/register"
            className="
            hidden
            lg:flex
            items-center
            justify-center
            px-4
            py-2
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-medium
            text-sm
            transition
            "
          >
            Create Account
          </Link>

          {/* Logged-in User
          <div
            className="
            hidden
            md:flex
            items-center
            gap-3
            pl-3
            border-l
            border-gray-300
            dark:border-gray-600
            "
          >
            {/* Avatar */}
            {/* <div
              className="
              w-10
              h-10
              rounded-full
              bg-blue-600
              text-white
              flex
              items-center
              justify-center
              font-bold
              text-lg
              "
            >
              {user?.first_name?.charAt(0).toUpperCase()}
            </div> */}

            {/* User Info */}
            {/* <div className="leading-tight">
              <h4 className="font-semibold text-sm dark:text-white">
                {user?.full_name}
              </h4>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                {user?.email}
              </p>
            </div> */}

            {/* Status */}
            {/* <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>

              <span className="text-xs text-green-600">
                {user?.status}
              </span>
            </div>
          </div>  */}

        </div>

      </div>
    </header>
  );
};

export default Topbar;