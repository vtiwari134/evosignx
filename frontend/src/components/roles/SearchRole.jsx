import { Search } from "lucide-react";

const SearchRole = ({ value, onChange }) => {

    return (

        <div className="relative mb-5">

            <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
            />

            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Search Role..."
                className="w-full border rounded-lg pl-10 pr-4 py-2
                dark:bg-gray-900 dark:border-gray-700"
            />

        </div>

    );

};

export default SearchRole;