import { useParams } from "react-router-dom";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import EditSignatoryForm from "../components/signatories/EditSignatoryForm";

const EditSignatory = () => {

    const { id } = useParams();

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                <BackButton />

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Edit Signatory
                    </h1>

                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                        Update signatory information.
                    </p>

                </div>

                <EditSignatoryForm signatoryId={id} />

            </div>

        </DashboardLayout>

    );

};

export default EditSignatory;