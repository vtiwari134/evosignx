import { Link } from "react-router-dom";
import { Pencil } from "lucide-react";

const WorkflowInfo = ({ workflow }) => {

    const statusColor = {

        DRAFT: "bg-yellow-100 text-yellow-700",

        ACTIVE: "bg-green-100 text-green-700",

        PAUSED: "bg-orange-100 text-orange-700",

        COMPLETED: "bg-blue-100 text-blue-700",

        CANCELLED: "bg-red-100 text-red-700",

    };

    return (

        <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8">

            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">

                <div>

                    <h2 className="text-2xl font-semibold dark:text-white">

                        Workflow Information

                    </h2>

                    <p className="text-gray-500 dark:text-gray-400 mt-1">

                        Basic workflow details

                    </p>

                </div>

                <Link
                    to={`/workflows/${workflow.id}/edit`}
                    className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
                >

                    <Pencil size={18} />

                    Edit Workflow

                </Link>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                <InfoItem
                    label="Workflow Title"
                    value={workflow.title}
                />

                <InfoItem
                    label="Description"
                    value={
                        workflow.description ||
                        "Not Available"
                    }
                />

                <InfoItem
                    label="Workflow Type"
                    value={workflow.workflow_type}
                />

                <div>

                    <p className="text-gray-500 dark:text-gray-400">

                        Status

                    </p>

                    <span
                        className={`inline-block mt-2 px-4 py-1 rounded-full text-sm font-medium ${
                            statusColor[
                                workflow.status
                            ] ||
                            "bg-gray-100 text-gray-700"
                        }`}
                    >

                        {workflow.status}

                    </span>

                </div>

                <InfoItem
                    label="Created By"
                    value={workflow.created_by}
                />

                <InfoItem
                    label="Created At"
                    value={
                        new Date(
                            workflow.created_at
                        ).toLocaleString()
                    }
                />

                <InfoItem
                    label="Updated At"
                    value={
                        new Date(
                            workflow.updated_at
                        ).toLocaleString()
                    }
                />

                <InfoItem
                    label="Document ID"
                    value={workflow.document_id}
                />

                <InfoItem
                    label="Reminder Interval"
                    value={`${workflow.reminder_interval_hours} Hours`}
                />

                <InfoItem
                    label="Maximum Reminders"
                    value={workflow.max_reminders}
                />

                <InfoItem
                    label="Expires At"
                    value={
                        workflow.expires_at
                            ? new Date(
                                  workflow.expires_at
                              ).toLocaleString()
                            : "Never"
                    }
                />

                <InfoItem
                    label="Current Step"
                    value={
                        workflow.current_step_order ??
                        "Not Started"
                    }
                />

            </div>

        </div>

    );

};

const InfoItem = ({ label, value }) => (

    <div>

        <p className="text-gray-500 dark:text-gray-400">

            {label}

        </p>

        <h3 className="mt-1 text-lg font-semibold break-all dark:text-white">

            {value}

        </h3>

    </div>

);

export default WorkflowInfo;