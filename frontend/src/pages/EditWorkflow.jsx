import { useParams } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import EditWorkflowForm from "../components/workflow/EditWorkflowForm";

const EditWorkflow = () => {

    const { id } = useParams();

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                <BackButton />

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Edit Workflow
                    </h1>

                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                        Update workflow title, description and expiration settings.
                    </p>

                </div>

                <EditWorkflowForm workflowId={id} />

            </div>

        </DashboardLayout>

    );

};

export default EditWorkflow;