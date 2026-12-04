import { Search } from "lucide-react";

const SignatorySearch = ({
    search,
    setSearch,
}) => {

    return (

        <div className="mb-6">

            <div className="relative">

                <Search
                    size={18}
                    className="absolute left-3 top-3 text-gray-400"
                />

                <input
                    type="text"
                    placeholder="Search signatory..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="
                        w-full
                        pl-10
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

export default SignatorySearch;