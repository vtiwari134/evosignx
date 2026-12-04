

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast"

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import SearchWorkflow from "../components/workflow/SearchWorkflow";
import WorkflowTable from "../components/workflow/WorkflowTable";
import WorkflowStats from "../components/workflow/WorkflowStats";

import { getWorkflows, deleteWorkflow, launchWorkflow, cancelWorkflow, resumeWorkflow, pauseWorkflow,  } from "../api/workflowApi";

const Workflows = () => {

    const [search, setSearch] = useState("");

    const [workflows, setWorkflows] = useState([]);

    const [loading, setLoading] = useState(true);

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this workflow?"
        );

        if (!confirmed) return;

        try {

            await deleteWorkflow(id);

            toast.success(
                "Workflow deleted successfully."
            );

            loadWorkflows();

        }

        catch (error) {

            console.log(error);

            toast.error(
                error.response?.data?.message ||
                "Failed to delete workflow."
            );

        }

    };

    // const handleLaunch = async (id) => {
    //     const confirmed = window.confirm(
    //         "Launch this workflow?"
    //     );

    //     if (!confirmed) return;

    //     try {
    //         await launchWorkflow(id);

    //         toast.success("Workflow launched successfully.");

    //         loadWorkflows();
    //     } catch (error) {
    //         console.log(error);

    //         toast.error(
    //         error.response?.data?.message ||
    //         "Failed to launch workflow."
    //         );
    //     }
    // };
const handleLaunch = async (workflowId) => {
  if (!window.confirm("Launch this workflow?")) {
    console.log("❌ Launch cancelled");
    return;
  }

  console.log("========================================");
  console.log("🚀 LAUNCH WORKFLOW");
  console.log("Workflow ID:", workflowId);

  try {
    console.log("📤 Sending launch request...");

    const response = await launchWorkflow(workflowId);

    console.log("✅ Launch API completed");
    console.log("📥 FULL LAUNCH RESPONSE:");
    console.log(response);

    console.log("📥 JSON RESPONSE:");
    console.log(JSON.stringify(response, null, 2));

    console.log("Success:", response?.success);
    console.log("Message:", response?.message);
    console.log("Data:", response?.data);
    console.log("Errors:", response?.errors);

    toast.success(
      response?.message || "Workflow launched successfully."
    );

    await loadWorkflows();

    console.log("🔄 Workflow list reloaded");
    console.log("========================================");

  } catch (error) {
    console.error("========================================");
    console.error("❌ LAUNCH WORKFLOW FAILED");

    console.error("Error:", error);
    console.error("Error message:", error.message);
    console.error("HTTP status:", error.response?.status);
    console.error("Backend response:", error.response?.data);
    console.error(
      "Backend response JSON:",
      JSON.stringify(error.response?.data, null, 2)
    );

    console.error("========================================");

    toast.error(
      error.response?.data?.message ||
      "Failed to launch workflow."
    );
  }
};

    const handlePause = async (id) => {

        if (!window.confirm("Pause this workflow?"))
            return;

        try {

            await pauseWorkflow(id);

            toast.success(
                "Workflow paused successfully."
            );

            loadWorkflows();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to pause workflow."
            );

        }

    };

    const handleResume = async (id) => {

        if (!window.confirm("Resume this workflow?"))
            return;

        try {

            await resumeWorkflow(id);

            toast.success(
                "Workflow resumed successfully."
            );

            loadWorkflows();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to resume workflow."
            );

        }

    };


    const handleCancel = async (id) => {

        if (!window.confirm("Cancel this workflow?"))
            return;

        try {

            await cancelWorkflow(id);

            toast.success(
                "Workflow cancelled successfully."
            );

            loadWorkflows();

        }

        catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to cancel workflow."
            );

        }

    };

    useEffect(() => {

        loadWorkflows();

    }, []);

    const loadWorkflows = async () => {

        try {

            const response =
                await getWorkflows();

            console.log(
                "Workflow API:",
                response
            );

            console.log("Workflow Response:", response);
            console.log("Workflow Array:", response.data);
            console.log("First Workflow:", response.data[0]);

            setWorkflows(response.data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const filteredWorkflows =
        workflows.filter((workflow) =>
            (workflow.title || "")
                .toLowerCase()
                .includes(search.toLowerCase())
        );



    return (
        <DashboardLayout>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

            {/* Back Button */}

            <BackButton />

            {/* Header */}

            <div
                className="
                flex
                flex-col
                lg:flex-row
                lg:items-center
                lg:justify-between
                gap-6
                "
            >

                <div>

                <h1
                    className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    text-gray-900
                    dark:text-white
                    "
                >
                    Workflow Management
                </h1>

                <p
                    className="
                    mt-2
                    text-sm
                    md:text-base
                    text-gray-500
                    dark:text-gray-400
                    "
                >
                    Create, monitor and manage digital signing workflows.
                </p>

                </div>

                <Link
                to="/workflows/create"
                className="
                    inline-flex
                    items-center
                    justify-center
                    gap-2

                    bg-blue-600
                    hover:bg-blue-700

                    text-white

                    px-6
                    py-3

                    rounded-xl

                    shadow-lg
                    hover:shadow-xl

                    transition-all
                    duration-300

                    w-full
                    sm:w-auto
                "
                >

                <Plus size={20} />

                Create Workflow

                </Link>

            </div>

            {/* Stats */}

            <WorkflowStats
                workflows={workflows}
            />

            {/* Search */}

            <div
                className="
                bg-white
                dark:bg-[#252B3B]

                border
                border-gray-200
                dark:border-gray-700

                rounded-xl

                shadow-sm

                p-5
                "
            >

                <SearchWorkflow
                search={search}
                setSearch={setSearch}
                />

            </div>

            {/* Table */}

            <div
                className="
                bg-white
                dark:bg-[#252B3B]

                border
                border-gray-200
                dark:border-gray-700

                rounded-xl

                shadow-sm

                overflow-hidden
                "
            >

                {loading ? (

                <div
                    className="
                    flex
                    justify-center
                    items-center

                    h-60

                    text-lg
                    font-medium

                    text-gray-500
                    dark:text-gray-400
                    "
                >

                    Loading Workflows...

                </div>

                ) : (

                <WorkflowTable
                    workflows={filteredWorkflows}
                    onDelete={handleDelete}
                    onLaunch={handleLaunch}
                    onPause={handlePause}
                    onResume={handleResume}
                    onCancel={handleCancel}
                />

                )}

            </div>

            </div>

        </DashboardLayout>
    );

};

export default Workflows;