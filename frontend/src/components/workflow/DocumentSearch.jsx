import { Search } from "lucide-react";

const DocumentSearch = ({
  search,
  setSearch,
}) => {

  return (

    <div className="mb-6">

      <div className="relative">

        <Search
          className="
            absolute
            left-3
            top-3
            text-gray-400
          "
          size={18}
        />

        <input
          type="text"
          placeholder="Search document..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            pl-10
            pr-4
            py-3
            rounded-xl

            border
            border-gray-300
            dark:border-gray-700

            bg-white
            dark:bg-[#1A1F2E]

            text-gray-900
            dark:text-white

            outline-none
          "
        />

      </div>

    </div>

  );

};

export default DocumentSearch;