import { Search } from "lucide-react";

const SearchWorkflow = ({ search, setSearch }) => {

    return (

        <div className="mb-6">

            <div className="relative max-w-md">

                <Search
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                />

                <input

                    type="text"

                    placeholder="Search workflow..."

                    value={search}

                    onChange={(e) =>
                        setSearch(e.target.value)
                    }

                    className="
                    w-full
                    pl-10
                    pr-4
                    py-3
                    rounded-lg
                    border
                    bg-white
                    dark:bg-[#252B3B]
                    dark:border-gray-700
                    dark:text-white
                    "

                />

            </div>

        </div>

    );

};

export default SearchWorkflow;