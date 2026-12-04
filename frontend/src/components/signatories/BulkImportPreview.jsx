const BulkImportPreview = ({ rows }) => {

    if (!rows.length) {

        return null;

    }

    return (

        <div
            className="
                rounded-xl

                border
                border-gray-200
                dark:border-gray-700

                overflow-hidden
            "
        >

            <div
                className="
                    bg-gray-100
                    dark:bg-[#1A1F2E]

                    px-5
                    py-4

                    border-b
                    border-gray-200
                    dark:border-gray-700
                "
            >

                <h3
                    className="
                        text-lg
                        font-semibold

                        dark:text-white
                    "
                >

                    CSV Preview

                </h3>

                <p
                    className="
                        text-sm
                        text-gray-500
                        dark:text-gray-400
                    "
                >

                    Showing first {Math.min(rows.length, 10)} of {rows.length} signatories

                </p>

            </div>

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead
                        className="
                            bg-gray-50
                            dark:bg-[#252B3B]
                        "
                    >

                        <tr>

                            <th className="px-4 py-3 text-left text-sm font-semibold dark:text-white">

                                Email

                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold dark:text-white">

                                Name

                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold dark:text-white">

                                Type

                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold dark:text-white">

                                Phone

                            </th>

                            <th className="px-4 py-3 text-left text-sm font-semibold dark:text-white">

                                Company

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {rows.slice(0, 10).map((row, index) => (

                            <tr
                                key={index}
                                className="
                                    border-t
                                    border-gray-200
                                    dark:border-gray-700

                                    hover:bg-gray-50
                                    dark:hover:bg-[#31384B]
                                "
                            >

                                <td className="px-4 py-3 dark:text-gray-300">

                                    {row.email}

                                </td>

                                <td className="px-4 py-3 dark:text-white font-medium">

                                    {row.name}

                                </td>

                                <td className="px-4 py-3">

                                    <span
                                        className={`
                                            px-3
                                            py-1
                                            rounded-full
                                            text-xs
                                            font-medium
                                            ${
                                                row.signatory_type === "INTERNAL"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-green-100 text-green-700"
                                            }
                                        `}
                                    >

                                        {row.signatory_type}

                                    </span>

                                </td>

                                <td className="px-4 py-3 dark:text-gray-300">

                                    {row.phone}

                                </td>

                                <td className="px-4 py-3 dark:text-gray-300">

                                    {row.company}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {rows.length > 10 && (

                <div
                    className="
                        bg-gray-50
                        dark:bg-[#1A1F2E]

                        px-5
                        py-3

                        text-center

                        text-sm

                        text-gray-500
                        dark:text-gray-400

                        border-t
                        border-gray-200
                        dark:border-gray-700
                    "
                >

                    + {rows.length - 10} more signatories

                </div>

            )}

        </div>

    );

};

export default BulkImportPreview;