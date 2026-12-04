import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import SignatoryInfo from "../components/signatories/SignatoryInfo";

import { useParams } from "react-router-dom";

const SignatoryDetails = () => {

    const { id } = useParams();

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                <BackButton />

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

                        Signatory Details

                    </h1>

                    <p className="mt-2 text-gray-500 dark:text-gray-400">

                        View complete information about this signatory.

                    </p>

                </div>

                <SignatoryInfo
                    id={id}
                />

            </div>

        </DashboardLayout>

    );

};

export default SignatoryDetails;