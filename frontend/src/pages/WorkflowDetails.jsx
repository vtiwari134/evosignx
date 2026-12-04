import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import WorkflowInfo from "../components/workflow/WorkflowInfo";
import WorkflowTimeline from "../components/workflow/WorkflowTimeline";

import { getWorkflow } from "../api/workflowApi";

const WorkflowDetails = () => {

    const { id } = useParams();

    const [workflow, setWorkflow] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadWorkflow();

    }, [id]);

    const loadWorkflow = async () => {

        try {

            const response = await getWorkflow(id);

            setWorkflow(response.data);

        }

        catch (error) {

            console.log(error);

            toast.error("Unable to load workflow.");

        }

        finally {

            setLoading(false);

        }

    };

    if (loading) {

        return (

            <DashboardLayout>

                <div className="max-w-6xl mx-auto">

                    <BackButton />

                    <div
                        className="
                            bg-white
                            dark:bg-[#252B3B]
                            rounded-xl
                            shadow
                            p-16
                            text-center
                        "
                    >

                        Loading Workflow...

                    </div>

                </div>

            </DashboardLayout>

        );

    }

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                <BackButton />

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                        Workflow Details

                    </h1>

                    <p className="mt-2 text-gray-500 dark:text-gray-400">

                        View workflow information and approval progress.

                    </p>

                </div>

                <WorkflowInfo workflow={workflow} />

                <div className="mt-8">

                    <WorkflowTimeline workflow={workflow} />

                </div>

            </div>

        </DashboardLayout>

    );

};

export default WorkflowDetails;