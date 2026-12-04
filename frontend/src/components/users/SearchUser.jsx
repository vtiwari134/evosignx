

import { Search } from "lucide-react";

const SearchUser = ({ search, setSearch }) => {

  return (

    <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">

      <div className="relative w-full md:w-96">

        <Search
          size={18}
          className="absolute left-3 top-3 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="
          w-full
          pl-10
          pr-4
          py-3
          rounded-lg
          border
          border-gray-300
          dark:border-gray-700
          bg-white
          dark:bg-[#252B3B]
          dark:text-white
          "
        />

      </div>

    </div>

  );

};

export default SearchUser;