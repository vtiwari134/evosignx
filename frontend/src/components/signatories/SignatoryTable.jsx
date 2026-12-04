import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";


const SignatoryTable = ({signatories,onDelete,}) => {

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100 dark:bg-[#1A1F2E]">

                    <tr>

                        <th className="p-4 text-left dark:text-white">
                            Name
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Email
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Type
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Status
                        </th>

                        <th className="p-4 text-center dark:text-white">
                            Actions
                        </th>
                    </tr>

                </thead>



                <tbody>

                        {signatories.length > 0 ? (

                            signatories.map((item) => (

                                <tr
                                    key={item.id}
                                    className="
                                        border-t
                                        border-gray-200
                                        dark:border-gray-700

                                        hover:bg-gray-50
                                        dark:hover:bg-[#31384B]
                                    "
                                >

                                    <td className="p-4 dark:text-white font-medium">

                                        {item.name}

                                    </td>

                                    <td className="p-4 dark:text-gray-300">

                                        {item.email}

                                    </td>

                                    <td className="p-4">

                                        <span
                                            className="
                                                px-3
                                                py-1
                                                rounded-full
                                                bg-blue-100
                                                text-blue-700
                                                text-sm
                                            "
                                        >

                                            {item.signatory_type}

                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <span
                                            className="
                                                px-3
                                                py-1
                                                rounded-full
                                                bg-green-100
                                                text-green-700
                                                text-sm
                                            "
                                        >

                                            Active

                                        </span>

                                    </td>

                                    <td className="p-4">

                                        <div className="flex justify-center gap-4">

                                            <Link
                                                to={`/signatories/${item.id}`}
                                            >

                                                <Eye
                                                    size={18}
                                                    className="text-blue-600 hover:text-blue-800"
                                                />

                                            </Link>

                                            <Link
                                                to={`/signatories/${item.id}/edit`}
                                                className="text-green-600 hover:text-green-800"
                                                title="Edit Signatory"
                                            >
                                                <Pencil size={18} />
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    onDelete(item.id)
                                                }
                                            >

                                                <Trash2
                                                    size={18}
                                                    className="text-red-600 hover:text-red-800"
                                                />

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="5"
                                    className="
                                        p-8
                                        text-center
                                        text-gray-500
                                    "
                                >

                                    No Signatories Found

                                </td>

                            </tr>

                        )}

                    </tbody>

            </table>

        </div>

    );

};

export default SignatoryTable;