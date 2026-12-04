import { Eye, Pencil, Trash2, Play, Pause, RotateCcw, XCircle } from "lucide-react";
import { Link } from "react-router-dom";



const WorkflowTable = ({workflows, onDelete, onLaunch, onPause, onResume, onCancel}) => {

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow overflow-hidden">

            <table className="w-full">

                <thead className="bg-gray-100 dark:bg-[#1A1F2E]">

                    <tr>

                        <th className="p-4 text-left dark:text-white">
                            Workflow Name
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Type
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Status
                        </th>

                        <th className="p-4 text-left dark:text-white">
                            Created
                        </th>

                        <th className="p-4 text-center dark:text-white">
                            Actions
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {workflows.length === 0 ? (

                        <tr>

                        <td
                            colSpan={5}
                            className="p-10 text-center text-gray-500 dark:text-gray-400"
                        >
                            No Workflows Found
                        </td>

                        </tr>

                    ) : (

                        workflows.map((workflow) => (

                        <tr
                            key={workflow.id}
                            className="
                            border-t
                            border-gray-200
                            dark:border-gray-700
                            hover:bg-gray-50
                            dark:hover:bg-[#31384B]
                            "
                        >

                            {/* Workflow Name */}

                            <td className="p-4 font-semibold dark:text-white">

                            {workflow.title}

                            </td>

                            {/* Workflow Type */}

                            <td className="p-4">

                            <span
                                className="
                                px-3
                                py-1
                                rounded-full
                                bg-blue-100
                                text-blue-700
                                text-xs
                                font-medium
                                "
                            >
                                {workflow.workflow_type}
                            </span>

                            </td>

                            {/* Status */}

                            <td className="p-4">

                            <span
                                className={`
                                px-3
                                py-1
                                rounded-full
                                text-xs
                                font-medium
                                ${
                                    workflow.status === "DRAFT"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : workflow.status === "ACTIVE"
                                    ? "bg-green-100 text-green-700"
                                    : workflow.status === "COMPLETED"
                                    ? "bg-blue-100 text-blue-700"
                                    : workflow.status === "CANCELLED"
                                    ? "bg-red-100 text-red-700"
                                    : "bg-gray-100 text-gray-700"
                                }
                                `}
                            >
                                {workflow.status}
                            </span>

                            </td>

                            {/* Created Date */}

                            <td className="p-4 dark:text-gray-300">

                            {new Date(workflow.created_at).toLocaleDateString()}

                            </td>

                            {/* Actions */}

                            <td className="p-4">

                            <div className="flex justify-center gap-3">

                                <Link to={`/workflows/${workflow.id}`}>
                                    <Eye
                                        size={18}
                                        className="text-blue-600 hover:text-blue-800"
                                    />
                                </Link>

                                {/* <Link to={`/workflows/${workflow.id}/edit`}>
                                    <Pencil
                                        size={18}
                                        className="text-green-600 hover:text-green-800"
                                    />
                                </Link> */}

                                <Link
                                    to={`/workflows/${workflow.id}/edit`}
                                    // state={{ workflow }}
                                    className="text-green-600 hover:text-green-800"
                                    title="Edit Workflow"
                                    >
                                    <Pencil size={18} />
                                </Link>

                                {workflow.status === "DRAFT" && (
                                    <button
                                        onClick={() => onLaunch(workflow.id)}
                                        title="Launch"
                                    >
                                        <Play
                                            size={18}
                                            className="text-indigo-600 hover:text-indigo-800"
                                        />
                                    </button>
                                )}

                                {workflow.status === "ACTIVE" && (
                                    <>
                                        <button
                                            onClick={() => onPause(workflow.id)}
                                            title="Pause"
                                        >
                                            <Pause
                                                size={18}
                                                className="text-yellow-600 hover:text-yellow-800"
                                            />
                                        </button>

                                        <button
                                            onClick={() => onCancel(workflow.id)}
                                            title="Cancel"
                                        >
                                            <XCircle
                                                size={18}
                                                className="text-red-600 hover:text-red-800"
                                            />
                                        </button>
                                    </>
                                )}

                                {workflow.status === "PAUSED" && (
                                    <button
                                        onClick={() => onResume(workflow.id)}
                                        title="Resume"
                                    >
                                        <RotateCcw
                                            size={18}
                                            className="text-green-600 hover:text-green-800"
                                        />
                                    </button>
                                )}

                                <button
                                    onClick={() => onDelete(workflow.id)}
                                    title="Delete"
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

                    )}

                    </tbody>

            </table>

        </div>

    );

};

export default WorkflowTable;